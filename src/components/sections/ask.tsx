"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send } from "lucide-react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import { matchPrompt } from "@/lib/chat";
import type { Messages } from "@/content/types";

type Prompt = Messages["ask"]["prompts"][number];

export function Ask({ ask }: { ask: Messages["ask"] }) {
  const [active, setActive] = useState(0);
  const [draft, setDraft] = useState("");
  const [miss, setMiss] = useState(false);
  const prompt = ask.prompts[active] ?? ask.prompts[0];

  function send() {
    const match = matchPrompt(
      draft,
      ask.prompts.map((item) => item.question),
    );
    if (match === null) {
      setMiss(true);
      return;
    }
    setMiss(false);
    setActive(match);
    setDraft("");
  }

  return (
    <section className="on-dark relative overflow-hidden bg-primary py-20 text-white sm:py-28">
      <Mesh />
      <div className="wrap relative grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading kicker={ask.kicker} title={ask.title} lede={ask.lede} dark />
          <p className="mt-6 max-w-md text-sm text-note">
            {ask.sample} {ask.note}
          </p>
          <div className="mt-6 grid gap-2">
            {ask.prompts.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMiss(false);
                  setActive(index);
                }}
                className={`rounded-2xl border px-4 py-3 text-left font-bold transition hover:bg-white/10 ${
                  index === active ? "border-sprout/50 bg-white/10" : "border-white/15 bg-white/[0.04]"
                }`}
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>
        <div className="glass-dark flex min-h-[34rem] flex-col overflow-hidden rounded-3xl">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <p className="font-extrabold">{ask.window}</p>
            <p className="flex items-center gap-2 text-sm font-bold text-sprout">
              <span className="animate-pulse-soft size-2 rounded-full bg-sprout" aria-hidden />
              {ask.school}
            </p>
          </header>
          <div className="flex flex-1 flex-col gap-4 p-5" aria-live="polite">
            <ChatThread key={prompt.id} prompt={prompt} replayLabel={ask.replay} />
            {miss ? <p className="text-sm text-note">{ask.miss}</p> : null}
          </div>
          <form
            className="flex gap-2 border-t border-white/10 p-4"
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <label className="sr-only" htmlFor="ask-input">
              {ask.placeholder}
            </label>
            <input
              id="ask-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={ask.placeholder}
              className="min-w-0 flex-1 rounded-xl bg-white/10 px-4 py-3 text-white placeholder:text-note"
            />
            <button
              type="submit"
              aria-label={ask.send}
              className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary"
            >
              <Send aria-hidden className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ChatThread({ prompt, replayLabel }: { prompt: Prompt; replayLabel: string }) {
  const [count, setCount] = useState<number | null>(null);
  const [phase, setPhase] = useState<"ask" | "think" | "done">("ask");
  const [run, setRun] = useState(0);
  const shown = count === null ? prompt.question : prompt.question.slice(0, count);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let index = 0;
    // The typed question has to start empty before paint. Reading matchMedia here,
    // not during render, keeps the server HTML and the first client render identical.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- animation start, before paint
    setCount(0);
    setPhase("ask");
    const timer = window.setInterval(() => {
      index += 1;
      setCount(index);
      if (index >= prompt.question.length) {
        window.clearInterval(timer);
        setPhase("think");
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [prompt.question, run]);

  useEffect(() => {
    if (phase !== "think") return;
    const timer = window.setTimeout(() => setPhase("done"), 900);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <>
      <p className="max-w-[85%] self-end rounded-[18px] rounded-br-sm bg-teal px-4 py-3 font-semibold">
        {shown}
        {count !== null && count < prompt.question.length ? (
          <span aria-hidden className="ml-0.5 inline-block h-[1.05em] w-0.5 translate-y-0.5 bg-sprout" />
        ) : null}
      </p>
      <AnimatePresence>
        {phase === "think" ? (
          <motion.ul
            key="steps"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2 text-sm text-note"
          >
            {prompt.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </motion.ul>
        ) : null}
        {phase === "done" || count === null ? (
          <motion.div
            key="answer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white p-4 text-ink"
          >
            <p className="font-bold">{prompt.lead}</p>
            <ul className="mt-3">
              {prompt.rows.map((row) => (
                <li key={`${row.name}-${row.detail}`} className="flex items-center justify-between gap-3 border-t border-line-soft py-2 text-sm">
                  <span className="font-bold">{row.name}</span>
                  <span className="text-muted">{row.meta}</span>
                  <span className="font-bold text-teal">{row.detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        type="button"
        className="self-start text-sm font-bold text-sprout"
        onClick={() => setRun((value) => value + 1)}
      >
        {replayLabel}
      </button>
    </>
  );
}
