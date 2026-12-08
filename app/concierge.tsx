"use client";
import { useEffect, useRef, useState } from "react";
import { DefaultChatTransport, readUIMessageStream } from "ai";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowUp,
  Headset,
  MessageCircle,
  Minus,
  RotateCcw,
  X,
} from "lucide-react";
import { guidance } from "@/content/verified/guidance";
import Markdown from "react-markdown";
import {
  packages,
  destinations,
  facts,
  IMAGES,
  moneySymbol,
  type Package,
} from "@/content/verified/catalog";
import {
  Jump,
  Compare,
  Destination,
  Gallery,
  Film,
  Human,
  Picture,
} from "./cards";
import Booking from "./booking";
import { OpenCallback } from "./callback";

type Reply = {
  intro?: (keyof typeof guidance)[];
  view: string;
  ids: string[];
  text: string;
};
type Turn = { role: "user" | "assistant"; content: string; reply?: Reply };

const shortcuts = [
  ["Find my first jump", "packages"],
  ["Compare packages", "compare"],
  ["Watch the experience", "video"],
  ["Plan my booking", "booking"],
];

export function OpenChat({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("open-concierge"))}
    >
      {children}
    </button>
  );
}

function Rich({ reply }: { reply: Reply }) {
  const [selected, select] = useState<Package>();
  const items = reply.ids.length
    ? packages.filter((p) => reply.ids.includes(p.id))
    : packages;
  if (selected) return <Booking p={selected} />;
  if (reply.view === "video") return <Film />;
  if (reply.view === "gallery") return <Gallery />;
  if (reply.view === "destinations")
    return (
      <div className="rich-places">
        {destinations.map((item) => (
          <Destination key={item.name} item={item} />
        ))}
      </div>
    );
  if (["packages", "compare", "booking"].includes(reply.view))
    return (
      <>
        {reply.view === "compare" && <Compare items={items} />}
        {items.map((p) => (
          <Jump key={p.id} p={p} choose={select} />
        ))}
        {reply.view === "booking" && items.length === 1 && (
          <p className="chat-hint">
            Choose <strong>Plan this jump</strong> to pick a preferred date.
            Nothing is saved until you review and confirm.
          </p>
        )}
      </>
    );
  return (
    <>
      <Markdown>
        {facts[reply.view as keyof typeof facts] || facts.unknown}
      </Markdown>
      {["weight", "dubaiLimits", "abuLimits"].includes(reply.view) ? (
        <a
          className="chat-source"
          href={
            packages[
              reply.view === "weight" ? 3 : reply.view === "abuLimits" ? 2 : 0
            ].source
          }
        >
          Official package details ↗
        </a>
      ) : ["weather", "cancellation"].includes(reply.view) ? (
        <a className="chat-source" href="/cancellations">
          Cancellation policy ↗
        </a>
      ) : (
        <Human />
      )}
    </>
  );
}

