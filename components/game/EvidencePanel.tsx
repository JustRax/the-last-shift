"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";

import { clues } from "@/data/clues";
import { getEvidenceArt } from "@/data/assets";
import type { ClueCategory } from "@/types/game";
import { ArtSlot } from "./ArtSlot";

const categoryOrder: Array<{
  key: ClueCategory;
  label: string;
}> = [
  { key: "document", label: "Documents" },
  { key: "visual", label: "Visual" },
  { key: "audio", label: "Audio" },
  { key: "physical", label: "Objects" },
];

interface EvidencePanelProps {
  open: boolean;
  discovered: string[];
  onClose: () => void;
}

export function EvidencePanel({
  open,
  discovered,
  onClose,
}: EvidencePanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const found = clues.filter((clue) => discovered.includes(clue.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Evidence"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="max-h-[88svh] w-full max-w-2xl overflow-y-auto border border-[var(--ui-border)] bg-[var(--ui-surface)] p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-subtle)]">
              EVIDENCE // {found.length} OF {clues.length}
            </p>

            <h2 className="mt-2 font-mono text-xl uppercase tracking-[0.2em] text-[var(--ui-text)]">
              Evidence
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="min-h-9 border border-[var(--ui-border)] px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
          >
            Close
          </button>
        </div>

        {found.length === 0 ? (
          <p className="mt-8 font-mono text-xs leading-6 text-[var(--ui-text-subtle)]">
            Nothing collected yet. Look around the scene.
          </p>
        ) : (
          <div className="mt-7 space-y-7">
            {categoryOrder.map((category) => {
              const items = found.filter(
                (clue) => clue.category === category.key,
              );

              if (items.length === 0) return null;

              return (
                <section key={category.key}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-faint)]">
                    {category.label}
                  </p>

                  <div className="mt-3 space-y-3">
                    {items.map((clue) => {
                      const art = getEvidenceArt(clue);

                      return (
                        <article
                          key={clue.id}
                          className="flex gap-4 border border-[var(--ui-border)] bg-[var(--ui-panel)] p-4"
                        >
                          <ArtSlot
                            src={art.src}
                            label="EVIDENCE"
                            file={art.file}
                            title={`Add public${art.src}`}
                            sizes="80px"
                            className="h-20 w-20"
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ui-text-muted)]">
                                {clue.title}
                              </h3>

                              <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--ui-text-faint)]">
                                {clue.source}
                              </span>
                            </div>

                            <p className="mt-2 font-mono text-[11px] leading-6 text-[var(--ui-text-subtle)]">
                              {clue.summary}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
