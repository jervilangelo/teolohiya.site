import { actorId, getRole, isStaff, type Role } from "./demo-role";
import { CONDITION_ENUM, TRANSACTION_ENUM, type ListingRow, type PublicRow, type ListingFields, type Status } from "./listing";
import { SAMPLE_BOOKS, SELLERS } from "./sample-data";

type Report = {
  id: string; targetId: string; targetType: "LISTING"; reason: string;
  status: "OPEN" | "RESOLVED"; createdAt: string;
};
type Log = {
  id: string; action: string; listingId?: string; actorId: string;
  actorName: string; reason?: string; createdAt: string;
};
type Person = {
  username: string; email: string; status: string; createdAt: string;
  role: Exclude<Role, "guest">;
};
type DemoState = {
  listings: ListingRow[]; published: PublicRow[]; reports: Report[];
  logs: Log[]; people: Person[];
};
const seedDate = "2026-10-21T09:00:00.000Z";

function publicCopy(row: ListingRow, publishedAt: string): PublicRow {
  return {
    id: row.id, title: row.title, author: row.author, category: row.category,
    condition: row.condition, transaction: row.transaction, price: row.price,
    city: row.city, province: row.province, notes: row.notes, photoPaths: row.photoPaths,
    sellerName: row.sellerName, sellerId: row.owner, publishedAt, createdAt: row.createdAt,
  };
}

function seed(): DemoState {
  const approved = SAMPLE_BOOKS.map((book): ListingRow => ({
    id: book.id, title: book.title, author: book.author, category: book.category,
    condition: CONDITION_ENUM[book.condition], transaction: TRANSACTION_ENUM[book.transaction],
    price: book.price, city: book.city, province: book.province, notes: book.notes,
    sellerName: SELLERS.find((seller) => seller.id === book.sellerId)!.name,
    photoPaths: Number(book.id) === 1 ? ["/demo-photos/owen-cover.webp", "/demo-photos/owen-pages.webp"] : [],
    owner: book.sellerId, status: "ACTIVE", createdAt: book.posted + "T08:00:00.000Z",
    updatedAt: book.posted + "T08:00:00.000Z",
  }));
  const examples: { title: string; author: string; status: Status; reason?: string }[] = [
    { title: "The Bruised Reed", author: "Richard Sibbes", status: "PENDING" },
    { title: "A Body of Divinity", author: "Thomas Watson", status: "REJECTED", reason: "Please include a clear view of the cover and describe the highlighting." },
    { title: "The Rare Jewel of Christian Contentment", author: "Jeremiah Burroughs", status: "SOLD" },
    { title: "The Reformed Pastor", author: "Richard Baxter", status: "REMOVED", reason: "Duplicate listing in the sample moderation queue." },
    { title: "The Mystery of Providence", author: "John Flavel", status: "DRAFT" },
  ];
  return {
    listings: [...approved, ...examples.map((example, i): ListingRow => ({
      ...approved[0], id: "sample-" + example.status.toLowerCase(), title: example.title,
      author: example.author, status: example.status, rejectionReason: example.reason,
      photoPaths: [], createdAt: seedDate, updatedAt: seedDate,
      submittedAt: i === 4 ? undefined : seedDate,
    }))],
    published: approved.map((row) => publicCopy(row, row.createdAt)),
    reports: [{ id: "sample-report", targetType: "LISTING", targetId: "5", status: "OPEN", reason: "Please check whether the cover condition matches the listing description.", createdAt: seedDate }],
    logs: [
      { id: "seed-approval", action: "APPROVED", actorId: "moderator", actorName: "Demo Moderator", listingId: "1", createdAt: seedDate },
      { id: "seed-rejection", action: "REJECTED", actorId: "moderator", actorName: "Demo Moderator", listingId: "sample-rejected", reason: examples[1].reason, createdAt: seedDate },
      { id: "seed-removal", action: "REMOVED", actorId: "admin", actorName: "Demo Administrator", listingId: "sample-removed", reason: examples[3].reason, createdAt: seedDate },
      { id: "seed-grant", action: "ROLE_GRANTED", actorId: "admin", actorName: "Demo Administrator", reason: "moderator@example.invalid", createdAt: seedDate },
    ],
    people: (["member", "reader", "moderator", "admin"] as const).map((name) => ({
      username: name === "member" ? "s1" : name, email: name + "@example.invalid",
      status: "DEMO", createdAt: seedDate, role: name === "reader" ? "member" : name,
    })),
  };
}

