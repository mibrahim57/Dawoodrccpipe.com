"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { whatsappUrl } from "../../data/pipes";
import { Icon, WhatsAppIcon } from "../Icons";
import RobotMascot from "./RobotMascot";
import {
  MENU_CHIPS,
  cardFromAi,
  initialState,
  respond,
  summaryMessage,
  type BotMessage,
  type Card,
  type Chip,
  type GuidedState
} from "./guided";

interface ChatMessage extends BotMessage {
  id: number;
  role: "bot" | "user";
}

const ASSISTANT_URL = process.env.NEXT_PUBLIC_ASSISTANT_URL ?? "";
const BUBBLE_KEY = "dawood-assistant-bubble-dismissed";
const AI_TIMEOUT_MS = 8000;
const FLOAT_WA_MESSAGE = "Assalam o Alaikum, I'd like a quotation for RCC pipes. Size: __  Class: __  Quantity: __";

const WELCOME: BotMessage = {
  text: "Assalam o Alaikum! 👋 I'm the Dawood Pipe Assistant. How can I help with your project today?",
  chips: MENU_CHIPS
};

function readDismissed(): boolean {
  try {
    return window.localStorage.getItem(BUBBLE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeDismissed() {
  try {
    window.localStorage.setItem(BUBBLE_KEY, "1");
  } catch {
    /* storage unavailable: ignore */
  }
}

const BUBBLE_SESSION_KEY = "dawood-assistant-bubble-shown";

function readShownThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(BUBBLE_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function writeShownThisSession() {
  try {
    window.sessionStorage.setItem(BUBBLE_SESSION_KEY, "1");
  } catch {
    /* storage unavailable: ignore */
  }
}

function cardToText(card: Card): string {
  return `${card.title}. ${card.rows.map(([k, v]) => `${k}: ${v}`).join(", ")}`;
}

interface AiResult {
  reply: string;
  recommendation?: { class?: string; diameter_in?: number; length?: number; unit?: string };
}

async function askAi(history: { role: "user" | "assistant"; content: string }[]): Promise<AiResult | null> {
  if (!ASSISTANT_URL) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
  try {
    const res = await fetch(ASSISTANT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-12) }),
      signal: controller.signal
    });
    if (!res.ok) return null;
    const json = (await res.json()) as AiResult;
    if (!json || typeof json.reply !== "string" || !json.reply.trim()) return null;
    return json;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function RecommendationCard({ card }: { card: Card }) {
  return (
    <div className="max-w-[92%] overflow-hidden rounded-xl border border-[#EADFCA] bg-white text-[13px]">
      <div className="flex items-center gap-1.5 bg-gold-tint px-3.5 py-2.5 font-bold text-gold-text">
        <Icon name="check" size={15} strokeWidth={2.6} />
        {card.title}
      </div>
      <dl>
        {card.rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 border-t border-[#F1EADB] px-3.5 py-1.5">
            <dt className="text-[#6B6B6B]">{k}</dt>
            <dd className="text-right font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {card.note && (
        <p className="border-t border-[#F1EADB] bg-[#FDFBF7] px-3.5 py-2 text-[11.5px] leading-snug text-[#6B6B6B]">
          {card.note}
        </p>
      )}
    </div>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, role: "bot", ...WELCOME }]);
  const [guided, setGuided] = useState<GuidedState>(initialState);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(Boolean(ASSISTANT_URL));

  const idRef = useRef(1);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  // Starts blocked so the bubble never flashes before the overlap check has run.
  const [bubbleBlocked, setBubbleBlocked] = useState(true);
  // WhatsApp attention pulse counter (each increment replays the ring once).
  const [pulse, setPulse] = useState(0);
  // Floating row steps aside while it would cover content marked [data-keep-clear] (e.g. the map card buttons).
  const rowRef = useRef<HTMLDivElement>(null);
  const [rowHidden, setRowHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const row = rowRef.current;
      if (!row) return;
      const r = row.getBoundingClientRect();
      const hit = Array.from(document.querySelectorAll<HTMLElement>("[data-keep-clear]")).some((el) => {
        const s = el.getBoundingClientRect();
        return s.width > 0 && r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom;
      });
      setRowHidden(hit);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [open]);
  const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: WELCOME.text ?? "" }
  ]);

  // Speech bubble: once per session, 4 s after load, auto-hides after 8 s.
  useEffect(() => {
    if (readDismissed() || readShownThisSession()) return;
    let hide: ReturnType<typeof setTimeout> | undefined;
    const show = setTimeout(() => {
      setBubble(true);
      writeShownThisSession();
      hide = setTimeout(() => setBubble(false), 8000);
    }, 4000);
    return () => {
      clearTimeout(show);
      if (hide) clearTimeout(hide);
    };
  }, []);

  // WhatsApp pulse: once every 8 s during the first 30 s only.
  useEffect(() => {
    const timers = [2000, 10000, 18000, 26000].map((ms) => setTimeout(() => setPulse((n) => n + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, []);

  // While the bubble is up, hide it (visibility only) if it overlaps any main button or the WhatsApp pill.
  useEffect(() => {
    if (!bubble) return;
    const check = () => {
      const el = bubbleRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const blocked = Array.from(document.querySelectorAll<HTMLElement>(".btn, [data-float=\"whatsapp\"]")).some((b) => {
        const s = b.getBoundingClientRect();
        return s.width > 0 && r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom;
      });
      setBubbleBlocked(blocked);
    };
    const raf = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [bubble]);

  const dismissBubble = useCallback(() => {
    setBubble(false);
    writeDismissed();
  }, []);

  const openChat = () => {
    dismissBubble();
    setOpen(true);
  };

  const closeChat = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }, []);

  // Focus management, Esc, focus trap, mobile scroll lock.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    requestAnimationFrame(() => inputRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeChat();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    const mobile = window.matchMedia("(max-width: 639px)").matches;
    const prevOverflow = document.body.style.overflow;
    if (mobile) document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeChat]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  const pushBot = useCallback((replies: BotMessage[]) => {
    setMessages((prev) => [...prev, ...replies.map((r) => ({ ...r, id: idRef.current++, role: "bot" as const }))]);
    for (const r of replies) {
      const content = [r.text, r.card ? cardToText(r.card) : ""].filter(Boolean).join("\n");
      if (content) historyRef.current.push({ role: "assistant", content });
    }
  }, []);

  const handle = useCallback(
    async (value: string, label?: string) => {
      const text = value.trim();
      if (!text || typing) return;
      const shown = label ?? text;
      setMessages((prev) => [
        // Hide chips on earlier messages once the user has answered.
        ...prev.map((m) => (m.chips ? { ...m, chips: undefined } : m)),
        { id: idRef.current++, role: "user", text: shown }
      ]);
      historyRef.current.push({ role: "user", content: shown });

      const isCommand = text.startsWith("__");
      const inGuidedFlow = guided.flow !== "idle";

      // AI mode: only for free text outside a guided step.
      if (aiAvailable && !isCommand && !inGuidedFlow) {
        setTyping(true);
        const ai = await askAi(historyRef.current);
        setTyping(false);
        if (ai) {
          const card = ai.recommendation ? cardFromAi(ai.recommendation) : undefined;
          pushBot([{ text: ai.reply, card, chips: card ? [{ label: "💬 Get a quotation", value: "__quote" }] : undefined }]);
          return;
        }
        // Worker error or timeout: fall back silently to guided mode for the session.
        setAiAvailable(false);
      }

      setTyping(true);
      const [next, replies] = respond(guided, text);
      setGuided(next);
      // Small delay so replies feel conversational.
      await new Promise((r) => setTimeout(r, 320));
      setTyping(false);
      pushBot(replies);
    },
    [aiAvailable, guided, pushBot, typing]
  );

  const onChip = (chip: Chip) => void handle(chip.value, chip.label);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = input.slice(0, 1000);
    setInput("");
    void handle(v);
  };

  const waHref = whatsappUrl(summaryMessage(guided.data));

  return (
    <>
      {/* Floating buttons (both hidden while the chat panel is open). */}
      {!open && (
        // One row, bottom-right, aligned to the bottom: [robot + chip] 12px [WhatsApp pill in the corner].
        // Fades out (opacity only, so its box stays measurable) while it would cover any [data-keep-clear] element.
        <div
          ref={rowRef}
          aria-hidden={rowHidden || undefined}
          className={`fixed bottom-5 right-5 z-[60] flex items-end gap-3 transition-opacity duration-200 ${
            rowHidden ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          {/* Robot assistant (secondary) */}
          <div data-float="robot" className="relative">
            {bubble && (
              // ABOVE the robot, right-aligned to it so it extends left and never goes off-screen.
              // Kept invisible whenever it would sit on a main button or the WhatsApp pill.
              <div
                ref={bubbleRef}
                aria-hidden={bubbleBlocked || undefined}
                className={`absolute bottom-full right-0 mb-2 ${bubbleBlocked ? "invisible" : ""}`}
              >
                <div className="relative w-max max-w-[190px] animate-fade-in rounded-2xl bg-white py-2.5 pl-3.5 pr-8 text-[13px] font-semibold leading-snug text-ink shadow-[0_10px_30px_rgba(0,0,0,.14)] sm:w-[220px] sm:max-w-none sm:py-3 sm:pl-4 sm:pr-9 sm:text-[14px]">
                  <button type="button" onClick={openChat} className="text-left">
                    👋 Which pipe do you need? Ask me!
                  </button>
                  <button
                    type="button"
                    onClick={dismissBubble}
                    aria-label="Dismiss message"
                    className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full text-[#888] hover:bg-sand hover:text-ink"
                  >
                    <Icon name="x" size={15} />
                  </button>
                  {/* Tail pointing down at the robot */}
                  <span aria-hidden="true" className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 bg-white" />
                </div>
              </div>
            )}
            <button
              ref={launcherRef}
              type="button"
              onClick={openChat}
              aria-label="Ask Pipe Assistant"
              aria-haspopup="dialog"
              className="group relative flex flex-col items-center gap-1 rounded-2xl focus-visible:outline-offset-4"
            >
              {/* Hover / keyboard-focus label (same style as the former "Chat on WhatsApp" label), shown ABOVE
                  the robot so it never overlaps the WhatsApp pill. Hover-capable devices only; hidden while the
                  speech bubble is visible. */}
              {!(bubble && !bubbleBlocked) && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-[13px] font-semibold text-white opacity-0 shadow transition-opacity [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Ask Pipe Assistant
                </span>
              )}
              <RobotMascot className="h-[68px] w-[52px] animate-float drop-shadow-[0_8px_14px_rgba(60,40,10,.18)] transition-transform group-hover:scale-105 sm:h-[84px] sm:w-[64px]" />
              {/* Always-visible chip, centred under the robot */}
              <span className="whitespace-nowrap rounded-full border border-line bg-white px-2.5 py-1 text-[12px] font-bold leading-none text-[#9A6A0F] shadow-[0_4px_12px_rgba(60,40,10,.08)]">
                Pipe Help
              </span>
            </button>
          </div>

          {/* WhatsApp (primary), rightmost / corner item */}
          <a
            href={whatsappUrl(FLOAT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Dawood RCC Pipe on WhatsApp"
            data-float="whatsapp"
            className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[15px] font-bold text-white shadow-[0_10px_26px_rgba(37,211,102,.4)] transition-transform hover:scale-[1.03] max-[379px]:gap-1.5 max-[379px]:px-4 max-[379px]:py-2.5"
          >
            {/* Attention pulse: re-keyed every 8 s during the first 30 s */}
            {pulse > 0 && (
              <span key={pulse} aria-hidden="true" className="pointer-events-none absolute inset-0 animate-wa-pulse rounded-full" />
            )}
            <WhatsAppIcon size={22} />
            WhatsApp
          </a>
        </div>
      )}

      {/* Chat panel */}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="assistant-title"
          className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-white sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[min(640px,calc(100vh-40px))] sm:w-[420px] sm:rounded-[20px] sm:shadow-panel"
        >
          <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#C8901E,#A8730F)] px-4 py-3.5 text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
              <img src="/images/assistant/robot-head.svg" alt="" width={30} height={27} />
            </span>
            <div className="min-w-0">
              <h2 id="assistant-title" className="font-sans text-base font-bold leading-tight">
                Dawood Pipe Assistant
              </h2>
              <p className="flex items-center gap-1.5 text-xs opacity-95">
                <span className="h-2 w-2 rounded-full bg-[#7CFC9A]" aria-hidden="true" />
                Online · replies instantly
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="ml-auto flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"
            >
              <Icon name="x" size={22} />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-cream p-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((m) =>
              m.role === "user" ? (
                <p
                  key={m.id}
                  className="max-w-[85%] self-end whitespace-pre-line rounded-[14px] rounded-tr-[4px] bg-gold-hover px-3.5 py-2.5 text-[14px] leading-normal text-white"
                >
                  {m.text}
                </p>
              ) : (
                <div key={m.id} className="flex flex-col items-start gap-2">
                  {m.text && (
                    <p className="max-w-[88%] whitespace-pre-line rounded-[14px] rounded-tl-[4px] border border-[#EEE5D3] bg-white px-3.5 py-2.5 text-[14px] leading-normal text-ink">
                      {m.text}
                    </p>
                  )}
                  {m.card && <RecommendationCard card={m.card} />}
                  {m.chips && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.chips.map((c) => (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => onChip(c)}
                          className="min-h-[36px] rounded-full border border-gold bg-white px-3 py-1.5 text-[13px] font-semibold text-gold-text hover:bg-gold-tint"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
            {typing && (
              <p className="flex w-fit gap-1 rounded-[14px] rounded-tl-[4px] border border-[#EEE5D3] bg-white px-4 py-3" aria-label="Assistant is typing">
                <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-gold" />
              </p>
            )}
          </div>

          <div className="border-t border-[#EEE] bg-white px-3 pb-3 pt-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mb-2.5 min-h-[42px] w-full rounded-[10px] py-2 text-[14px]"
            >
              <WhatsAppIcon size={18} /> Continue on WhatsApp
            </a>
            <form onSubmit={onSubmit} className="flex items-center gap-2">
              <label htmlFor="assistant-input" className="sr-only">
                Message
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                autoComplete="off"
                placeholder="Type in English or Roman Urdu…"
                className="min-w-0 flex-1 rounded-full border border-[#E3DCCD] px-4 py-2.5 text-[16px] text-ink placeholder:text-[#8A8A8A] focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 sm:text-[14px]"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || typing}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-hover text-white hover:bg-gold-text disabled:opacity-50"
              >
                <Icon name="send" size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
