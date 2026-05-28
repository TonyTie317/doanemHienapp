import { NextResponse } from "next/server";
import { MockDataError, loadTourContext } from "@/lib/mock-loader";
import { routeMessage } from "@/modules/router";

type Body = {
  tourId?: string;
  message?: string;
  identity?: { kind: "phone" | "code"; value: string };
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!body.tourId || typeof body.tourId !== "string") {
    return NextResponse.json({ error: "TOUR_REQUIRED" }, { status: 400 });
  }
  if (
    !body.message ||
    typeof body.message !== "string" ||
    body.message.trim().length === 0 ||
    body.message.length > 500
  ) {
    return NextResponse.json({ error: "MESSAGE_INVALID" }, { status: 400 });
  }

  let ctx;
  try {
    ctx = await loadTourContext(body.tourId);
  } catch (err) {
    if (err instanceof MockDataError && err.message.includes("Tour not found")) {
      return NextResponse.json({ error: "TOUR_NOT_FOUND" }, { status: 404 });
    }
    return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
  }

  try {
    const response = await routeMessage({
      tourId: body.tourId,
      message: body.message.trim(),
      identity: body.identity,
      ctx,
    });
    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
  }
}
