import "@/components/amplify-provider";
import { generateClient } from "aws-amplify/data";
import { getCurrentUser } from "aws-amplify/auth";
import type { Schema } from "../../amplify/data/resource";
import type { ListingRow } from "./listing";

export const client = generateClient<Schema>();

export async function readMode(): Promise<"userPool" | "identityPool"> {
  try {
    await getCurrentUser();
    return "userPool";
  } catch {
    return "identityPool";
  }
}

export async function fetchActiveListings(): Promise<ListingRow[]> {
  const authMode = await readMode();
  const out: ListingRow[] = [];
  let nextToken: string | null | undefined;
  do {
    const res = await client.models.Listing.list({
      authMode,
      filter: { status: { eq: "ACTIVE" } },
      nextToken,
    });
    out.push(...res.data);
    nextToken = res.nextToken;
  } while (nextToken);
  return out;
}
