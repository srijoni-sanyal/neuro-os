"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-6xl px-5">
        <nav className="mt-4 flex items-center justify-between rounded-full glass px-5 py-2.5 shadow-soft">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-gradient-to-br from-mauve to-rose animate-breathe" />
            <span className="font-serif text-[19px] font-light tracking-tight text-ink">
              NeuroOS
            </span>
          </Link>
          <div className="hidden sm:flex items-center gap-1 font-ui text-[14px] text-inkSoft">
            <Link href="/#how" className="px-3 py-1.5 rounded-full hover:bg-white/60">How it feels</Link>
            <Link href="/reflect" className="px-3 py-1.5 rounded-full hover:bg-white/60">Reflect</Link>
            <Link href="/dashboard" className="px-3 py-1.5 rounded-full hover:bg-white/60">Dashboard</Link>
          </div>
          <Link href="/onboarding" className="pill bg-ink text-white hover:opacity-90">
            Begin gently
          </Link>
        </nav>
      </div>
    </header>
  );
}
