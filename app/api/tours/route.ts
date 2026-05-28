import { NextResponse } from "next/server";
import { loadTours } from "@/lib/mock-loader";

export async function GET() {
  try {
    const tours = await loadTours();
    return NextResponse.json(tours);
  } catch {
    return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
  }
}
