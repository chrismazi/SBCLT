import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const TOKENS_FILE = path.join(process.cwd(), "unlock-tokens.json");

function loadTokens() {
  if (!fs.existsSync(TOKENS_FILE)) return {};
  return JSON.parse(fs.readFileSync(TOKENS_FILE, "utf-8"));
}

function saveTokens(tokens: any) {
  fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
}

export async function POST(request: Request) {
  const data = await request.json();
  const email = data.email;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ success: false, error: "Invalid email." }, { status: 400 });
  }
  const tokens = loadTokens();
  // Generate a unique token
  const token = crypto.randomBytes(24).toString("hex");
  tokens[token] = { email, used: false, created: Date.now() };
  saveTokens(tokens);
  return NextResponse.json({ success: true, token });
} 