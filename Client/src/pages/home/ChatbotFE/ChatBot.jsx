import { useState, useRef, useEffect, useCallback } from "react";
import "./ChatBot.css";

/* ============================================================
   CHAT WIDGET — CONFIGURATION
   ⚙️ All editable content and behaviour lives here.
   ============================================================ */
const CONFIG = {
  botName:   "Aria",
  botRole:   "Security Assistant",
  botInitials: "A",

  // greeting: "Hi! This is your AI assistant",
  greeting: "Hi! I'm Aria, your security intelligence assistant. How can I help you today?",

  quickReplies: [
    "What services do you offer?",
    "Tell me about compliance",
    "How do I get started?",
    "Book a consultation",
  ],


  placeholder: "Ask me anything…",
  // placeholder: "Write Your message",

  /* ⚙️ Typing indicator delay in ms — how long the bot "thinks"
     before the response appears during MOCK mode.
     ⚠️ Remove this entirely once real backend is wired —
        use actual response time instead.                        */
  mockDelay: 1200,

  /* ⚙️ Max messages kept in state before oldest are trimmed.
     ⚠️ Backend: send only the last N messages as context
        to avoid hitting token limits. Recommended: 10–20.      */
  maxMessages: 60,

  /* ⚙️ Widget position — change values to reposition.
     ⚠️ These are CSS custom properties applied inline.
        bottom/right are set in ChatWidget.css :root.           */
  position: { bottom: "2rem", right: "2rem" },
};

/* ============================================================
   MOCK RESPONSES — remove this entire block once backend live
   ⚠️ This is ONLY for UI testing. Replace sendToBackend()
      with a real fetch call (see BACKEND INTEGRATION below).
   ============================================================ */
const MOCK_RESPONSES = [
  "We offer a full range of cybersecurity services including VAPT, SOC, compliance advisory, and incident response.",
  "Our compliance practice covers ISO 27001, SOC 2, GDPR, DPDPA 2023, NIST, and emerging AI regulation.",
  "You can book a consultation by filling out our contact form or reaching us directly at info@securwires.com.",
  "Our team typically responds within one business day. For urgent matters, call us directly.",
  "We support enterprises across BFSI, healthcare, fintech, retail, manufacturing, and telecom sectors.",
];

let mockIdx = 0;
const getMockResponse = () => {
  const r = MOCK_RESPONSES[mockIdx % MOCK_RESPONSES.length];
  mockIdx++;
  return r;
};

/* ============================================================
   BACKEND INTEGRATION — REPLACE sendToBackend() WHEN READY

   Current state: returns mock response after CONFIG.mockDelay.

   When wiring real backend, replace the function body with:

   export async function sendToBackend(messages) {
     const res = await fetch("/api/chat", {
       method:  "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
         // Send last N messages as context array
         messages: messages.slice(-10).map(m => ({
           role:    m.role,       // "user" | "assistant"
           content: m.text,
         })),
       }),
     });
     if (!res.ok) throw new Error(`Server ${res.status}`);
     const data = await res.json();
     return data.reply;  // ← your backend returns { reply: "..." }
   }

   STREAMING (optional upgrade):
   If your backend streams (SSE / ReadableStream), replace the
   above with a stream reader and update the last bot message
   incrementally — see docs.anthropic.com/streaming.

   PAYLOAD SHAPE your backend receives:
   {
     messages: [
       { role: "user",      content: "..." },
       { role: "assistant", content: "..." },
       ...
     ]
   }

   EXPECTED RESPONSE:
   { reply: "Your bot's response text here" }

   ERROR HANDLING:
   If fetch throws or res is not ok → widget shows error bubble.
   ============================================================ */
async function sendToBackend(messages) {
  /* ⚠️ MOCK — delete this block and implement real fetch above */
  await new Promise(r => setTimeout(r, CONFIG.mockDelay));
  return getMockResponse();
}

/* ── Unique message id ──────────────────────────────────── */
let _id = 0;
const uid = () => `msg_${++_id}_${Date.now()}`;

