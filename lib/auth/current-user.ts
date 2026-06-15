import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db/prisma";

export async function getOrCreateCurrentUser() {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  const clerkUser = await currentUser();
  const email = clerkUser?.emailAddresses[0]?.emailAddress;

  if (!email) {
    throw new Error("Authenticated Clerk user is missing a primary email.");
  }

  return prisma.user.upsert({
    where: { clerkUserId: userId },
    update: {
      email,
      name: clerkUser?.fullName ?? clerkUser?.username ?? null
    },
    create: {
      clerkUserId: userId,
      email,
      name: clerkUser?.fullName ?? clerkUser?.username ?? null
    }
  });
}
