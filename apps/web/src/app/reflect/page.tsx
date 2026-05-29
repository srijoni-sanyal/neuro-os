"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Reflection } from "@/lib/insight";
import { crisisResources } from "@/lib/crisisResources";
import Disclaimer from "@/components/Disclaimer";

export default function Reflect() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Reflection | null>(null);

  async function onReflect() {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await res.json()) as Reflection;
      // a calm, deliberate pause — relief shouldn't feel rushed
      setTimeout(() => {
        setResult(data);
        setLoading(false);
      }, 700);
    } catch {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[100svh] px-5 pt-32 pb-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="pill glass text-inkSoft">However it comes out is okay</span>
          <h1 className="mt-5 font-serif text-4xl sm:text-5xl font-light text-ink">
            What&apos;s sitting with you right now?
          </h1>
          <p className="mt-3 font-sans text-[16px] text-inkSoft">
            You don&apos;t have to make it neat. Write a sentence or a paragraph —
            whatever&apos;s true. This stays on your device in this demo.
          </p>
        </motion.div>

        <div className="mt-8 card p-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            placeholder="Today feels…"
            className="w-full resize-none rounded-2xl bg-transparent p-5 font-sans text-[17px] leading-relaxed text-ink placeholder:text-inkSoft/60 focus:outline-none"
          />
          <div className="flex items-center justify-between px-4 pb-3">
            <span className="font-ui text-[12px] text-inkSoft/70">No analysis is stored.</span>
            <button onClick={onReflect} disabled={loading || !text.trim()} className="btn-primary disabled:opacity-50">
              {loading ? "Taking a breath…" : "Sit with this"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-8 space-y-5"
            >
              <div className="card p-7">
                <p className="font-serif text-2xl font-light leading-snug text-ink">
                  {result.validation}
                </p>
                <p className="mt-4 font-sans text-[16px] leading-relaxed text-inkSoft">
                  {result.insight}
                </p>
                <p className="mt-4 font-sans text-[16px] leading-relaxed text-ink">
                  {result.invitation}
                </p>
                {!result.surfaceSupport && (
                  <div className="mt-6 rounded-2xl bg-white/55 px-5 py-4">
                    <span className="font-ui text-[12px] uppercase tracking-wide text-mauve">
                      A small practice
                    </span>
                    <p className="mt-1 font-sans text-[16px] text-ink">{result.suggestPractice}</p>
                  </div>
                )}
              </div>

              {result.surfaceSupport && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="card p-7 border-rose/30"
                >
                  <p className="font-serif text-2xl font-light text-ink">
                    Please reach a person who can be with you in this.
                  </p>
                  <p className="mt-2 font-sans text-[15px] text-inkSoft">
                    You matter, and you deserve real support right now — free and confidential.
                  </p>
                  <div className="mt-4 space-y-2">
                    {crisisResources.map((r) => (
                      <a
                        key={r.name}
                        href={r.href}
                        target={r.href?.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white/65 px-4 py-3 hover:bg-white/90"
                      >
                        <span className="font-sans text-[15px] text-ink">{r.name}</span>
                        <span className="font-ui text-[15px] font-medium text-rose">{r.contact}</span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <Disclaimer className="mt-14 text-center mx-auto max-w-xl" />
      </div>
    </main>
  );
}
