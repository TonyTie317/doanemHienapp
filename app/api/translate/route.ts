import { NextResponse } from "next/server";
import { loadTourContext, loadPhrases } from "@/lib/mock-loader";
import { lookupPhrase } from "@/modules/translation/phrasebook";
import {
  LlmDisabledError,
  LlmFailedError,
  translateWithLLM,
} from "@/modules/translation/llm";

type Body = {
  tourId?: string;
  text?: string;
  targetLang?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!body.tourId) {
    return NextResponse.json({ error: "TOUR_REQUIRED" }, { status: 400 });
  }
  if (!body.text || body.text.length > 500) {
    return NextResponse.json({ error: "TEXT_REQUIRED" }, { status: 400 });
  }

  let ctx;
  try {
    ctx = await loadTourContext(body.tourId);
  } catch {
    return NextResponse.json({ error: "TOUR_NOT_FOUND" }, { status: 404 });
  }

  const targetLang =
    body.targetLang && body.targetLang.length > 0
      ? body.targetLang
      : ctx.tour.destinationLanguages[0];

  try {
    const phrases = await loadPhrases(targetLang);
    const hit = lookupPhrase(body.text, phrases);
    if (hit) {
      return NextResponse.json({
        sourceLang: "vi",
        targetLang,
        sourceText: body.text,
        targetText: hit.target,
        latin: hit.latin,
        auto: false,
      });
    }
  } catch {
    // unsupported target lang: fall through to LLM
  }

  try {
    const llm = await translateWithLLM({
      text: body.text,
      sourceLang: "vi",
      targetLang,
    });
    return NextResponse.json({
      sourceLang: "vi",
      targetLang,
      sourceText: body.text,
      targetText: llm.targetText,
      latin: llm.latin,
      auto: true,
    });
  } catch (err) {
    if (err instanceof LlmDisabledError) {
      return NextResponse.json({ error: "LANG_UNSUPPORTED" }, { status: 404 });
    }
    if (err instanceof LlmFailedError) {
      return NextResponse.json({ error: "LLM_FAILED" }, { status: 502 });
    }
    return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
  }
}
