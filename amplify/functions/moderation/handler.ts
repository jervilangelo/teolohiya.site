import {
  CognitoIdentityProviderClient,
  ListUsersCommand,
  ListUsersInGroupCommand,
  AdminListGroupsForUserCommand,
  AdminAddUserToGroupCommand,
  AdminRemoveUserFromGroupCommand,
  AdminUserGlobalSignOutCommand,
  AdminGetUserCommand,
  type UserType,
} from "@aws-sdk/client-cognito-identity-provider";
import { S3Client, CopyObjectCommand, HeadObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/moderation";
import type { Schema } from "../../data/resource";

const { resourceConfig, libraryOptions } = await getAmplifyDataClientConfig(env);
Amplify.configure(resourceConfig, libraryOptions);
const db = generateClient<Schema>();
const cognito = new CognitoIdentityProviderClient({});
const s3 = new S3Client({});
const POOL = process.env.USER_POOL_ID ?? "";
const BUCKET = process.env.BUCKET_NAME ?? "";

type Event = {
  fieldName?: string;
  info?: { fieldName?: string };
  arguments: Record<string, unknown>;
  identity?: { username?: string; sub?: string } | null;
};
type LogAction =
  | "SUBMITTED" | "APPROVED" | "REJECTED" | "REMOVED" | "WITHDRAWN"
  | "DELETED" | "ROLE_GRANTED" | "ROLE_REVOKED" | "MIGRATED";

const SAFE_NAME = /^[A-Za-z0-9._@+-]{3,128}$/;
const QUERY = /^[A-Za-z0-9@._+-]{2,64}$/;
const MAX_PHOTOS = 5;
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_PENDING_PER_USER = 3;
const MAX_SUBMISSIONS_PER_DAY = 10;

const now = () => new Date().toISOString();
const emailOf = (u: UserType) => u.Attributes?.find((a) => a.Name === "email")?.Value ?? "";
const view = (u: UserType, role: string) => ({
  username: u.Username ?? "",
  email: emailOf(u),
  status: u.UserStatus ?? "",
  createdAt: u.UserCreateDate ? u.UserCreateDate.toISOString() : "",
  role,
});

async function groupsOf(username: string): Promise<string[]> {
  const r = await cognito.send(new AdminListGroupsForUserCommand({ UserPoolId: POOL, Username: username, Limit: 20 }));
  return (r.Groups ?? []).map((g) => g.GroupName ?? "");
}

async function emailFor(username: string): Promise<string> {
  try {
    const r = await cognito.send(new AdminGetUserCommand({ UserPoolId: POOL, Username: username }));
    return r.UserAttributes?.find((a) => a.Name === "email")?.Value ?? "";
  } catch {
    return "";
  }
}

async function members(group: string): Promise<UserType[]> {
  const out: UserType[] = [];
  let token: string | undefined;
  do {
    const r = await cognito.send(new ListUsersInGroupCommand({ UserPoolId: POOL, GroupName: group, Limit: 60, NextToken: token }));
    out.push(...(r.Users ?? []));
    token = r.NextToken;
  } while (token && out.length < 300);
  return out;
}

async function actor(event: Event, allowed: string[]) {
  const username = event.identity?.username;
  if (!username || !SAFE_NAME.test(username)) throw new Error("Not authorized");
  const groups = await groupsOf(username);
  if (allowed.length > 0 && !groups.some((g) => allowed.includes(g))) throw new Error("Not authorized");
  return {
    username,
    sub: event.identity?.sub ?? username,
    isAdmin: groups.includes("admin"),
    email: await emailFor(username),
  };
}
type Actor = Awaited<ReturnType<typeof actor>>;

const ownerPart = (owner?: string | null) => (owner ?? "").split("::")[0];
const ownsListing = (owner: string | null | undefined, a: Actor) => {
  const o = ownerPart(owner);
  return o !== "" && (o === a.sub || o === a.username);
};

async function listAll<T>(
  page: (token?: string | null) => Promise<{ data: T[]; nextToken?: string | null }>,
  max = 2000
): Promise<T[]> {
  const out: T[] = [];
  let token: string | null | undefined;
  do {
    const r = await page(token);
    out.push(...r.data);
    token = r.nextToken;
  } while (token && out.length < max);
  return out;
}

async function log(entry: { action: LogAction; listingId?: string; subjectUserId?: string; a: Actor; reason?: string }) {
  try {
    const r = await db.models.ModerationLog.create({
      action: entry.action,
      listingId: entry.listingId,
      subjectUserId: entry.subjectUserId,
      actorId: entry.a.username,
      actorName: entry.a.email,
      reason: entry.reason,
    });
    if (r.errors?.length) {
      console.error("audit log write failed", JSON.stringify(r.errors));
      return false;
    }
    return true;
  } catch (err) {
    console.error("audit log write threw", err);
    return false;
  }
}

async function deleteKeys(keys: string[]) {
  for (const k of keys) {
    try {
      await s3.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: k }));
    } catch (err) {
      console.error("delete failed", k, err);
    }
  }
}

