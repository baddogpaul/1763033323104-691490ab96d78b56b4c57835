import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("http://localhost:3001/api/health", {
      cache: "no-store",
    });

    const json = await res.json();
    return NextResponse.json(json);
  } catch (err) {
    return NextResponse.json(
      {
        error: "Proxy failed",
        details: String(err),
      },
      { status: 500 }
    );
  }
}