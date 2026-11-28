"use client";

import type { GameStats, Scenario } from "@/types/game";

interface GameHudProps {
  scenario: Scenario;
  stats: GameStats;
  clueCount: number;
  horrorLevel: number;
  onOpenEvidence: () => void;
  onExit: () => void;
}

const statOrder: Array<{ key: keyof GameStats; label: string }> = [
  { key: "sanity", label: "Sanity" },
  { key: "knowledge", label: "Knowledge" },
  { key: "trust", label: "Trust" },
  { key: "danger", label: "Danger" },
];

export function GameHud({
  scenario,
  stats,
  clueCount,
  horrorLevel,
  onOpenEvidence,
  onExit,
}: GameHudProps) {
  return (
    <header className="border-b border-[var(--ui-border)] bg-[var(--ui-surface)]/85 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-subtle)]">
              CHAPTER {String(scenario.chapter).padStart(2, "0")}{" // "}
              {scenario.title}
            </p>

            <p className="mt-1 font-mono text-sm uppercase tracking-[0.2em] text-[var(--ui-text)]">
              {scenario.time}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenEvidence}
              className="min-h-9 border border-[var(--ui-border)] bg-[var(--ui-panel)] px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
            >
              Evidence {clueCount > 0 ? `(${clueCount})` : ""}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="min-h-9 border border-[var(--ui-border)] bg-[var(--ui-panel)] px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
            >
              Menu
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
          {statOrder.map(({ key, label }) => {
            const value = stats[key];
            return (
              <div key={key}>
                <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--ui-text-subtle)]">
                  <span>{label}</span>
                  <span className="text-[var(--ui-text-muted)]">{value}</span>
                </div>

                <div className="mt-1 h-1 w-full bg-[var(--ui-border)]">
                  <div
                    className={
                      key === "danger"
                        ? "h-full bg-[var(--ui-danger)] transition-[width] duration-500"
                        : "h-full bg-[var(--ui-text-muted)] transition-[width] duration-500"
                    }
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {horrorLevel > 0 && (
        <div className="border-t border-[var(--ui-border)] px-4 py-1 text-center font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-faint)] sm:px-6">
          SIGNAL INTEGRITY {Math.max(0, 100 - horrorLevel * 22)}%
        </div>
      )}
    </header>
  );
}