function cleanPaths(list: (string | null)[] | null | undefined): string[] {
  return (list ?? []).filter((p): p is string => typeof p === "string" && p.length > 0);
}

async function validatePhotos(listingId: string, paths: string[], livePaths: Set<string>) {
  if (paths.length < 1 || paths.length > MAX_PHOTOS) throw new Error("A listing needs 1 to " + MAX_PHOTOS + " photos");
  for (const p of paths) {
    if (p.includes("..") || p.length > 300) throw new Error("Invalid photo");
    const isPending = p.startsWith("pending/");
    const isOwnApproved = p.startsWith("approved/" + listingId + "/");
    const isGrandfathered = p.startsWith("photos/") && livePaths.has(p);
    if (!isPending && !isOwnApproved && !isGrandfathered) throw new Error("Please upload your photos again");
    if (isPending) {
      let head;
      try {
        head = await s3.send(new HeadObjectCommand({ Bucket: BUCKET, Key: p }));
      } catch {
        throw new Error("A photo could not be found. Please upload it again.");
      }
      if ((head.ContentLength ?? 0) > MAX_BYTES) throw new Error("A photo is too large");
      if (!["image/jpeg", "image/png", "image/webp"].includes(head.ContentType ?? "")) {
        throw new Error("Photos must be JPEG, PNG or WebP");
      }
    }
  }
}

