import { NextRequest, NextResponse } from "next/server";
import { reflect } from "@/lib/insight";

// Local edge route handler. Runs the safe, transparent reflection logic.
// No external clinical model, no risk scoring, no data persistence.
export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (typeof text !== "string") {
      return NextResponse.json({ error: "text required" }, { status: 400 });
    }
    const result = reflect(text.slice(0, 4000));
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "could not process" }, { status: 400 });
  }
}
