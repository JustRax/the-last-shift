"use client";

import { useState } from "react";

import { useGameStore } from "@/store/gameStore";
import { ThemeToggle } from "./ThemeToggle";

type AccessibilityKey = "reduceFlashing" | "reduceShake" | "reduceMotion";

const accessibilityOptions: Array<{
  key: AccessibilityKey;
  label: string;
  description: string;
}> = [
  {
    key: "reduceFlashing",
    label: "Reduce flashing",
    description:
      "Stops strobing effects during scares and horror events.",
  },
  {
    key: "reduceShake",
    label: "Reduce screen shake",
    description: "Removes camera shake when the signal degrades.",
  },
  {
    key: "reduceMotion",
    label: "Reduce motion",
    description: "Calms interface transitions and horror overlays.",
  },
];

export function SettingsPanel() {
  const settings = useGameStore((state) => state.settings);
  const updateSettings = useGameStore((state) => state.updateSettings);
  const resetProgress = useGameStore((state) => state.resetProgress);
  const endingsCount = useGameStore((state) => state.endings.length);
  const playthroughCount = useGameStore(
    (state) => state.playthroughCount,
  );
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-4">
      <section className="border border-[var(--ui-border)] bg-[var(--ui-panel)] p-5 sm:p-6">
        <ThemeToggle />
      </section>

      <section className="border border-[var(--ui-border)] bg-[var(--ui-panel)] p-5 sm:p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-subtle)]">
          Audio
        </p>

        <p className="mt-2 font-mono text-[10px] leading-5 text-[var(--ui-text-muted)]">
          Ambience and interface feedback. Audio only starts once you
          interact with the game.
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={settings.audioEnabled}
          onClick={() =>
            updateSettings({ audioEnabled: !settings.audioEnabled })
          }
          className={[
            "mt-5 flex w-full items-start justify-between gap-4 border px-4 py-4 text-left transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]",
            settings.audioEnabled
              ? "border-[var(--ui-border-strong)] bg-[var(--ui-accent-soft)]"
              : "border-[var(--ui-border)] bg-[var(--ui-surface)] hover:border-[var(--ui-border-strong)]",
          ].join(" ")}
        >
          <span className="flex-1">
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
              Sound
            </span>

            <span className="mt-1 block font-mono text-[10px] leading-5 text-[var(--ui-text-subtle)]">
              Ambient loops, clicks and scare stingers.
            </span>
          </span>

          <span
            className={[
              "mt-1 flex h-5 w-9 shrink-0 items-center border px-0.5 transition-colors",
              settings.audioEnabled
                ? "border-[var(--ui-border-strong)] bg-[var(--ui-accent-soft)]"
                : "border-[var(--ui-border)]",
            ].join(" ")}
          >
            <span
              className={[
                "h-3 w-3 transition-transform",
                settings.audioEnabled
                  ? "translate-x-4 bg-[var(--ui-text-muted)]"
                  : "translate-x-0 bg-[var(--ui-text-faint)]",
              ].join(" ")}
            />
          </span>
        </button>

        <label className="mt-5 block">
          <span className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
            <span>Volume</span>
            <span className="text-[var(--ui-text-subtle)]">
              {settings.audioVolume}%
            </span>
          </span>

          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={settings.audioVolume}
            disabled={!settings.audioEnabled}
            onChange={(event) =>
              updateSettings({ audioVolume: Number(event.target.value) })
            }
            aria-label="Master volume"
            className="mt-3 h-6 w-full cursor-pointer accent-[var(--ui-text-muted)] disabled:cursor-not-allowed disabled:opacity-40"
          />
        </label>

        <p className="mt-3 font-mono text-[10px] leading-5 text-[var(--ui-text-subtle)]">
          Scare audio is softened while Reduce flashing or Reduce motion
          is enabled.
        </p>
      </section>

      <section className="border border-[var(--ui-border)] bg-[var(--ui-panel)] p-5 sm:p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-subtle)]">
          Accessibility
        </p>

        <p className="mt-2 font-mono text-[10px] leading-5 text-[var(--ui-text-muted)]">
          The night stays intense, but you control how it is presented.
        </p>

        <div className="mt-5 space-y-2">
          {accessibilityOptions.map((option) => {
            const active = settings[option.key];

            return (
              <button
                key={option.key}
                type="button"
                role="switch"
                aria-checked={active}
                onClick={() =>
                  updateSettings({ [option.key]: !active })
                }
                className={[
                  "flex w-full items-start justify-between gap-4 border px-4 py-4 text-left transition-colors",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]",
                  active
                    ? "border-[var(--ui-border-strong)] bg-[var(--ui-accent-soft)]"
                    : "border-[var(--ui-border)] bg-[var(--ui-surface)] hover:border-[var(--ui-border-strong)]",
                ].join(" ")}
              >
                <span className="flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
                    {option.label}
                  </span>

                  <span className="mt-1 block font-mono text-[10px] leading-5 text-[var(--ui-text-subtle)]">
                    {option.description}
                  </span>
                </span>

                <span
                  className={[
                    "mt-1 flex h-5 w-9 shrink-0 items-center border px-0.5 transition-colors",
                    active
                      ? "border-[var(--ui-border-strong)] bg-[var(--ui-accent-soft)]"
                      : "border-[var(--ui-border)]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "h-3 w-3 transition-transform",
                      active
                        ? "translate-x-4 bg-[var(--ui-text-muted)]"
                        : "translate-x-0 bg-[var(--ui-text-faint)]",
                    ].join(" ")}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border border-[var(--ui-border)] bg-[var(--ui-panel)] p-5 sm:p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-subtle)]">
          Shift Data
        </p>

        <div className="mt-4 space-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
          <p>Shifts started: {playthroughCount}</p>
          <p>Endings recovered: {endingsCount}</p>
        </div>

        <p className="mt-4 font-mono text-[10px] leading-5 text-[var(--ui-text-subtle)]">
          Progress is stored in this browser only. Resetting removes
          the current shift, collected evidence, and recovered
          endings.
        </p>

        {confirmReset ? (
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="min-h-11 flex-1 border border-[var(--ui-danger)] px-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-danger)] transition-colors hover:bg-[var(--ui-danger)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-danger)]"
            >
              Confirm reset
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-11 flex-1 border border-[var(--ui-border)] px-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-border-strong)] hover:text-[var(--ui-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="mt-5 min-h-11 w-full border border-[var(--ui-border)] px-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)] transition-colors hover:border-[var(--ui-danger)] hover:text-[var(--ui-danger)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]"
          >
            Reset progress
          </button>
        )}
      </section>
    </div>
  );
}
