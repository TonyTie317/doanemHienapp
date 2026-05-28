type TranslateArgs = {
  text: string;
  sourceLang: string;
  targetLang: string;
};

type TranslateResult = {
  targetText: string;
  latin?: string;
};

export class LlmDisabledError extends Error {
  constructor() {
    super("LLM_DISABLED");
    this.name = "LlmDisabledError";
  }
}

export class LlmFailedError extends Error {
  constructor(detail: string) {
    super(`LLM_FAILED: ${detail}`);
    this.name = "LlmFailedError";
  }
}

export async function translateWithLLM(
  args: TranslateArgs
): Promise<TranslateResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new LlmDisabledError();

  const langName = (code: string) =>
    ({
      vi: "Vietnamese",
      en: "English",
      ko: "Korean",
      ru: "Russian",
    }[code] ?? code);

  const needsLatin = ["ko", "ru", "ja", "zh"].includes(args.targetLang);

  const prompt = `Translate the following ${langName(args.sourceLang)} text to ${langName(
    args.targetLang
  )}. Return JSON only: {"target":"...", "latin":"..."}. ${
    needsLatin
      ? "Include a Latin-letter romanization in the 'latin' field."
      : "Set 'latin' to empty string."
  }\n\nText: ${args.text}`;

  let res: Response;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5",
        max_tokens: 400,
        messages: [{ role: "user", content: prompt }],
      }),
    });
  } catch (err) {
    throw new LlmFailedError((err as Error).message);
  }

  if (!res.ok) {
    throw new LlmFailedError(`HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    content?: Array<{ type: string; text: string }>;
  };
  const text = data.content?.find((c) => c.type === "text")?.text ?? "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new LlmFailedError("no JSON in response");
  try {
    const parsed = JSON.parse(jsonMatch[0]) as { target?: string; latin?: string };
    if (!parsed.target) throw new Error("missing target");
    return {
      targetText: parsed.target,
      latin: parsed.latin && parsed.latin.length > 0 ? parsed.latin : undefined,
    };
  } catch (err) {
    throw new LlmFailedError((err as Error).message);
  }
}
