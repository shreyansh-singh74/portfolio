import { NextResponse, NextRequest } from "next/server";
import { createClient } from "redis";
import { cookies } from "next/headers";

const COUNT_KEY = "visitor_count";


let redis: ReturnType<typeof createClient> | null = null;

async function getRedisClient() {
  if (redis) {
    return redis;
  }

  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL environment variable is not set");
  }

  redis = createClient({
    url: process.env.REDIS_URL,
  });

  redis.on("error", (err) => console.error("Redis Client Error", err));
  
  if (!redis.isOpen) {
    await redis.connect();
  }

  return redis;
}

export async function GET() {
  try {
    const client = await getRedisClient();
    const countStr = await client.get(COUNT_KEY);
    const count = countStr ? parseInt(countStr, 10) : 0;
    return NextResponse.json({ count });
  } catch (error) {
    console.error("Error fetching visitor count:", error);
    return NextResponse.json({ 
      count: 0, 
      error: "Failed to fetch count",
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const lastVisitCookie = cookieStore.get('last_visit');

    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    let shouldIncrement = false;

    if (!lastVisitCookie) {
      shouldIncrement = true;
    } else {
      const lastVisitTime = parseInt(lastVisitCookie.value, 10);
      if (now - lastVisitTime >= twentyFourHours) {
        shouldIncrement = true;
      }
    }

    const client = await getRedisClient();

    if (shouldIncrement) {
      try {
        
        const countStr = await client.get(COUNT_KEY);
        const currentCount = countStr ? parseInt(countStr, 10) : 0;
        const newCount = currentCount + 1;
        
        
        await client.set(COUNT_KEY, newCount.toString());

        const res = NextResponse.json({
          count: newCount,
          incremented: true
        });
        
        res.cookies.set('last_visit', now.toString(), {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 30 * 24 * 60 * 60,
          path: '/',
        });

        return res;
      } catch (error) {
        console.error("Error incrementing count:", error);
        return NextResponse.json({
          error: 'Failed to update the count',
          details: error instanceof Error ? error.message : String(error)
        }, { status: 500 });
      }
    }
    
    try {
      const countStr = await client.get(COUNT_KEY);
      const currentCount = countStr ? parseInt(countStr, 10) : 0;
      return NextResponse.json({
        count: currentCount,
        incremented: false
      });
    } catch (error) {
      console.error("Error fetching count:", error);
      return NextResponse.json({
        error: 'Failed to fetch count',
        details: error instanceof Error ? error.message : String(error)
      }, { status: 500 });
    }
  } catch (error) {
    console.error("Error in POST handler:", error);
    return NextResponse.json({
      error: 'Server error',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}