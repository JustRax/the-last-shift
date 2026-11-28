"use client";

import type { GameSettings } from "@/store/gameStore";

interface HorrorLayerProps {
  horrorLevel: number;
  settings: GameSettings;
}

export function HorrorLayer({ horrorLevel, settings }: HorrorLayerProps) {
  if (horrorLevel <= 0) return null;

  const shake =
    horrorLevel >= 3 && !settings.reduceShake && !settings.reduceMotion;

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none fixed inset-0 z-30 overflow-hidden",
        shake ? "horror-shake" : "",
      ].join(" ")}
    >
      {/* Static / interference */}
      <div
        className="absolute inset-0 horror-static"
        style={{ opacity: Math.min(0.16, horrorLevel * 0.03) }}
      />

      {/* Glitch bands */}
      {(horrorLevel >= 2 || settings.reduceFlashing === false) &&
        horrorLevel >= 2 && (
          <>
            <div className="absolute inset-x-0 top-[18%] h-px bg-white/20 mix-blend-screen" />
            <div className="absolute inset-x-0 top-[52%] h-[2px] bg-white/10 mix-blend-screen" />
            <div className="absolute inset-x-0 top-[77%] h-px bg-white/15 mix-blend-screen" />
          </>
        )}

      {/* Darkness creeping in */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent ${Math.max(
            12,
            40 - horrorLevel * 6,
          )}%, rgba(0,0,0,${0.2 + horrorLevel * 0.1}) 100%)`,
        }}
      />

      {horrorLevel >= 4 && !settings.reduceFlashing && (
        <div className="absolute inset-0 horror-flicker bg-white/[0.015]" />
      )}
    </div>
  );
}
