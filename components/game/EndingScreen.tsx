"use client";

import { motion } from "motion/react";

import { getEnding } from "@/data/endings";

interface EndingScreenProps {
  endingId: string;
  discoveredCount: number;
  onNewShift: () => void;
  onMenu: () => void;
}

export function EndingScreen({
  endingId,
  discoveredCount,
  onNewShift,
  onMenu,
}: EndingScreenProps) {
  const ending = getEnding(endingId);

  if (!ending) {
    return (
      <main className="flex min-h-[100svh] items-center justify-center px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ui-text-muted)]">
            The shift ends without a record.
          </p>

          <button
            type="button"
            onClick={onMenu}
            className="mt-6 border border-[var(--ui-border)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ui-text-muted)]"
          >
            Return to menu
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="landing-page relative min-h-[100svh] overflow-hidden">
      <div className="office-background" />
      <div className="menu-vignette" />
      <div className="crt-overlay pointer-events-none" />
      <div className="scanlines pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-3xl flex-col justify-center px-5 py-16 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-[var(--ui-text-subtle)]">
            {ending.code}
          </p>

          <h1 className="mt-4 font-mono text-3xl uppercase tracking-[0.15em] text-[var(--ui-text)] sm:text-5xl">
            {ending.title}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ui-text-subtle)]">
            {ending.subtitle}
          </p>

          <div className="mt-6 h-px w-16 bg-[var(--ui-border-strong)]" />

          <div className="mt-8 space-y-5">
            {ending.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-mono text-xs leading-7 text-[var(--ui-text-muted)] sm:text-sm sm:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {ending.quote && (
            <p className="mt-8 border-l border-[var(--ui-border-strong)] pl-5 font-mono text-sm uppercase leading-7 tracking-[0.2em] text-[var(--ui-text)]">
              {ending.quote}
            </p>
          )}
        </motion.div>

        <div className="mt-12 border border-[var(--ui-border)] bg-[var(--ui-panel)] p-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-faint)]">
            SHIFT RECORD
          </p>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
            ENDINGS DISCOVERED: {discoveredCount} / 7
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onNewShift}
              className="min-h-11 flex-1 border border-[var(--ui-border)] bg-[var(--ui-surface)] px-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
            >
              Begin another shift
            </button>

            <button
              type="button"
              onClick={onMenu}
              className="min-h-11 flex-1 border border-[var(--ui-border)] bg-[var(--ui-surface)] px-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
            >
              Return to menu
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
