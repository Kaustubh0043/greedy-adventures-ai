"use client";
import { useEffect, useRef, useState } from "react";
import { DefaultChatTransport, readUIMessageStream } from "ai";
import { MotionConfig, motion } from "motion/react";
import { ArrowUp, MessageCircle, Minus, RotateCcw, X } from "lucide-react";
import { guidance } from "@/content/verified/guidance";
import Markdown from "react-markdown";
import {
  packages,
  destinations,
  facts,
  photo,
  link,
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
export function OpenChat({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={className} onClick={() => window.dispatchEvent(new Event("open-concierge"))}>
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
    return destinations.map((item) => (
      <Destination key={item.name} item={item} />
    ));
  if (["packages", "compare", "booking"].includes(reply.view))
    return (
      <>
        {reply.view === "compare" && <Compare items={items} />}{" "}
        {items.map((p) => (
          <Jump key={p.id} p={p} choose={select} />
        ))}
      </>
    );
  return (
    <>
      <Markdown>
        {facts[reply.view as keyof typeof facts] || facts.unknown}
      </Markdown>
      {["weight", "dubaiLimits", "abuLimits"].includes(reply.view) ? (
        <a
          href={
            packages[
              reply.view === "weight" ? 3 : reply.view === "abuLimits" ? 2 : 0
            ].source
          }
        >
          Official package details ↗
        </a>
      ) : ["weather", "cancellation"].includes(reply.view) ? (
        <a href={link(23).href}>Cancellation policy ↗</a>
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
          "The live concierge is unavailable. Retry, explore the packages below or request a callback.",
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
        <button key={view} onClick={() => shortcut(title, view)}>
          {title} ↗
        </button>
      ))}
    </div>
  );
  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        className="launcher"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => dialog.current?.showModal()}
      >
        <MessageCircle size={20} /> Ask us anything
      </motion.button>
      <dialog ref={dialog} aria-label="Greedy Adventures concierge">
        <div className="panel">
          <div className="bar">
            <Picture image={photo(1)} />
            <span>Jump concierge</span>
            <button title="New conversation" onClick={reset}>
              <RotateCcw />
            </button>
            <button title="Minimize" onClick={() => dialog.current?.close()}>
              <Minus />
            </button>
            <button
              title="Close conversation"
              onClick={() => {
                reset();
                dialog.current?.close();
              }}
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
              <>
                <Picture image={photo(14)} />
                <h2>
                  Let’s find
                  <br />
                  your first jump.
                </h2>
                <p>
                  Compare dropzones, watch a tandem jump or plan a date with the
                  jump concierge.
                </p>
                {actions}
              </>
            )}
            {turns.map((t, i) => (
              <div className={"message " + t.role} key={i}>
                {t.reply ? (
                  <>
                    {t.reply.intro?.map((key, i) => (
                      <p key={i}>{guidance[key]}</p>
                    ))}
                    <Rich reply={t.reply} />
                  </>
                ) : (
                  t.content
                )}
              </div>
            ))}
            {busy && (
              <div role="status" className="pending">
                <p>{busy}</p>
                <div className="skeleton" aria-hidden="true" />
              </div>
            )}
            {error && (
              <div role="alert">
                <p>{error}</p>
                <button onClick={() => send(turns)}>Retry response</button>
                {actions}
                <Human />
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
              <button type="button" onClick={() => active.current?.abort()}>
                Stop
              </button>
            ) : (
              <button aria-label="Send question" disabled={!input.trim()}>
                <ArrowUp />
              </button>
            )}
          </form>
        </div>
      </dialog>
    </MotionConfig>
  );
}
