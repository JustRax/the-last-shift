"use client";

import { motion } from "motion/react";

import type { DialogueLine } from "@/types/game";

const variantClass: Record<string, string> = {
  narration: "text-[var(--ui-text-muted)]",
  system: "text-[var(--ui-text-subtle)] uppercase tracking-[0.18em]",
  caller: "italic text-[var(--ui-text)]",
  "428": "text-[var(--ui-text)]",
  manager: "uppercase tracking-[0.18em] text-[var(--ui-text-muted)]",
  observer: "uppercase tracking-[0.3em] text-[var(--ui-text-faint)]",
  corrupt: "text-[var(--ui-danger)]",
};

interface DialoguePanelProps {
  line: DialogueLine;
  index: number;
  total: number;
  onAdvance: () => void;
}

export function DialoguePanel({
  line,
  index,
  total,
  onAdvance,
}: DialoguePanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-subtle)]">
          {line.speaker ?? "TRANSMISSION"}
        </p>

        <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-faint)]">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
      </div>

      <motion.p
        key={`${index}-${line.text.slice(0, 12)}`}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={[
          "min-h-[74px] whitespace-pre-line font-mono text-sm leading-7 sm:text-base sm:leading-8",
          variantClass[line.variant ?? "narration"],
        ].join(" ")}
      >
        {line.text}
      </motion.p>

      <div className="flex items-center justify-between gap-4">
        <p className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--ui-text-faint)] sm:block">
          ENTER / SPACE TO CONTINUE
        </p>

        <button
          type="button"
          onClick={onAdvance}
          autoFocus
          className="min-h-11 w-full border border-[var(--ui-border)] bg-[var(--ui-panel)] px-5 font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:bg-[var(--ui-panel-hover)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)] sm:w-auto"
        >
          {index + 1 < total ? "Continue" : "Proceed"}
        </button>
      </div>
    </div>
  );
}
