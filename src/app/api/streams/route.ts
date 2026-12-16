import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ streams: [], status: "scaffold" }); }
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.title !== "string" || body.title.trim().length < 3) return NextResponse.json({ error: "A broadcast title of at least 3 characters is required." }, { status: 400 });
  return NextResponse.json({ error: "Media provider and authenticated workspace are not configured." }, { status: 503 });
}
