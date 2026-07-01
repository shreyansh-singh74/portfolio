import { NextResponse, NextRequest } from "next/server";
import { createClient } from "redis";
import { cookies } from "next/headers";

const COUNT_KEY = "visitor_count";

// ── Redis singleton ─────────────────────────────────────────────────────────
let redis: ReturnType<typeof createClient> | null = null;

async function getRedisClient() {
  if (redis?.isOpen) return redis;

  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL environment variable is not set");
  }

  redis = createClient({ url: process.env.REDIS_URL });
  redis.on("error", (err) => console.error("Redis Client Error", err));
  await redis.connect();
  return redis;
}

/** Generic failure → never leak internals, just return a zero count. */
function failCount(status = 500) {
  return NextResponse.json({ count: 0 }, { status });
}

// ── GET ─────────────────────────────────────────────────────────────────────
export async function GET() {
  try {
    const client = await getRedisClient();
    const countStr = await client.get(COUNT_KEY);
    const count = countStr ? parseInt(countStr, 10) : 0;
    return NextResponse.json({ count });
  } catch (error) {
    console.error("Error fetching visitor count:", error);
    return failCount();
  }
}

// ── In-memory POST rate limiting (per IP) ───────────────────────────────────
// Good enough for a portfolio; resets on serverless cold starts.
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_HITS = 10; // max increments per window
const hits = new Map<string, { count: number; until: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.until) {
    hits.set(ip, { count: 1, until: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_HITS;
}

export async function POST(request: NextRequest) {
  // Rate limit
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  // 24h cookie de-dup: only increment once per browser per day
  const cookieStore = await cookies();
  const lastVisitCookie = cookieStore.get("last_visit");
  const now = Date.now();
  const twentyFourHours = 24 * 60 * 60 * 1000;

  const alreadyCounted =
    lastVisitCookie &&
    now - parseInt(lastVisitCookie.value, 10) < twentyFourHours;

  try {
    const client = await getRedisClient();

    if (alreadyCounted) {
      const countStr = await client.get(COUNT_KEY);
      const count = countStr ? parseInt(countStr, 10) : 0;
      return NextResponse.json({ count, incremented: false });
    }

    // Atomic increment — safe under concurrent requests
    const newCount = await client.incr(COUNT_KEY);

    const res = NextResponse.json({ count: newCount, incremented: true });
    res.cookies.set("last_visit", now.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("Error updating visitor count:", error);
    return failCount();
  }
}
