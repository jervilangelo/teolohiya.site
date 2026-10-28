import {
  CognitoIdentityProviderClient,
  ListUsersCommand,
  ListUsersInGroupCommand,
  AdminListGroupsForUserCommand,
  AdminAddUserToGroupCommand,
  AdminRemoveUserFromGroupCommand,
  AdminUserGlobalSignOutCommand,
  type UserType,
} from "@aws-sdk/client-cognito-identity-provider";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/moderation";
import type { Schema } from "../../data/resource";

const { resourceConfig, libraryOptions } = await getAmplifyDataClientConfig(env);
Amplify.configure(resourceConfig, libraryOptions);
const db = generateClient<Schema>();
const cognito = new CognitoIdentityProviderClient({});
const POOL = process.env.USER_POOL_ID ?? "";

type Event = {
  fieldName?: string;
  info?: { fieldName?: string };
  arguments: Record<string, unknown>;
  identity?: { username?: string; claims?: Record<string, unknown> } | null;
};

const SAFE_NAME = /^[A-Za-z0-9._@+-]{3,128}$/;
const QUERY = /^[A-Za-z0-9@._+-]{2,64}$/;

const emailOf = (u: UserType) => u.Attributes?.find((a) => a.Name === "email")?.Value ?? "";

const view = (u: UserType, role: string) => ({
  username: u.Username ?? "",
  email: emailOf(u),
  status: u.UserStatus ?? "",
  createdAt: u.UserCreateDate ? u.UserCreateDate.toISOString() : "",
  role,
});

async function groupsOf(username: string): Promise<string[]> {
  const r = await cognito.send(
    new AdminListGroupsForUserCommand({ UserPoolId: POOL, Username: username, Limit: 20 })
  );
  return (r.Groups ?? []).map((g) => g.GroupName ?? "");
}

async function members(group: string): Promise<UserType[]> {
  const out: UserType[] = [];
  let token: string | undefined;
  do {
    const r = await cognito.send(
      new ListUsersInGroupCommand({ UserPoolId: POOL, GroupName: group, Limit: 60, NextToken: token })
    );
    out.push(...(r.Users ?? []));
    token = r.NextToken;
  } while (token && out.length < 300);
  return out;
}

async function requireAdmin(event: Event) {
  const caller = event.identity?.username;
  if (!caller || !SAFE_NAME.test(caller)) throw new Error("Not authorized");
  const groups = await groupsOf(caller);
  if (!groups.includes("admin")) throw new Error("Not authorized");
  return { caller, email: String(event.identity?.claims?.email ?? "") };
}

async function searchUsers(q: string) {
  const found = new Map<string, UserType>();
  for (const v of Array.from(new Set([q, q.toLowerCase()]))) {
    const r = await cognito.send(
      new ListUsersCommand({ UserPoolId: POOL, Filter: `email ^= "${v}"`, Limit: 20 })
    );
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
  const { caller, email } = await requireAdmin(event);
  const username = String(event.arguments.username ?? "");
  const enable = event.arguments.enable === true;
  if (!SAFE_NAME.test(username)) throw new Error("Invalid user");
  if (username === caller) throw new Error("You cannot change your own role");

  const groups = await groupsOf(username);
  if (groups.includes("admin")) throw new Error("Admin roles cannot be changed here");

  if (enable) {
    if (!groups.includes("moderator")) {
      await cognito.send(
        new AdminAddUserToGroupCommand({ UserPoolId: POOL, Username: username, GroupName: "moderator" })
      );
    }
  } else if (groups.includes("moderator")) {
    await cognito.send(
      new AdminRemoveUserFromGroupCommand({ UserPoolId: POOL, Username: username, GroupName: "moderator" })
    );
    try {
      await cognito.send(new AdminUserGlobalSignOutCommand({ UserPoolId: POOL, Username: username }));
    } catch (err) {
      console.error("global sign-out failed", err);
    }
  }

  let logged = true;
  try {
    const r = await db.models.ModerationLog.create({
      action: enable ? "ROLE_GRANTED" : "ROLE_REVOKED",
      subjectUserId: username,
      actorId: caller,
      actorName: email,
    });
    if (r.errors?.length) {
      logged = false;
      console.error("audit log write failed", JSON.stringify(r.errors));
    }
  } catch (err) {
    logged = false;
    console.error("audit log write threw", err);
  }
  return { ok: true, username, role: enable ? "moderator" : "member", logged };
}

export const handler = async (event: Event) => {
  switch (event.info?.fieldName ?? event.fieldName) {
    case "searchUsers": {
      await requireAdmin(event);
      const q = String(event.arguments.query ?? "").trim();
      if (!QUERY.test(q)) throw new Error("Enter at least 2 characters of an email address");
      return await searchUsers(q);
    }
    case "listTeam": {
      await requireAdmin(event);
      const [admins, moderators] = await Promise.all([members("admin"), members("moderator")]);
      return {
        admins: admins.map((u) => view(u, "admin")),
        moderators: moderators.map((u) => view(u, "moderator")),
      };
    }
    case "setModerator":
      return await setModerator(event);
    default:
      throw new Error("Unknown operation. Event keys: " + Object.keys(event).join(","));
  }
};