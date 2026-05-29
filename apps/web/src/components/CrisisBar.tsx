"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { crisisResources } from "@/lib/crisisResources";

export default function CrisisBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Always-visible, gentle — never alarming */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 pill glass shadow-soft text-ink hover:bg-white/80 transition-all"
        aria-label="Talk to a person right now"
      >
        <span className="h-2 w-2 rounded-full bg-sage animate-breathe" />
        Talk to a person now
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="relative card max-w-lg w-full p-7"
              initial={{ y: 30, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
            >
              <p className="font-serif text-2xl font-light text-ink">
                You don&apos;t have to hold this alone.
              </p>
              <p className="mt-2 font-sans text-[15px] text-inkSoft leading-relaxed">
                If things feel heavy or unsafe right now, a trained human is ready
                to talk with you — free and confidential.
              </p>

              <div className="mt-5 space-y-3">
                {crisisResources.map((r) => (
                  <a
                    key={r.name}
                    href={r.href}
                    target={r.href?.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="block rounded-2xl border border-ink/10 bg-white/60 px-4 py-3 hover:bg-white/90 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-ui text-[12px] uppercase tracking-wide text-mauve">
                        {r.region}
                      </span>
                      <span className="font-ui text-[15px] font-medium text-ink">
                        {r.contact}
                      </span>
                    </div>
                    <div className="mt-0.5 font-sans text-[14px] text-ink">{r.name}</div>
                    {r.note && (
                      <div className="font-sans text-[13px] text-inkSoft">{r.note}</div>
                    )}
                  </a>
                ))}
              </div>

              <button
                onClick={() => setOpen(false)}
                className="mt-6 w-full btn-ghost"
              >
                Close — I&apos;m okay for now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
