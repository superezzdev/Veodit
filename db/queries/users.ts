import { eq } from "drizzle-orm";
import { db } from "../index";
import { users, type User } from "../schema/users";

export interface UpsertUserInput {
  clerkId: string;
  email: string;
  username?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
}

/**
 * Retrieves a user by their Clerk ID.
 */
export async function getUserByClerkId(clerkId: string): Promise<User | null> {
  if (!clerkId) return null;
  const result = await db
    .select()
    .from(users)
    .where(eq(users.clerkId, clerkId))
    .limit(1);
  return result[0] || null;
}

/**
 * Retrieves a user by their primary email address.
 */
export async function getUserByEmail(email: string): Promise<User | null> {
  if (!email) return null;
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return result[0] || null;
}

/**
 * Atomically inserts a new user or updates an existing user profile by clerkId.
 * Idempotent: safe to run on every authenticated request.
 */
export async function upsertUserFromClerk(
  userData: UpsertUserInput
): Promise<User> {
  const now = new Date();
  
  const [user] = await db
    .insert(users)
    .values({
      clerkId: userData.clerkId,
      email: userData.email,
      username: userData.username ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      imageUrl: userData.imageUrl ?? null,
      lastLoginAt: now,
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: users.clerkId,
      set: {
        email: userData.email,
        username: userData.username ?? null,
        firstName: userData.firstName ?? null,
        lastName: userData.lastName ?? null,
        imageUrl: userData.imageUrl ?? null,
        lastLoginAt: now,
        updatedAt: now,
      },
    })
    .returning();

  return user;
}
