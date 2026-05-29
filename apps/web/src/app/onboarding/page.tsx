"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { segments } from "@/lib/sampleData";
import Disclaimer from "@/components/Disclaimer";

export default function Onboarding() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <main className="min-h-[100svh] px-5 pt-32 pb-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center"
        >
          <span className="pill glass text-inkSoft">No right answer — only what feels true</span>
          <h1 className="mt-6 font-serif text-4xl sm:text-5xl font-light text-ink">
            Where are you, today?
          </h1>
          <p className="mx-auto mt-3 max-w-lg font-sans text-[16px] text-inkSoft">
            This just helps us meet you in the right tone. You can change it anytime,
            and you never have to explain yourself.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {segments.map((s, i) => {
            const active = selected === s.id;
            return (
              <motion.button
                key={s.id}
                onClick={() => setSelected(s.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className={`card p-6 text-left transition-all ${
                  active ? "ring-2 ring-mauve shadow-glow" : ""
                }`}
              >
                <span className={`h-3 w-3 rounded-full inline-block bg-${s.tone} animate-breathe`} />
                <h3 className="mt-3 font-serif text-2xl font-light text-ink">{s.label}</h3>
                <p className="mt-2 font-sans text-[14px] leading-relaxed text-inkSoft">{s.blurb}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-10 text-center"
            >
              <p className="font-sans text-[16px] text-inkSoft">
                Thank you for trusting us with that. Let&apos;s take it slowly from here.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/reflect" className="btn-primary">Start with a few words</Link>
                <Link href="/dashboard" className="btn-ghost">See my space</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Disclaimer className="mt-16 text-center mx-auto max-w-xl" />
      </div>
    </main>
  );
}