/* ── Message shape ──────────────────────────────────────────
   { id, role:"user"|"assistant"|"system", text, status, ts }
   status: "sending" | "ok" | "error"                         */

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function ChatWidget() {
  const [open,      setOpen]     = useState(false);
  const [messages,  setMessages] = useState([]);
  const [input,     setInput]    = useState("");
  const [isTyping,  setIsTyping] = useState(false);
  const [unread,    setUnread]   = useState(0);
  const [started,   setStarted]  = useState(false); /* greeting shown? */

  const inputRef   = useRef(null);
  const bottomRef  = useRef(null);
  const listRef    = useRef(null);

  /* ── Scroll to bottom on new message ─────────────────────── */
  const scrollBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
  }, []);

  useEffect(() => { scrollBottom(); }, [messages, isTyping, scrollBottom]);

  /* ── Focus input when chat opens ─────────────────────────── */
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
      setUnread(0);
    }
  }, [open]);

  /* ── Show greeting on first open ─────────────────────────── */
  useEffect(() => {
    if (open && !started) {
      setStarted(true);
      const greetMsg = {
        id:     uid(),
        role:   "assistant",
        text:   CONFIG.greeting,
        status: "ok",
        ts:     new Date(),
        showQuickReplies: true,  /* ⚠️ quick replies only on first message */
      };
      /* Slight delay so the open animation plays first */
      setTimeout(() => setMessages([greetMsg]), 300);
    }
  }, [open, started]);

  /* ── Add message helper ──────────────────────────────────── */
  const addMessage = (msg) => {
    setMessages(prev => {
      const next = [...prev, msg];
      /* Trim oldest if over limit */
      return next.length > CONFIG.maxMessages
        ? next.slice(next.length - CONFIG.maxMessages)
        : next;
    });
  };

  /* ── Send message ────────────────────────────────────────── */
  const send = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    /* Add user message */
    const userMsg = { id: uid(), role: "user", text: trimmed, status: "ok", ts: new Date() };
    addMessage(userMsg);
    setInput("");
    setIsTyping(true);

    try {
      /* ⚠️ Replace sendToBackend with real fetch when ready */
      const reply = await sendToBackend([...messages, userMsg]);
      const botMsg = { id: uid(), role: "assistant", text: reply, status: "ok", ts: new Date() };
      addMessage(botMsg);
      /* ✨ Increment unread badge if chat is closed */
      if (!open) setUnread(n => n + 1);
    } catch (err) {
      console.error("[ChatWidget]", err);
      addMessage({
        id:     uid(),
        role:   "assistant",
        text:   "Sorry, I'm having trouble connecting. Please try again or email us directly.",
        status: "error",
        ts:     new Date(),
      });
    } finally {
      setIsTyping(false);
    }
  }, [messages, isTyping, open]);

  /* ── Keyboard send (Enter, Shift+Enter = newline) ────────── */
  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  /* ── Format timestamp ────────────────────────────────────── */
  const fmtTime = (ts) =>
    ts?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) ?? "";

  /* ── Clear chat ─────────────────────────────────────────── */
  const clearChat = () => {
    setMessages([]);
    setStarted(false);
    setUnread(0);
  };

  return (
    <>
      {/* ── Floating trigger button ───────────────────────── */}
      <button
        className={`cw-trigger${open ? " cw-trigger--open" : ""}`}
        onClick={() => setOpen(v => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        {/* ✨ Morphs between chat icon and X */}
        <span className="cw-trigger__icon cw-trigger__icon--chat" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="1.8"
               strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
          </svg>
        </span>
        <span className="cw-trigger__icon cw-trigger__icon--close" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2"
               strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </span>

        {/* ✨ Unread badge */}
        {unread > 0 && !open && (
          <span className="cw-badge" aria-label={`${unread} unread messages`}>
            {unread > 9 ? "9+" : unread}
          </span>
        )}

        {/* ✨ Pulse ring around button — draws attention */}
        <span className="cw-trigger__pulse" aria-hidden="true" />
      </button>

      {/* ── Chat panel ─────────────────────────────────────── */}
      <div
        className={`cw-panel${open ? " cw-panel--open" : ""}`}
        role="dialog"
        aria-label={`Chat with ${CONFIG.botName}`}
        aria-modal="false"
      >
        {/* ── Header ──────────────────────────────────────── */}
        <div className="cw-header">
          <div className="cw-header__identity">
            {/* ✨ Bot avatar */}
            <div className="cw-avatar" aria-hidden="true">
              {CONFIG.botInitials}
              {/* Online dot */}
              <span className="cw-avatar__dot" />
            </div>
            <div className="cw-header__info">
              <span className="cw-header__name">{CONFIG.botName}</span>
              <span className="cw-header__role">{CONFIG.botRole}</span>
            </div>
          </div>

          {/* ✨ Header actions */}
          <div className="cw-header__actions">
            {/* Clear chat */}
            <button
              className="cw-header__btn"
              onClick={clearChat}
              aria-label="Clear conversation"
              title="Clear conversation"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2"
                   strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
              </svg>
            </button> 
            {/* Close */}
            <button
              className="cw-header__btn"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2.5"
                   strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── Message list ─────────────────────────────────── */}
        <div className="cw-messages" ref={listRef} aria-live="polite" aria-relevant="additions">
          {messages.length === 0 && (
            <div className="cw-empty">
              <div className="cw-empty__icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.5"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
              </div>
              <p>Opening chat…</p>
            </div>
          )}

          {messages.map((msg, i) => {
            const isBot  = msg.role === "assistant";
            const isLast = i === messages.length - 1;
            return (
              <div
                key={msg.id}
                className={`cw-msg cw-msg--${msg.role}${msg.status === "error" ? " cw-msg--error" : ""}`}
              >
                {/* Bot avatar — shown only on first consecutive bot message */}
                {isBot && (
                  <div className="cw-msg__avatar" aria-hidden="true">
                    {CONFIG.botInitials}
                  </div>
                )}

                <div className="cw-msg__col">
                  <div className="cw-msg__bubble">
                    {/* ✨ Message text — preserves line breaks */}
                    {msg.text.split("\n").map((line, li) => (
                      <span key={li}>
                        {line}
                        {li < msg.text.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>

                  {/* Timestamp */}
                  <span className="cw-msg__ts" aria-label={`Sent at ${fmtTime(msg.ts)}`}>
                    {fmtTime(msg.ts)}
                  </span>

                  {/* ✨ Quick reply chips — only on first bot message */}
                  {isBot && msg.showQuickReplies && isLast && (
                    <div className="cw-chips" role="group" aria-label="Quick replies">
                      {CONFIG.quickReplies.map(chip => (
                        <button
                          key={chip}
                          className="cw-chip"
                          onClick={() => send(chip)}
                          disabled={isTyping}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )} 
                </div>
              </div>
            );
          })}

          {/* ✨ Typing indicator */}
          {isTyping && (
            <div className="cw-msg cw-msg--assistant cw-msg--typing">
              <div className="cw-msg__avatar" aria-hidden="true">{CONFIG.botInitials}</div>
              <div className="cw-msg__col">
                <div className="cw-msg__bubble cw-typing-bubble" aria-label="Bot is typing">
                  <span className="cw-dot" aria-hidden="true" />
                  <span className="cw-dot" aria-hidden="true" />
                  <span className="cw-dot" aria-hidden="true" />
                </div>
              </div>
            </div>
          )}

          {/* Scroll anchor */}
          <div ref={bottomRef} aria-hidden="true" />
        </div>

        {/* ── Input area ───────────────────────────────────── */}
        <div className="cw-input-area">
          <textarea
            ref={inputRef}
            className="cw-input"
            placeholder={CONFIG.placeholder}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            maxLength={1000}
            /* ⚠️ auto-grow: handled by CSS field-sizing or JS if needed */
            style={{ height: "auto" }}
            onInput={e => {
              /* ✨ Auto-grow textarea up to 5 lines */
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
            }}
            aria-label="Type your message"
            disabled={isTyping}
          />
          <button
            className="cw-send"
            onClick={() => send(input)}
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>

        {/* ✨ Footer branding */}
        <div className="cw-footer">
          {/* Powered by <span className="cw-footer__brand">SecurWires AI</span> */}
        </div>
      </div>
    </>
  );
}