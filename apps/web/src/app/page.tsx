"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import BreatheOrb from "@/components/BreatheOrb";
import SectionReveal from "@/components/SectionReveal";
import Disclaimer from "@/components/Disclaimer";

const progression = [
  { word: "Safety", line: "First, you can put everything down for a moment." },
  { word: "Validation", line: "What you're carrying is real, and it makes sense." },
  { word: "Insight", line: "Slowly, the pattern underneath becomes visible." },
  { word: "Relief", line: "Your system learns it's allowed to soften." },
  { word: "Hope", line: "A next step appears — small and doable." },
  { word: "Momentum", line: "One kind choice makes the next one easier." },
];

export default function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <main className="overflow-clip">
      {/* HERO — entry → safety. First emotional impact in under 3 seconds. */}
      <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center px-5">
        <motion.div style={{ y, opacity: fade }} className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <BreatheOrb size={460} />
        </motion.div>

        <div className="relative z-10 max-w-3xl text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="pill glass text-inkSoft">A digital nervous system for being human</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="mt-7 font-serif text-5xl sm:text-6xl font-light leading-[1.08] text-ink"
          >
            Let&apos;s create a little
            <br />
            more breathing room.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-xl font-sans text-[18px] leading-relaxed text-inkSoft"
          >
            You&apos;re carrying more than most people could hold comfortably. NeuroOS
            isn&apos;t here to fix you — nothing about you is broken. It&apos;s here to
            help you feel a little more capable of facing your life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Link href="/onboarding" className="btn-primary">Begin gently</Link>
            <Link href="/reflect" className="btn-ghost">Just let me write</Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 font-ui text-[12px] tracking-wide text-inkSoft/70"
          >
            No judgment. No diagnosis. No score. Just a calm place to begin.
          </motion.p>
        </div>
      </section>

      {/* EMOTIONAL PROGRESSION */}
      <section id="how" className="relative px-5 py-24">
        <div className="mx-auto max-w-4xl">
          <SectionReveal className="text-center">
            <h2 className="font-serif text-4xl font-light text-ink">How it&apos;s meant to feel</h2>
            <p className="mx-auto mt-3 max-w-xl font-sans text-[16px] text-inkSoft">
              Every screen is designed to move you, gently, from holding it all alone
              toward feeling steady enough to take one small step.
            </p>
          </SectionReveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {progression.map((p, i) => (
              <SectionReveal key={p.word} delay={i * 0.08}>
                <div className="card p-6 h-full">
                  <span className="font-ui text-[12px] uppercase tracking-[0.2em] text-mauve">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-light text-ink">{p.word}</h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-inkSoft">{p.line}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMISE */}
      <section className="relative px-5 py-24">
        <div className="mx-auto max-w-3xl">
          <SectionReveal>
            <div className="card p-10 text-center">
              <p className="font-serif text-3xl sm:text-4xl font-light leading-snug text-ink">
                &ldquo;The calm presence of someone who understands exactly
                what you&apos;re going through.&rdquo;
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 text-left">
                {[
                  ["You will feel", ["Seen", "Understood", "Supported", "Empowered"]],
                  ["You will never feel", ["Judged", "Diagnosed", "Measured", "Reduced to a score"]],
                ].map(([label, items]) => (
                  <div key={label as string} className="rounded-2xl bg-white/50 p-5">
                    <span className="font-ui text-[12px] uppercase tracking-wide text-inkSoft">{label}</span>
                    <ul className="mt-2 space-y-1">
                      {(items as string[]).map((it) => (
                        <li key={it} className="font-sans text-[16px] text-ink">{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <Disclaimer className="mt-8 text-center mx-auto max-w-xl" />
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-5 pb-32">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-light text-ink">Today isn&apos;t about fixing everything.</h2>
          <p className="mt-3 font-sans text-[17px] text-inkSoft">Just the next breath, and the one small step after it.</p>
          <div className="mt-8">
            <Link href="/onboarding" className="btn-primary">Begin gently</Link>
          </div>
          <p className="mt-12 font-ui text-[12px] text-inkSoft/70">
            Engineered by Srijoni Sanyal — sociology, behavioral science & human-centered design.
          </p>
        </SectionReveal>
      </section>
    </main>
  );
}
