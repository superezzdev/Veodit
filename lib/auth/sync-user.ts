import { currentUser } from "@clerk/nextjs/server";
import { upsertUserFromClerk, getUserByClerkId } from "@/db/queries/users";
import type { User as DbUser } from "@/db/schema/users";

/**
 * Synchronizes the currently authenticated Clerk user with the Neon PostgreSQL database.
 *
 * This function:
 * 1. Checks if a Clerk session exists via `currentUser()`
 * 2. Extracts user details (clerkId, primary email, name, avatar, username)
 * 3. Atomically upserts the database user record (insert on first login, update if exists)
 * 4. Is idempotent and safe to execute on every protected route request
 *
 * @returns The synchronized database user record, or `null` if not authenticated or sync failed gracefully.
 */
export async function syncUser(): Promise<DbUser | null> {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return null;
    }

    if (!process.env.DATABASE_URL) {
      console.warn(
        "[syncUser] DATABASE_URL is not configured in environment variables. Set DATABASE_URL in .env.local to enable Neon database sync."
      );
      return null;
    }

    // Extract primary email address safely
    const primaryEmailObj =
      clerkUser.emailAddresses.find(
        (email) => email.id === clerkUser.primaryEmailAddressId
      ) || clerkUser.emailAddresses[0];

    const email = primaryEmailObj?.emailAddress;

    if (!email) {
      console.warn(
        `[syncUser] User ${clerkUser.id} has no valid email address. Skipping DB sync.`
      );
      return null;
    }

    const dbUser = await upsertUserFromClerk({
      clerkId: clerkUser.id,
      email,
      username: clerkUser.username ?? null,
      firstName: clerkUser.firstName ?? null,
      lastName: clerkUser.lastName ?? null,
      imageUrl: clerkUser.imageUrl ?? null,
    });

    return dbUser;
  } catch (error) {
    // Graceful error handling to prevent blocking user access on transient DB glitches
    console.error("[syncUser] Database synchronization failed:", error);
    return null;
  }
}

/**
 * Utility function for Server Components to get the synchronized database user record.
 * Ensures the database state is up to date before returning the user.
 */
export async function getCurrentDbUser(): Promise<DbUser | null> {
  const syncedUser = await syncUser();
  if (syncedUser) return syncedUser;

  // Fallback check if sync returned null due to non-fatal error
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) return null;
    return await getUserByClerkId(clerkUser.id);
  } catch {
    return null;
  }
}
