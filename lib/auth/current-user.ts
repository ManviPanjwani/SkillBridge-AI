import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db/prisma";

const demoUser = {
  clerkUserId: "local_demo_user",
  email: "demo@skillbridge.local",
  name: "Demo User"
};

function hasClerkConfig() {
  return Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);
}

export async function getOrCreateCurrentUser() {
  if (!hasClerkConfig()) {
    return prisma.user.upsert({
      where: { clerkUserId: demoUser.clerkUserId },
      update: demoUser,
      create: demoUser
    });
  }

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
