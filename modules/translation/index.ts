import { loadPhrases } from "@/lib/mock-loader";
import type { ChatResponse, TourContext, TranslationPayload } from "@/lib/types";
import { lookupPhrase, lookupPhraseByTarget } from "./phrasebook";
import { LlmDisabledError, LlmFailedError, translateWithLLM } from "./llm";

const PREFIX_RE = /^d[iì]ch(?:\s+sang\s+ti[eế]ng\s+([a-zA-ZÀ-ỹ]+))?\s*[:\-]\s*(.+)$/i;
const LANG_NAME_TO_CODE: Record<string, string> = {
  anh: "en", english: "en", en: "en",
  han: "ko", korean: "ko", "hàn": "ko", ko: "ko",
  nga: "ru", russian: "ru", ru: "ru",
  viet: "vi", "việt": "vi", vi: "vi",
};

function detectSourceLang(text: string): string {
  if (/[가-힯]/.test(text)) return "ko";
  if (/[Ѐ-ӿ]/.test(text)) return "ru";
  if (/[぀-ヿ一-鿿]/.test(text)) return "ja";
  const trimmed = text.trim();
  const hasVnDiacritic = /[ăâêôơưđÀ-ỹ]/i.test(trimmed);
  if (hasVnDiacritic) return "vi";
  if (/^[\x00-\x7F\s]+$/.test(trimmed)) return "en";
  return "vi";
}

export type TranslationMatch = {
  matched: boolean;
  confidence: number;
  build: () => Promise<ChatResponse>;
};

export function matchTranslation(
  message: string,
  ctx: TourContext
): TranslationMatch {
  const trimmed = message.trim();
  const prefixMatch = PREFIX_RE.exec(trimmed);

  let sourceText: string;
  let targetLang: string;
  let sourceLang: string;

  if (prefixMatch) {
    const langWord = prefixMatch[1]?.toLowerCase();
    sourceText = prefixMatch[2].trim();
    sourceLang = detectSourceLang(sourceText);
    if (langWord) {
      targetLang =
        LANG_NAME_TO_CODE[langWord.normalize("NFD").replace(/[̀-ͯ]/g, "")] ??
        ctx.tour.destinationLanguages[0];
    } else {
      targetLang = ctx.tour.destinationLanguages[0];
    }
  } else {
    const detected = detectSourceLang(trimmed);
    if (detected === "vi") {
      return { matched: false, confidence: 0, build: () => Promise.resolve(never()) };
    }
    sourceText = trimmed;
    sourceLang = detected;
    targetLang = "vi";
  }

  return {
    matched: true,
    confidence: 0.9,
    build: async () => doTranslate({ sourceText, sourceLang, targetLang, ctx }),
  };
}

async function doTranslate(args: {
  sourceText: string;
  sourceLang: string;
  targetLang: string;
  ctx: TourContext;
}): Promise<ChatResponse> {
  const { sourceText, sourceLang, targetLang } = args;

  if (sourceLang === "vi" && targetLang !== "vi") {
    try {
      const phrases = await loadPhrases(targetLang);
      const hit = lookupPhrase(sourceText, phrases);
      if (hit) {
        return buildPayload({
          sourceLang,
          targetLang,
          sourceText,
          targetText: hit.target,
          latin: hit.latin,
          auto: false,
        });
      }
    } catch {
      // no phrasebook for that lang — fall through to LLM
    }
  }

  if (sourceLang !== "vi" && targetLang === "vi") {
    try {
      const phrases = await loadPhrases(sourceLang);
      const hit = lookupPhraseByTarget(sourceText, phrases);
      if (hit) {
        return buildPayload({
          sourceLang,
          targetLang,
          sourceText,
          targetText: hit.vi,
          auto: false,
        });
      }
    } catch {
      // no phrasebook
    }
  }

  try {
    const llm = await translateWithLLM({ text: sourceText, sourceLang, targetLang });
    return buildPayload({
      sourceLang,
      targetLang,
      sourceText,
      targetText: llm.targetText,
      latin: llm.latin,
      auto: true,
    });
  } catch (err) {
    const reason =
      err instanceof LlmDisabledError
        ? "Chưa có kết quả dịch tự động — vui lòng dùng phrase mẫu (LLM chưa được cấu hình)."
        : err instanceof LlmFailedError
          ? "Chưa có kết quả dịch tự động — lỗi dịch máy, vui lòng thử lại hoặc dùng phrase mẫu."
          : "Chưa có kết quả dịch tự động — vui lòng dùng phrase mẫu.";
    return { kind: "apology", text: reason, outOfScope: true };
  }
}

function buildPayload(p: TranslationPayload): ChatResponse {
  return { kind: "translation", payload: p, outOfScope: false };
}

function never(): ChatResponse {
  return { kind: "apology", text: "", outOfScope: true };
}
