import { NextResponse } from "next/server";

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  if (!token) {
    return NextResponse.json({ success: false, error: "Missing token." }, { status: 400 });
  }
  // Get token data from Upstash Redis
  const res = await fetch(`${redisUrl}/get/unlock:${token}`, {
    headers: {
      Authorization: `Bearer ${redisToken}`,
    },
  });
  if (!res.ok) {
    return NextResponse.json({ success: false, error: "Token not found." }, { status: 400 });
  }
  const { result } = await res.json();
  if (!result) {
    return NextResponse.json({ success: false, error: "Invalid or used token." }, { status: 400 });
  }
  const tokenData = JSON.parse(result);
  if (tokenData.used) {
    return NextResponse.json({ success: false, error: "Invalid or used token." }, { status: 400 });
  }
  // Mark as used
  tokenData.used = true;
  await fetch(`${redisUrl}/set/unlock:${token}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ value: JSON.stringify(tokenData) }),
  });
  return NextResponse.json({ success: true });
} 