function updateSeedSellerNames(state: DemoState) {
  const sellerFor = (id: string, previousName: string) => {
    if (!/^Sample Seller [ABC]$/.test(previousName)) return undefined;
    const sellerId = SAMPLE_BOOKS.find((book) => book.id === id)?.sellerId
      ?? (id.startsWith("sample-") ? "s1" : undefined);
    return SELLERS.find((seller) => seller.id === sellerId);
  };

  for (const listing of state.listings) {
    const seller = sellerFor(listing.id, listing.sellerName);
    if (seller) Object.assign(listing, { owner: seller.id, sellerName: seller.name });
  }
  for (const listing of state.published) {
    const seller = sellerFor(listing.id, listing.sellerName);
    if (seller) Object.assign(listing, { sellerId: seller.id, sellerName: seller.name });
  }
}

let database: Promise<IDBDatabase> | undefined;

function openDatabase() {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("teolohiya-demo", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("demo");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return database;
}

// A single read/write transaction keeps a listing, its public copy and its audit entry in sync.
async function transact<T>(write: boolean, work: (state: DemoState) => T): Promise<T> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("demo", write ? "readwrite" : "readonly");
    const store = transaction.objectStore("demo");
    const request = store.get("state");
    let result: T;
    request.onsuccess = () => {
      const state: DemoState = request.result ?? seed();
      try {
        updateSeedSellerNames(state);
        result = work(state);
        if (write) store.put(state, "state");
      } catch (error) {
        transaction.abort();
        reject(error);
      }
    };
    transaction.oncomplete = () => resolve(result);
    transaction.onabort = () => reject(transaction.error ?? new Error("Browser storage is unavailable."));
  });
}

export async function resetDemo() {
  await transact(true, (state) => Object.assign(state, seed()));
}

export async function getCurrentUser() {
  const role = getRole();
  if (role === "guest") throw new Error("Choose a demo role first.");
  return { userId: actorId(role) };
}

function requireStaff() {
  if (!isStaff(getRole())) throw new Error("Choose a staff demo role.");
}

function requireAdmin() {
  if (getRole() !== "admin") throw new Error("Choose the Administrator demo role.");
}

function appendLog(state: DemoState, action: string, listingId?: string, reason?: string) {
  const role = getRole();
  const actorName = { guest: "Guest", member: "Demo Member", moderator: "Demo Moderator", admin: "Demo Administrator" }[role];
  state.logs.push({ id: crypto.randomUUID(), action, listingId, reason, actorId: actorId(role), actorName, createdAt: new Date().toISOString() });
}

function memberListing(state: DemoState, id: string) {
  const role = getRole();
  const row = state.listings.find((listing) => listing.id === id && listing.owner === actorId(role));
  if (!row || role === "guest") throw new Error("This listing belongs to another demo account.");
  return row;
}

function unpublish(state: DemoState, id: string) {
  state.published = state.published.filter((book) => book.id !== id);
}

function removeListing(state: DemoState, id: string, reason: string) {
  requireStaff();
  if (reason.trim().length < 3) throw new Error("A removal reason is required.");
  const row = state.listings.find((listing) => listing.id === id);
  if (!row || row.status === "REMOVED") throw new Error("This listing is already unavailable.");
  unpublish(state, id);
  Object.assign(row, { status: "REMOVED", rejectionReason: reason.trim(), updatedAt: new Date().toISOString() });
  appendLog(state, "REMOVED", id, reason.trim());
}

function submit(state: DemoState, row: ListingRow) {
  if (row.status === "REMOVED") throw new Error("Removed listings cannot be submitted.");
  if (!row.photoPaths.length) throw new Error("Edit the listing and add a sample photo before submitting.");
  const now = new Date().toISOString();
  Object.assign(row, { status: "PENDING", updatedAt: now, submittedAt: now, rejectionReason: undefined });
  appendLog(state, "SUBMITTED", row.id);
}

export async function saveListing(fields: ListingFields, submitNow: boolean, previous?: { id: string; updatedAt?: string }) {
  return transact(true, (state) => {
    const role = getRole();
    if (role === "guest") throw new Error("Choose a demo role first.");
    const now = new Date().toISOString();
    const row = previous ? memberListing(state, previous.id) : {
      ...fields, id: crypto.randomUUID(), owner: actorId(role), status: "DRAFT" as const,
      createdAt: now, updatedAt: now,
    };
    if (row.status === "REMOVED") throw new Error("Removed listings cannot be edited.");
    if (previous && row.updatedAt !== previous.updatedAt) throw new Error("This listing changed while you were editing. Reopen it and try again.");
    Object.assign(row, fields, { updatedAt: now });
    if (!previous) state.listings.push(row);
    if (submitNow) submit(state, row);
  });
}

export async function fetchPublicListings() {
  return transact(false, (state) => state.published);
}

