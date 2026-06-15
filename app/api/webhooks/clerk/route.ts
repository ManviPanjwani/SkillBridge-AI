import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";
import { prisma } from "@/lib/db/prisma";

type ClerkUserEvent = {
  type: "user.created" | "user.updated" | "user.deleted";
  data: {
    id: string;
    email_addresses?: { email_address: string }[];
    first_name?: string | null;
    last_name?: string | null;
    username?: string | null;
  };
};

export async function POST(request: Request) {
  const secret = process.env.CLERK_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Missing CLERK_WEBHOOK_SECRET." }, { status: 500 });
  }

  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing Svix headers." }, { status: 400 });
  }

  const body = await request.text();
  const event = new Webhook(secret).verify(body, {
    "svix-id": svixId,
    "svix-timestamp": svixTimestamp,
    "svix-signature": svixSignature
  }) as ClerkUserEvent;

  if (event.type === "user.deleted") {
    await prisma.user.deleteMany({ where: { clerkUserId: event.data.id } });
    return NextResponse.json({ ok: true });
  }

  const email = event.data.email_addresses?.[0]?.email_address;
  if (!email) {
    return NextResponse.json({ ok: true });
  }

  const name = [event.data.first_name, event.data.last_name].filter(Boolean).join(" ") || event.data.username || null;
  await prisma.user.upsert({
    where: { clerkUserId: event.data.id },
    update: { email, name },
    create: { clerkUserId: event.data.id, email, name }
  });

  return NextResponse.json({ ok: true });
}
