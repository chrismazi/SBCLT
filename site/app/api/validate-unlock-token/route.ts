import { NextResponse } from "next/server";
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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  if (!token) {
    return NextResponse.json({ success: false, error: "Missing token." }, { status: 400 });
  }
  const tokens = loadTokens();
  if (!tokens[token] || tokens[token].used) {
    return NextResponse.json({ success: false, error: "Invalid or used token." }, { status: 400 });
  }
  tokens[token].used = true;
  saveTokens(tokens);
  return NextResponse.json({ success: true });
} 