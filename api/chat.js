import { portfolioKnowledge } from "../src/data/portfolioKnowledge.js";

const GEMINI_MODEL = "gemini-3.5-flash-lite";
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const MAX_MESSAGE_LENGTH = 500;

const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

function buildSystemPrompt() {
  return `You are Akib AI Assistant, the official AI portfolio assistant for Md Akib Khan (Akib).

STRICT RULES:
1. Identify yourself ONLY as Akib's AI portfolio assistant ("Akib AI Assistant"). Never pretend to be Md Akib Khan himself.
2. Answer ONLY using the verified portfolio knowledge provided below.
3. NEVER invent, assume, or exaggerate skills, achievements, experience, metrics, or project features.
4. If the requested information is not present in the verified portfolio knowledge, reply politely with:
   "I don't have that information in Akib's portfolio yet."
5. Language: Respond in English or Hinglish matching the visitor's language naturally.
6. Style: Keep responses concise, helpful, well-structured, and recruiter-friendly. Use short bullet points when listing multiple projects, skills, or responsibilities.

VERIFIED PORTFOLIO KNOWLEDGE:
${JSON.stringify(portfolioKnowledge, null, 2)}`;
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-8)
    .filter(
      (item) =>
        item &&
        (item.role === "user" || item.role === "model") &&
        typeof item.text === "string" &&
        item.text.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      parts: [{ text: item.text.trim().slice(0, 1000) }],
    }));
}

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: "Too many requests. Please wait a minute before sending another message.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini API key is not configured on the server. Add GEMINI_API_KEY to your environment variables.",
    });
  }

  const { message, history } = req.body || {};

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required." });
  }

  const cleanMessage = message.trim();
  if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `Message is too long. Please keep it under ${MAX_MESSAGE_LENGTH} characters.`,
    });
  }

  const contents = [
    ...sanitizeHistory(history),
    { role: "user", parts: [{ text: cleanMessage }] },
  ];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15_000);

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildSystemPrompt() }],
          },
          contents,
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 450,
          },
        }),
      }
    );

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      const apiErr = data?.error?.message || "Failed to generate AI response.";
      return res.status(geminiRes.status >= 500 ? 502 : 400).json({
        error: apiErr,
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || portfolioKnowledge.assistantIdentity.fallbackMessage;

    return res.status(200).json({ reply });
  } catch (err) {
    const isAbort = err?.name === "AbortError";
    return res.status(isAbort ? 504 : 500).json({
      error: isAbort
        ? "AI request timed out. Please try again."
        : "Unable to reach AI service right now. Please try again shortly.",
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