export const client = {
  models: {
    PublicListing: {
      get: ({ id }: { id: string }) => transact(false, (state) => ({ data: state.published.find((row) => row.id === id) })),
    },
    Listing: {
      get: ({ id }: { id: string }) => transact(false, (state) => {
        const role = getRole();
        return { data: state.listings.find((row) => row.id === id && (isStaff(role) || row.owner === actorId(role))) };
      }),
      list: () => transact(false, (state) => {
        const role = getRole();
        return { data: state.listings.filter((row) => isStaff(role) || row.owner === actorId(role)) };
      }),
    },
    ModerationLog: {
      list: () => transact(false, (state) => {
        requireStaff();
        return { data: state.logs };
      }),
    },
    Report: {
      list: () => transact(false, (state) => {
        requireStaff();
        return { data: state.reports.filter((row) => row.status === "OPEN") };
      }),
      create: (report: Omit<Report, "id" | "createdAt">) => transact(true, (state) => {
        if (getRole() === "guest") throw new Error("Choose a demo role first.");
        if (!state.published.some((row) => row.id === report.targetId)) throw new Error("This listing is unavailable.");
        state.reports.push({ ...report, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
        appendLog(state, "REPORTED", report.targetId);
      }),
    },
  },
  mutations: {
    submitListing: ({ listingId }: { listingId: string }) => transact(true, (state) => {
      const row = memberListing(state, listingId);
      if (row.status !== "PENDING") submit(state, row);
    }),
    reviewListing: ({ listingId, decision, reason, seenUpdatedAt }: {
      listingId: string; decision: "APPROVE" | "REJECT"; reason?: string; seenUpdatedAt: string;
    }) => transact(true, (state) => {
      requireStaff();
      const role = getRole();
      const row = state.listings.find((listing) => listing.id === listingId);
      if (!row || row.status !== "PENDING" || row.updatedAt !== seenUpdatedAt) throw new Error("The listing changed after you opened it.");
      if (role === "moderator" && row.owner === actorId(role)) throw new Error("Moderators cannot review their own listings.");
      const now = new Date().toISOString();
      if (decision === "APPROVE") {
        unpublish(state, row.id);
        state.published.push(publicCopy(row, now));
        Object.assign(row, { status: "ACTIVE", updatedAt: now, rejectionReason: undefined });
        appendLog(state, "APPROVED", row.id, row.owner === actorId(role) ? "Administrator self-review" : undefined);
      } else {
        if (!reason || reason.trim().length < 3) throw new Error("A rejection reason is required.");
        Object.assign(row, { status: "REJECTED", rejectionReason: reason, updatedAt: now });
        appendLog(state, "REJECTED", row.id, reason);
      }
    }),
    takeOffline: ({ listingId, status }: { listingId: string; status: "SOLD" | "WITHDRAWN" }) => transact(true, (state) => {
      const row = memberListing(state, listingId);
      if (row.status === "REMOVED") throw new Error("The listing has already been removed.");
      if (status === "SOLD" && !state.published.some((listing) => listing.id === listingId)) throw new Error("Only published listings can be marked sold.");
      unpublish(state, row.id);
      Object.assign(row, { status, updatedAt: new Date().toISOString() });
      appendLog(state, status, row.id);
    }),
    deleteListingSafe: ({ listingId }: { listingId: string }) => transact(true, (state) => {
      const row = memberListing(state, listingId);
      state.listings = state.listings.filter((listing) => listing.id !== row.id);
      unpublish(state, row.id);
      appendLog(state, "DELETED", row.id, row.title);
    }),
    removeListingSafe: ({ listingId, reason }: { listingId: string; reason: string }) =>
      transact(true, (state) => removeListing(state, listingId, reason)),
    resolveReport: ({ id, removalReason }: { id: string; removalReason?: string }) => transact(true, (state) => {
      requireStaff();
      const report = state.reports.find((row) => row.id === id && row.status === "OPEN");
      if (!report) throw new Error("This report has already been resolved.");
      if (removalReason) removeListing(state, report.targetId, removalReason);
      report.status = "RESOLVED";
      appendLog(state, removalReason ? "REPORT_RESOLVED" : "REPORT_DISMISSED", report.targetId, report.reason);
    }),
    setModerator: ({ username, enable }: { username: string; enable: boolean }) => transact(true, (state) => {
      requireAdmin();
      const person = state.people.find((account) => account.username === username);
      if (!person || person.role === "admin") throw new Error("This account cannot be changed.");
      if (person.username === "moderator") throw new Error("The Moderator demo persona stays available. Change a sample member instead.");
      person.role = enable ? "moderator" : "member";
      appendLog(state, enable ? "ROLE_GRANTED" : "ROLE_REVOKED", undefined, person.email);
    }),
  },
  queries: {
    listTeam: () => transact(false, (state) => {
      requireAdmin();
      return { data: {
        admins: state.people.filter((account) => account.role === "admin"),
        moderators: state.people.filter((account) => account.role === "moderator"),
      } };
    }),
    searchUsers: ({ query }: { query: string }) => transact(false, (state) => {
      requireAdmin();
      return { data: state.people.filter((account) => account.email.toLowerCase().startsWith(query.toLowerCase())) };
    }),
  },
};
