import { NextResponse } from "next/server";
import crypto from "crypto";

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

export async function POST(request: Request) {
  const data = await request.json();
  const email = data.email;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ success: false, error: "Invalid email." }, { status: 400 });
  }
  // Generate a unique token
  const token = Array.from(crypto.getRandomValues(new Uint8Array(24))).map(b => b.toString(16).padStart(2, '0')).join('');
  // Store in Upstash Redis
  const res = await fetch(`${redisUrl}/set/unlock:${token}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      value: JSON.stringify({ email, used: false, created: Date.now() }),
      // Optionally, set an expiration (e.g., 7 days)
      // ex: 60 * 60 * 24 * 7,
    }),
  });
  if (!res.ok) {
    return NextResponse.json({ success: false, error: "Failed to store token." }, { status: 500 });
  }
  return NextResponse.json({ success: true, token });
} 