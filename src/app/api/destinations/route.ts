import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ destinations: [] }); }
export async function POST() { return NextResponse.json({ error: "OAuth and encrypted destination storage are not configured." }, { status: 501 }); }
