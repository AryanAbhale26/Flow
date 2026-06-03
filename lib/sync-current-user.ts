import { currentUser } from "@clerk/nextjs/server";
import { eq, or } from "drizzle-orm";

import { db, users } from "@/db";

export async function syncCurrentUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) {
    throw new Error("Authenticated Clerk user is missing an email address.");
  }

  const name =
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
    clerkUser.fullName ||
    clerkUser.username ||
    null;

  const existingUser = await db
    .select()
    .from(users)
    .where(or(eq(users.clerkId, clerkUser.id), eq(users.email, email)))
    .limit(1);

  if (existingUser[0]) {
    const [user] = await db
      .update(users)
      .set({
        clerkId: clerkUser.id,
        email,
        name,
        imageUrl: clerkUser.imageUrl,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existingUser[0].id))
      .returning();

    return user;
  }

  const [user] = await db
    .insert(users)
    .values({
      clerkId: clerkUser.id,
      email,
      name,
      imageUrl: clerkUser.imageUrl,
    })
    .returning();

  return user;
}
