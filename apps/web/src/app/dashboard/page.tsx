"use client";

import { motion } from "framer-motion";
import ReflectionCard from "@/components/ReflectionCard";
import BreatheOrb from "@/components/BreatheOrb";
import Disclaimer from "@/components/Disclaimer";
import { reflections, practices } from "@/lib/sampleData";

export default function Dashboard() {
  return (
    <main className="min-h-[100svh] px-5 pt-32 pb-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="pill glass text-inkSoft">Your space — sample reflections</span>
          <h1 className="mt-5 font-serif text-4xl sm:text-5xl font-light text-ink">
            You&apos;ve been working harder than you&apos;ve had time to recover.
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-[16px] text-inkSoft">
            Here&apos;s a gentle picture of your week. These are reflections to notice,
            not grades to pass. Nothing here is a diagnosis.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {reflections.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            >
              <ReflectionCard
                title={r.title}
                value={r.value}
                reflection={r.reflection}
                tone={r.tone}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="card p-7">
            <h2 className="font-serif text-2xl font-light text-ink">A gentle next step</h2>
            <p className="mt-2 font-sans text-[15px] text-inkSoft">
              Based on a quieter, slower kind of week, here are practices that might help
              your system settle. No pressure to do any of them.
            </p>
            <div className="mt-5 space-y-3">
              {practices.map((p) => (
                <div key={p.name} className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full bg-${p.tone} animate-breathe`} />
                      <span className="font-sans text-[16px] text-ink">{p.name}</span>
                    </div>
                    <p className="font-sans text-[13px] text-inkSoft">{p.forWhat}</p>
                  </div>
                  <span className="font-ui text-[13px] text-inkSoft">{p.minutes} min</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-7 flex flex-col items-center justify-center text-center">
            <BreatheOrb size={200} />
            <p className="mt-4 font-serif text-xl font-light text-ink">Take one slow breath with me</p>
            <p className="mt-1 font-sans text-[14px] text-inkSoft">In for four. Out for four. That&apos;s enough for now.</p>
          </div>
        </div>

        <Disclaimer className="mt-12 text-center mx-auto max-w-2xl" />
      </div>
    </main>
  );
}
