"use client";

import { motion } from "framer-motion";

// A slow, spring-physics breathing guide. Used on the landing hero and the
// dashboard. Calm by intention: 4s in, 4s out.
export default function BreatheOrb({ size = 260 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: size - i * 40,
            height: size - i * 40,
            background:
              i === 0
                ? "radial-gradient(circle at 40% 35%, rgba(179,157,219,0.55), rgba(232,160,160,0.35))"
                : i === 1
                ? "radial-gradient(circle at 50% 50%, rgba(165,200,164,0.35), transparent 70%)"
                : "radial-gradient(circle at 50% 50%, rgba(179,157,219,0.25), transparent 70%)",
            filter: "blur(2px)",
          }}
          animate={{ scale: [1, 1.08 - i * 0.02, 1], opacity: [0.7, 1, 0.7] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
      <motion.span
        className="relative font-ui text-[13px] tracking-[0.25em] uppercase text-white/90"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        breathe
      </motion.span>
    </div>
  );
}
