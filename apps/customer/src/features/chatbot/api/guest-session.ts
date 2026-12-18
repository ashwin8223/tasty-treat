import "server-only";

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "tasty-treat-chatbot-guest";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

function getGuestSecret(): string {
  const secret = process.env.CHATBOT_GUEST_SECRET;

  if (!secret) {
    throw new Error("CHATBOT_GUEST_SECRET is not configured.");
  }

  return secret;
}

function signSessionId(sessionId: string): string {
  return createHmac("sha256", getGuestSecret())
    .update(sessionId)
    .digest("base64url");
}

function verifySessionCookie(value: string): string | null {
  const [sessionId, signature, ...extraParts] = value.split(".");

  if (
    !sessionId ||
    !signature ||
    extraParts.length > 0 ||
    !/^[a-f0-9]{64}$/.test(sessionId) ||
    !/^[A-Za-z0-9_-]{43}$/.test(signature)
  ) {
    return null;
  }

  const expectedSignature = signSessionId(sessionId);

  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    receivedBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(receivedBuffer, expectedBuffer)
  ) {
    return null;
  }

  return sessionId;
}

export async function getGuestSessionId(): Promise<string> {
  const cookieStore = await cookies();
  const existingCookie = cookieStore.get(COOKIE_NAME)?.value;

  if (existingCookie) {
    const verifiedSessionId = verifySessionCookie(existingCookie);

    if (verifiedSessionId) {
      return verifiedSessionId;
    }
  }

  const sessionId = randomBytes(32).toString("hex");
  const signature = signSessionId(sessionId);

  cookieStore.set(COOKIE_NAME, `${sessionId}.${signature}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });

  return sessionId;
}