export default function Concierge() {
  const dialog = useRef<HTMLDialogElement>(null),
    scroll = useRef<HTMLDivElement>(null),
    follow = useRef(true),
    active = useRef<AbortController | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]),
    [input, setInput] = useState(""),
    [busy, setBusy] = useState(""),
    [error, setError] = useState("");

  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener("open-concierge", open);
    return () => {
      window.removeEventListener("open-concierge", open);
      active.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (follow.current && scroll.current)
      scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [turns, busy, error]);

  function reset() {
    active.current?.abort();
    active.current = null;
    setTurns([]);
    setBusy("");
    setError("");
    setInput("");
  }

  async function send(history: Turn[]) {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    follow.current = true;
    setTurns(history);
    setError("");
    setBusy("Reading your question…");
    try {
      const transport = new DefaultChatTransport({
        api: "/api/chat",
        prepareSendMessagesRequest: () => ({
          body: history
            .slice(-20)
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const stream = await transport.sendMessages({
        trigger: "submit-message",
        chatId: "concierge",
        messages: [],
        abortSignal: controller.signal,
        messageId: undefined,
      });
      let reply: Reply | undefined;
      for await (const message of readUIMessageStream({
        stream,
        terminateOnError: true,
      })) {
        if (controller.signal.aborted) return;
        for (const part of message.parts) {
          if (part.type === "tool-guide") {
            const partial = part.input as Partial<Reply> | undefined;
            const words = Array.isArray(partial?.intro)
              ? partial.intro
                  .map((key) => guidance[key])
                  .filter(Boolean)
                  .join(" ")
              : "";
            setBusy(words || "Preparing your answer…");
            if (part.state === "output-available") reply = part.output as Reply;
          }
        }
      }
      if (!reply) throw Error();
      if (!controller.signal.aborted)
        setTurns([
          ...history,
          {
            role: "assistant",
            content: reply.text || reply.view + " " + reply.ids.join(", "),
            reply,
          },
        ]);
    } catch {
      if (!controller.signal.aborted)
        setError(
          "The live concierge is unavailable. Retry, explore the packages below or ask a person to call you back.",
        );
    } finally {
      if (active.current === controller) {
        active.current = null;
        setBusy("");
      }
    }
  }

  function shortcut(title: string, view: string) {
    follow.current = true;
    setError("");
    setTurns((prev) => [
      ...prev,
      { role: "user", content: title },
      { role: "assistant", content: view, reply: { view, ids: [], text: "" } },
    ]);
  }

  const actions = (
    <div className="actions">
      {shortcuts.map(([title, view]) => (
        <button key={view} type="button" onClick={() => shortcut(title, view)}>
          {title} ↗
        </button>
      ))}
      <OpenCallback>
        Talk to a human <Headset size={14} />
      </OpenCallback>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        className="launcher"
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => dialog.current?.showModal()}
      >
        <MessageCircle size={18} /> Ask us anything
      </motion.button>
      <dialog
        ref={dialog}
        className="concierge-dlg"
        aria-label="Greedy Adventures jump concierge"
        onClose={reset}
      >
        <div className="panel">
          <div className="bar">
            <Picture image={IMAGES.logo} />
            <div className="bar-title">
              <span>Jump concierge</span>
              <small>Greedy Adventures</small>
            </div>
            <button
              type="button"
              title="New conversation"
              aria-label="New conversation"
              onClick={reset}
            >
              <RotateCcw />
            </button>
            <button
              type="button"
              title="Minimize"
              aria-label="Minimize"
              onClick={() => dialog.current?.close()}
            >
              <Minus />
            </button>
            <button
              type="button"
              title="Close conversation"
              aria-label="Close conversation"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div
            className="thread"
            ref={scroll}
            onScroll={(e) => {
              const n = e.currentTarget;
              follow.current =
                n.scrollHeight - n.scrollTop - n.clientHeight < 80;
            }}
          >
            {!turns.length && (
              <div className="chat-empty">
                <div className="chat-empty-img">
                  <Picture image={IMAGES.hero} alt="" />
                </div>
                <h2>
                  Let&apos;s find
                  <br />
                  your first jump.
                </h2>
                <p>
                  Compare dropzones, watch a tandem jump or plan a date with the
                  jump concierge. No sign-in needed.
                </p>
                {actions}
                <p className="chat-demo">
                  Answers use verified package details. Availability, payments
                  and eligibility must be confirmed by the operator.
                </p>
              </div>
            )}
            {turns.map((t, i) => (
              <div className={"message " + t.role} key={i}>
                {t.reply ? (
                  <>
                    {t.reply.intro?.map((key, index) => (
                      <p key={index}>{guidance[key]}</p>
                    ))}
                    <Rich reply={t.reply} />
                  </>
                ) : (
                  t.content
                )}
              </div>
            ))}
            {busy && (
              <div role="status" className="pending" aria-live="polite">
                <p>{busy}</p>
                <div className="skeleton" aria-hidden="true" />
                <div className="skeleton short" aria-hidden="true" />
              </div>
            )}
            {error && (
              <div className="chat-error" role="alert">
                <p>{error}</p>
                <div className="chat-error-actions">
                  <button type="button" onClick={() => send(turns)}>
                    Retry response
                  </button>
                  <OpenCallback>Request a call back</OpenCallback>
                </div>
                {actions}
              </div>
            )}
          </div>
          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault();
              if (input.trim() && !busy) {
                void send([...turns, { role: "user", content: input.trim() }]);
                setInput("");
              }
            }}
          >
            <input
              aria-label="Your question"
              placeholder="Ask about your jump…"
              maxLength={2000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            {busy ? (
              <button
                type="button"
                className="send-btn"
                onClick={() => active.current?.abort()}
              >
                Stop
              </button>
            ) : (
              <button
                className="send-btn"
                aria-label="Send question"
                disabled={!input.trim()}
              >
                <ArrowUp />
              </button>
            )}
          </form>
          <p className="composer-fine">
            Demo concierge · Check official pages before booking.{" "}
            <span>
              {packages.length} verified packages · from{" "}
              {moneySymbol(packages[1])}
            </span>
          </p>
        </div>
      </dialog>
    </MotionConfig>
  );
}
