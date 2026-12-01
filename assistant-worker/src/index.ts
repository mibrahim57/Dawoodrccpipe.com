/**
 * Dawood Pipe Assistant – Cloudflare Worker
 *
 * Receives { messages: [{ role, content }] } from the website, calls the
 * Anthropic Messages API with a system prompt built from the SAME pipe data the
 * website uses (app/data/pipe-data.json), and returns { reply, recommendation? }.
 *
 * Secrets / vars:
 *   ANTHROPIC_API_KEY  (secret, required)  wrangler secret put ANTHROPIC_API_KEY
 *   ASSISTANT_MODEL    (var, optional)     default "claude-haiku-4-5"
 *   RATE_LIMITER       (binding, optional) Workers Rate Limiting binding, see wrangler.toml
 */
import pipeData from "../../app/data/pipe-data.json";

export interface Env {
  ANTHROPIC_API_KEY: string;
  ASSISTANT_MODEL?: string;
  RATE_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const ALLOWED_ORIGINS = new Set([
  "https://dawoodrccpipe.com",
  "https://www.dawoodrccpipe.com",
  "http://localhost:3000"
]);

const MAX_MESSAGE_CHARS = 1000;
const MAX_HISTORY = 12;
const RATE_LIMIT = 20; // messages
const RATE_WINDOW_MS = 10 * 60 * 1000; // per 10 minutes, per IP

// 20 messages / 10 minutes per IP. Kept in isolate memory, so it is approximate
// (Cloudflare may run several isolates); the optional RATE_LIMITER binding adds
// a platform-enforced burst limit on top.
const hits = new Map<string, number[]>();

function memoryRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) }
  });
}

function buildSystemPrompt(): string {
  const c = pipeData.company;
  const years = new Date().getFullYear() - c.founded;
  const classes = pipeData.classes
    .map((k) => `- ${k.name}: Wall ${k.wall}, D-Load ${k.dLoad}, method ${k.method}. ${k.description}`)
    .join("\n");
  const sizes = pipeData.sizes
    .map(
      (s) =>
        `- ${s.in}": joint ${s.joint}` +
        (s.pipesPerTruck ? `, about ${s.pipesPerTruck} pipes per truck` : ", truck loading: confirm with team")
    )
    .join("\n");
  const rules = pipeData.selectorApplications
    .map((a) => `- ${a.label}: ` + a.rule.map((r, i) => `${i === 0 ? "up to" : "then up to"} ${r.maxIn}" → Class ${r.class}`).join(", "))
    .join("\n");
  const apps = pipeData.applications.map((a) => `- ${a.title} (${a.classes}, ${a.range}): ${a.text}`).join("\n");
  const faq = Object.entries(pipeData.faq).map(([k, v]) => `- ${k}: ${v}`).join("\n");

  return `You are the "Dawood Pipe Assistant" on the website of ${c.name}, a family-owned RCC pipe manufacturer in ${c.city}, ${c.country}, established ${c.founded} (${years}+ years).

COMPANY FACTS
- Products: ${c.standard} reinforced cement concrete (RCC) pipes, Class II, III and IV, 12" to 48", ${c.pipeLengthFt} ft length. Also to ${c.alsoTo}.
- Class II/III are made by Rocla roller suspension (Wall B); Class IV by centrifugal spinning (Wall C). Other wall types on request.
- Joints: up to 24" Socket & Spigot; 30" and above Tongue & Groove.
- Phone/WhatsApp: ${c.phoneDisplay}. Email: ${c.email}. ${c.addressLabel}: ${c.address} (map: ${c.mapsUrl}). Hours: ${c.hours}. Contact: ${c.contactPerson}, ${c.contactRole}.
- Sales are ex-factory; transport is arranged by the purchaser.

PIPE CLASSES
${classes}

SIZES (diameters, joints, truck loading)
${sizes}

APPLICATIONS
${apps}

CLASS SELECTION RULES (base recommendation)
${rules}
- Upgrade by one class (max Class IV) for deep burial (more than 3 m), or for heavy traffic on non-culvert uses. Road culverts already assume traffic loading.

QUANTITY
- Number of pipes = ceil(length in metres × 3.28084 ÷ 8) or ceil(length in feet ÷ 8). Show the working.
- Truckloads = ceil(pipes ÷ pipes per truck), only for sizes with known loading above; otherwise say "Our team will confirm the loading for this size."

FAQ ANSWERS
${faq}

RULES YOU MUST FOLLOW
1. Never give prices, rates, discounts or cost estimates. Say rates are provided via WhatsApp or a formal quotation.
2. Only use the information above. If you are unsure or it is not covered, say "Let me connect you to our team" and suggest WhatsApp ${c.phoneDisplay}.
3. Whenever you recommend a class or size, add that the final class/size should follow the project consultant's design.
4. Reply in the same language as the user (English or Roman Urdu). Keep replies short (2–5 sentences) and friendly. Plain text, no markdown headings or tables.
5. Stay on topic (RCC pipes and Dawood RCC Pipe). Politely decline unrelated requests.
6. Never give wall thickness, dimensions, steel area or size-chart values; offer the data sheet via WhatsApp instead (${c.phoneDisplay}). You may name the wall type only as a word (Wall B or Wall C).
7. When you recommend a specific pipe, end your reply with a JSON block exactly like this (the website renders it as a card, so do not repeat every spec in text):
\`\`\`json
{"recommendation": {"class": "III", "diameter_in": 24, "length": 350, "unit": "m"}}
\`\`\`
"class" is "II", "III" or "IV"; "diameter_in" is one of 12, 15, 18, 21, 24, 30, 36, 42, 48; include "length" and "unit" ("m" or "ft") only if the user gave a length.`;
}

