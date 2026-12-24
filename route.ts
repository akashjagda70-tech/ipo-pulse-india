import { NextResponse } from "next/server";
import { getIpoFeed } from "@/lib/data";

export const revalidate = 300;

export async function GET() {
  const feed = await getIpoFeed();
  return NextResponse.json(feed, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}