async function submitListing(event: Event) {
  const a = await actor(event, []);
  const id = String(event.arguments.listingId ?? "");
  if (!SAFE_NAME.test(id)) throw new Error("Invalid listing");

  const { data: l } = await db.models.Listing.get({ id });
  if (!l || !ownsListing(l.owner, a)) throw new Error("Listing not found");
  if (l.status === "PENDING") throw new Error("This listing is already waiting for review");
  if (l.status === "REMOVED") throw new Error("This listing was removed by a moderator");

  const text = (v?: string | null, max = 200) => (v ?? "").trim().length > 0 && (v ?? "").length <= max;
  if (!text(l.title) || !text(l.author, 150) || !text(l.category) || !text(l.city, 80) || !text(l.province, 80) || !text(l.sellerName, 60)) {
    throw new Error("Please complete all required fields");
  }
  if (!Number.isInteger(l.price) || l.price < 0 || l.price > 1000000) throw new Error("Please check the price");
  if ((l.notes ?? "").length > 1000) throw new Error("Notes are too long");
  if (l.contactLink && (!/^https?:\/\//i.test(l.contactLink) || l.contactLink.length > 300)) {
    throw new Error("The contact link must start with https://");
  }

  const live = (await db.models.PublicListing.get({ id })).data;
  await validatePhotos(id, cleanPaths(l.photoPaths), new Set(cleanPaths(live?.photoPaths)));

  const pending = await listAll((token) => db.models.Listing.list({ filter: { status: { eq: "PENDING" } }, nextToken: token }));
  if (pending.filter((x) => ownsListing(x.owner, a)).length >= MAX_PENDING_PER_USER) {
    throw new Error("You already have " + MAX_PENDING_PER_USER + " listings waiting for review");
  }
  const since = Date.now() - 24 * 60 * 60 * 1000;
  const recent = await listAll((token) =>
    db.models.ModerationLog.list({
      filter: { and: [{ action: { eq: "SUBMITTED" } }, { actorId: { eq: a.username } }] },
      nextToken: token,
    })
  );
  if (recent.filter((x) => new Date(x.createdAt).getTime() > since).length >= MAX_SUBMISSIONS_PER_DAY) {
    throw new Error("Daily submission limit reached. Please try again tomorrow.");
  }

  const r = await db.models.Listing.update({
    id,
    status: "PENDING",
    submittedAt: now(),
    rejectionReason: null,
    reviewedBy: null,
    reviewedAt: null,
  });
  if (r.errors?.length || !r.data) throw new Error("Could not submit the listing");
  await log({ action: "SUBMITTED", listingId: id, a });
  return { ok: true, status: "PENDING", updatedAt: r.data.updatedAt };
}

async function reviewListing(event: Event) {
  const a = await actor(event, ["admin", "moderator"]);
  const id = String(event.arguments.listingId ?? "");
  const decision = String(event.arguments.decision ?? "");
  const seen = String(event.arguments.seenUpdatedAt ?? "");
  const reason = String(event.arguments.reason ?? "").trim();
  if (!SAFE_NAME.test(id)) throw new Error("Invalid listing");
  if (decision !== "APPROVE" && decision !== "REJECT") throw new Error("Invalid decision");

  const { data: l } = await db.models.Listing.get({ id });
  if (!l) throw new Error("Listing not found");
  if (l.status !== "PENDING") throw new Error("This listing is not waiting for review");
  if (l.updatedAt !== seen) throw new Error("This listing changed after you opened it. Please reload and review it again.");

  if (decision === "REJECT") {
    if (reason.length < 3 || reason.length > 500) throw new Error("Please give a reason (3 to 500 characters)");
    const r = await db.models.Listing.update({
      id, status: "REJECTED", rejectionReason: reason, reviewedBy: a.username, reviewedAt: now(),
    });
    if (r.errors?.length) throw new Error("Could not save the decision");
    await log({ action: "REJECTED", listingId: id, a, reason });
    return { ok: true, decision: "REJECT" };
  }

  if (ownsListing(l.owner, a) && !a.isAdmin) throw new Error("You cannot approve your own listing");

  const live = (await db.models.PublicListing.get({ id })).data;
  const livePaths = new Set(cleanPaths(live?.photoPaths));
  const photos = cleanPaths(l.photoPaths);
  await validatePhotos(id, photos, livePaths);

  const newPaths: string[] = [];
  const copiedFrom: string[] = [];
  for (const p of photos) {
    if (!p.startsWith("pending/")) {
      newPaths.push(p);
      continue;
    }
    const dest = "approved/" + id + "/" + (p.split("/").pop() ?? "");
    await s3.send(
      new CopyObjectCommand({ Bucket: BUCKET, CopySource: encodeURIComponent(BUCKET + "/" + p), Key: dest })
    );
    newPaths.push(dest);
    copiedFrom.push(p);
  }

  const fields = {
    title: l.title,
    author: l.author,
    category: l.category,
    condition: l.condition,
    transaction: l.transaction,
    price: l.price,
    city: l.city,
    province: l.province,
    notes: l.notes,
    contactLink: l.contactLink,
    photoPaths: newPaths,
    sellerName: l.sellerName,
    sellerId: ownerPart(l.owner),
    publishedAt: now(),
  };
  const pub = live
    ? await db.models.PublicListing.update({ id, ...fields })
    : await db.models.PublicListing.create({ id, ...fields });
  if (pub.errors?.length || !pub.data) throw new Error("Could not publish the listing");

  const up = await db.models.Listing.update({
    id, status: "ACTIVE", photoPaths: newPaths, rejectionReason: null, reviewedBy: a.username, reviewedAt: now(),
  });
  if (up.errors?.length) throw new Error("Published, but could not update the listing record");

  await deleteKeys(copiedFrom);
  await deleteKeys(Array.from(livePaths).filter((p) => p.startsWith("approved/") && !newPaths.includes(p)));
  await log({ action: "APPROVED", listingId: id, a });
  return { ok: true, decision: "APPROVE", photos: newPaths.length };
}

function publicKeys(id: string, paths: string[]) {
  return paths.filter((p) => !p.includes("..") && (p.startsWith("approved/" + id + "/") || p.startsWith("photos/")));
}

async function deleteListing(event: Event) {
  const a = await actor(event, []);
  const id = String(event.arguments.listingId ?? "");
  if (!SAFE_NAME.test(id)) throw new Error("Invalid listing");
  const { data: l } = await db.models.Listing.get({ id });
  if (!l || !ownsListing(l.owner, a)) throw new Error("Listing not found");

  const live = (await db.models.PublicListing.get({ id })).data;
  const keys = new Set<string>();
  for (const p of cleanPaths(l.photoPaths)) {
    if (p.includes("..")) continue;
    if (p.startsWith("pending/") || p.startsWith("approved/" + id + "/")) keys.add(p);
  }
  for (const p of publicKeys(id, cleanPaths(live?.photoPaths))) keys.add(p);

  if (live) {
    const r = await db.models.PublicListing.delete({ id });
    if (r.errors?.length) throw new Error("Could not remove the public listing");
  }
  const d = await db.models.Listing.delete({ id });
  if (d.errors?.length) throw new Error("Could not delete the listing");
  await deleteKeys(Array.from(keys));
  await log({ action: "DELETED", listingId: id, a });
  return { ok: true, photosDeleted: keys.size };
}

async function withdrawListing(event: Event) {
  const a = await actor(event, []);
  const id = String(event.arguments.listingId ?? "");
  if (!SAFE_NAME.test(id)) throw new Error("Invalid listing");
  const { data: l } = await db.models.Listing.get({ id });
  if (!l || !ownsListing(l.owner, a)) throw new Error("Listing not found");
  if (l.status === "REMOVED") throw new Error("This listing was removed by a moderator");

  const live = (await db.models.PublicListing.get({ id })).data;
  if (live) {
    const r = await db.models.PublicListing.delete({ id });
    if (r.errors?.length) throw new Error("Could not take the listing offline");
  }
  const u = await db.models.Listing.update({ id, status: null, rejectionReason: null });
  if (u.errors?.length) throw new Error("Could not update the listing");
  await log({ action: "WITHDRAWN", listingId: id, a });
  return { ok: true, status: "DRAFT" };
}

async function removeListing(event: Event) {
  const a = await actor(event, ["admin", "moderator"]);
  const id = String(event.arguments.listingId ?? "");
  const reason = String(event.arguments.reason ?? "").trim();
  if (!SAFE_NAME.test(id)) throw new Error("Invalid listing");
  if (reason.length < 3 || reason.length > 500) throw new Error("Please give a reason (3 to 500 characters)");
  const { data: l } = await db.models.Listing.get({ id });
  if (!l) throw new Error("Listing not found");

  const live = (await db.models.PublicListing.get({ id })).data;
  if (live) {
    const r = await db.models.PublicListing.delete({ id });
    if (r.errors?.length) throw new Error("Could not take the listing offline");
  }
  const u = await db.models.Listing.update({
    id, status: "REMOVED", rejectionReason: reason, reviewedBy: a.username, reviewedAt: now(),
  });
  if (u.errors?.length) throw new Error("Could not update the listing");
  await deleteKeys(publicKeys(id, cleanPaths(live?.photoPaths)));
  await log({ action: "REMOVED", listingId: id, subjectUserId: ownerPart(l.owner), a, reason });
  return { ok: true };
}

async function migrateExisting(event: Event) {
  const a = await actor(event, ["admin"]);
  const dryRun = event.arguments.dryRun !== false;
  const active = await listAll((token) =>
    db.models.Listing.list({ filter: { status: { eq: "ACTIVE" } }, nextToken: token }), 5000);
  let migrated = 0;
  let skipped = 0;
  const would: string[] = [];
  const invalid: string[] = [];
  for (const l of active) {
    const exists = (await db.models.PublicListing.get({ id: l.id })).data;
    if (exists) { skipped++; continue; }
    const sellerId = ownerPart(l.owner);
    const photos = cleanPaths(l.photoPaths);
    const ok =
      sellerId !== "" && !!l.title && !!l.author && !!l.category && !!l.city && !!l.province &&
      !!l.sellerName && Number.isInteger(l.price) && photos.length > 0 &&
      photos.every((p) => p.startsWith("photos/") && !p.includes(".."));
    if (!ok) { invalid.push(l.id); continue; }
    if (dryRun) { would.push(l.id); continue; }
    const r = await db.models.PublicListing.create({
      id: l.id,
      title: l.title,
      author: l.author,
      category: l.category,
      condition: l.condition,
      transaction: l.transaction,
      price: l.price,
      city: l.city,
      province: l.province,
      notes: l.notes,
      contactLink: l.contactLink,
      photoPaths: photos,
      sellerName: l.sellerName,
      sellerId,
      publishedAt: l.createdAt ?? now(),
    });
    if (r.errors?.length) { invalid.push(l.id); continue; }
    migrated++;
    await log({ action: "MIGRATED", listingId: l.id, subjectUserId: sellerId, a, reason: "grandfathered" });
  }
  return { dryRun, scanned: active.length, wouldMigrate: would.length, migrated, skipped, invalid };
}
async function searchUsers(q: string) {
  const found = new Map<string, UserType>();
  for (const v of Array.from(new Set([q, q.toLowerCase()]))) {
    const r = await cognito.send(new ListUsersCommand({ UserPoolId: POOL, Filter: `email ^= "${v}"`, Limit: 20 }));
    for (const u of r.Users ?? []) if (u.Username) found.set(u.Username, u);
  }
  const [admins, mods] = await Promise.all([members("admin"), members("moderator")]);
  const adminSet = new Set(admins.map((u) => u.Username));
  const modSet = new Set(mods.map((u) => u.Username));
  return Array.from(found.values())
    .slice(0, 20)
    .map((u) => view(u, adminSet.has(u.Username) ? "admin" : modSet.has(u.Username) ? "moderator" : "member"));
}

async function setModerator(event: Event) {
  const a = await actor(event, ["admin"]);
  const username = String(event.arguments.username ?? "");
  const enable = event.arguments.enable === true;
  if (!SAFE_NAME.test(username)) throw new Error("Invalid user");
  if (username === a.username) throw new Error("You cannot change your own role");

  const groups = await groupsOf(username);
  if (groups.includes("admin")) throw new Error("Admin roles cannot be changed here");

  if (enable) {
    if (!groups.includes("moderator")) {
      await cognito.send(new AdminAddUserToGroupCommand({ UserPoolId: POOL, Username: username, GroupName: "moderator" }));
    }
  } else if (groups.includes("moderator")) {
    await cognito.send(new AdminRemoveUserFromGroupCommand({ UserPoolId: POOL, Username: username, GroupName: "moderator" }));
    try {
      await cognito.send(new AdminUserGlobalSignOutCommand({ UserPoolId: POOL, Username: username }));
    } catch (err) {
      console.error("global sign-out failed", err);
    }
  }
  const logged = await log({ action: enable ? "ROLE_GRANTED" : "ROLE_REVOKED", subjectUserId: username, a });
  return { ok: true, username, role: enable ? "moderator" : "member", logged };
}

export const handler = async (event: Event) => {
  switch (event.info?.fieldName ?? event.fieldName) {
    case "searchUsers": {
      await actor(event, ["admin"]);
      const q = String(event.arguments.query ?? "").trim();
      if (!QUERY.test(q)) throw new Error("Enter at least 2 characters of an email address");
      return await searchUsers(q);
    }
    case "listTeam": {
      await actor(event, ["admin"]);
      const [admins, moderators] = await Promise.all([members("admin"), members("moderator")]);
      return { admins: admins.map((u) => view(u, "admin")), moderators: moderators.map((u) => view(u, "moderator")) };
    }
    case "setModerator":
      return await setModerator(event);
    case "submitListing":
      return await submitListing(event);
    case "reviewListing":
      return await reviewListing(event);
    case "deleteListingSafe":
      return await deleteListing(event);
    case "withdrawListingSafe":
      return await withdrawListing(event);
    case "removeListingSafe":
      return await removeListing(event);
    case "migrateExistingListings":
      return await migrateExisting(event);
    default:
      throw new Error("Unknown operation. Event keys: " + Object.keys(event).join(","));
  }
};