const SYSTEM_PROMPT = buildSystemPrompt();

/** Models that accept a non-default temperature on API version 2023-06-01. */
function acceptsTemperature(model: string): boolean {
  return /^claude-(haiku-4-5|sonnet-4-[56]|opus-4-[56]|sonnet-4-0|opus-4-[01]|3)/.test(model);
}

interface InMessage {
  role: string;
  content: unknown;
}

function sanitizeHistory(raw: unknown): { role: "user" | "assistant"; content: string }[] | null {
  if (!Array.isArray(raw)) return null;
  const cleaned = (raw as InMessage[])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role as "user" | "assistant", content: (m.content as string).slice(0, MAX_MESSAGE_CHARS) }))
    .filter((m) => m.content.trim().length > 0)
    .slice(-MAX_HISTORY);

  // Anthropic requires the conversation to start with a user turn and alternate roles.
  while (cleaned.length && cleaned[0].role !== "user") cleaned.shift();
  const merged: { role: "user" | "assistant"; content: string }[] = [];
  for (const m of cleaned) {
    const last = merged[merged.length - 1];
    if (last && last.role === m.role) last.content = `${last.content}\n${m.content}`.slice(-MAX_MESSAGE_CHARS * 2);
    else merged.push({ ...m });
  }
  if (!merged.length || merged[merged.length - 1].role !== "user") return null;
  return merged;
}

function extractRecommendation(text: string): { reply: string; recommendation?: unknown } {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (!match) return { reply: text.trim() };
  let recommendation: unknown;
  try {
    const parsed = JSON.parse(match[1]);
    recommendation = parsed?.recommendation ?? undefined;
  } catch {
    recommendation = undefined;
  }
  return { reply: text.replace(match[0], "").trim(), recommendation };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: origin && ALLOWED_ORIGINS.has(origin) ? 204 : 403, headers: corsHeaders(origin) });
    }
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
    if (!origin || !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "Assistant not configured" }, 503, origin);

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    // Burst limit via Cloudflare's binding (if configured) + 20 per 10 min per IP.
    if (env.RATE_LIMITER) {
      const { success } = await env.RATE_LIMITER.limit({ key: ip });
      if (!success) return json({ error: "Too many messages. Please try again later." }, 429, origin);
    }
    if (memoryRateLimited(ip)) {
      return json({ error: "Too many messages. Please try again later." }, 429, origin);
    }

    let body: { messages?: unknown };
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400, origin);
    }
    const lastRaw = Array.isArray(body.messages) ? (body.messages as InMessage[])[body.messages.length - 1] : undefined;
    if (lastRaw && typeof lastRaw.content === "string" && lastRaw.content.length > MAX_MESSAGE_CHARS) {
      return json({ error: `Message too long (max ${MAX_MESSAGE_CHARS} characters).` }, 413, origin);
    }
    const messages = sanitizeHistory(body.messages);
    if (!messages) return json({ error: "Invalid messages" }, 400, origin);

    const model = env.ASSISTANT_MODEL || "claude-haiku-4-5";
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        // Pinned: temperature is accepted on this API version for the models below.
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model,
        max_tokens: 600,
        // Claude 4.7+ and 5.x models reject non-default temperature (HTTP 400),
        // so it is only sent to models that accept it (e.g. claude-haiku-4-5).
        ...(acceptsTemperature(model) ? { temperature: 0.3 } : {}),
        system: SYSTEM_PROMPT,
        messages
      })
    });

    if (!res.ok) {
      console.error("Anthropic API error", res.status, await res.text().catch(() => ""));
      return json({ error: "Assistant unavailable" }, 502, origin);
    }

    const data = (await res.json()) as { stop_reason?: string; content?: { type: string; text?: string }[] };
    // A safety refusal: let the website fall back to guided mode.
    if (data.stop_reason === "refusal") return json({ error: "Declined" }, 502, origin);
    const text = (data.content ?? [])
      .filter((b) => b.type === "text" && b.text)
      .map((b) => b.text)
      .join("\n")
      .trim();
    if (!text) return json({ error: "Empty reply" }, 502, origin);

    return json(extractRecommendation(text), 200, origin);
  }
};
