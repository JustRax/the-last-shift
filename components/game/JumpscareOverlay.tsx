"use client";

import { useEffect, useRef, useState } from "react";

import { getJumpscare } from "@/data/jumpscares";
import { playJumpscareSound } from "@/lib/audio";
import type { GameSettings } from "@/store/gameStore";

interface JumpscareOverlayProps {
  jumpscareId: string;
  settings: GameSettings;
  onDismiss: () => void;
}

export function JumpscareOverlay({
  jumpscareId,
  settings,
  onDismiss,
}: JumpscareOverlayProps) {
  const jumpscare = getJumpscare(jumpscareId);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    dismissRef.current?.focus();

    const timer = window.setTimeout(() => setArmed(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    playJumpscareSound(jumpscareId, settings);
  }, [jumpscareId, settings]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        armed &&
        (event.key === "Enter" ||
          event.key === " " ||
          event.key === "Escape")
      ) {
        event.preventDefault();
        onDismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [armed, onDismiss]);

  const flash = !settings.reduceFlashing && !settings.reduceMotion;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label={jumpscare?.title ?? "Signal interrupted"}
      className={[
        "fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-black px-6 text-center",
        flash ? "jumpscare-flash" : "",
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 horror-static opacity-30"
      />

      <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[var(--ui-danger)]">
        {jumpscare?.title ?? "SIGNAL INTERRUPTED"}
      </p>

      <p className="max-w-xl font-mono text-2xl uppercase leading-10 tracking-[0.2em] text-white sm:text-4xl sm:leading-[1.4]">
        {jumpscare?.caption ?? "It was already here."}
      </p>

      <button
        ref={dismissRef}
        type="button"
        disabled={!armed}
        onClick={onDismiss}
        className="mt-4 min-h-11 border border-white/25 px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70 transition-colors hover:border-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-30"
      >
        {armed ? "Continue" : "Breathe"}
      </button>
    </div>
  );
}
