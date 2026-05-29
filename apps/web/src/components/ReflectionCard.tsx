"use client";

import { motion } from "framer-motion";

// A reframed, gentle version of the original "TelemetryScorecard".
// SAFE FRAMING: we show a soft qualitative reflection, not a clinical score
// or diagnosis. The number is a self-noticing prompt, never a verdict.
interface ReflectionCardProps {
  title: string;
  value: number; // 0-100, a gentle self-reflection signal
  reflection: string;
  tone?: "mauve" | "sage" | "rose";
}

const toneMap = {
  mauve: { dot: "bg-mauve", text: "text-mauve" },
  sage: { dot: "bg-sage", text: "text-sage" },
  rose: { dot: "bg-rose", text: "text-rose" },
};

export default function ReflectionCard({
  title,
  value,
  reflection,
  tone = "mauve",
}: ReflectionCardProps) {
  const t = toneMap[tone];
  return (
    <motion.div
      animate={{ scale: [1.0, 1.02, 1.0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="card p-6"
    >
      <div className="flex flex-col space-y-4">
        <span className="flex items-center gap-2 font-ui text-[13px] tracking-wide text-inkSoft uppercase">
          <span className={`h-2 w-2 rounded-full ${t.dot} animate-breathe`} />
          {title}
        </span>

        {/* Gentle progress, not a clinical gauge */}
        <div className="flex items-end gap-3">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-serif text-4xl font-light text-ink"
          >
            {value}
            <span className="text-2xl text-inkSoft">%</span>
          </motion.span>
        </div>
        <div className="h-2 w-full rounded-full bg-ink/5 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${t.dot}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${value}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
        </div>

        <p className="font-sans text-[15px] text-inkSoft leading-relaxed">
          {reflection}
        </p>
      </div>
    </motion.div>
  );
}
