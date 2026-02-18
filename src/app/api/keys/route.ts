import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { readFile, writeFile, mkdir } from "fs/promises";
import { join } from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = join(process.cwd(), "data");
const KEYS_FILE = join(DATA_DIR, "api-keys.json");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function readKeys(): Promise<{ email: string; apiKey: string; createdAt: string }[]> {
  try {
    const raw = await readFile(KEYS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeKeys(keys: { email: string; apiKey: string; createdAt: string }[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(KEYS_FILE, JSON.stringify(keys, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = body?.email?.trim();

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const apiKey = "gp_live_" + randomBytes(16).toString("hex");
    const keys = await readKeys();
    keys.push({ email, apiKey, createdAt: new Date().toISOString() });
    await writeKeys(keys);

    return NextResponse.json({ success: true, apiKey, email });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }
}
