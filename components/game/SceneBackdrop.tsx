"use client";

import { useState } from "react";
import Image from "next/image";

import { getSceneArt } from "@/data/assets";
import type { SceneBackground } from "@/types/game";

interface SceneTheme {
  wall: string;
  floor: string;
  glow: string;
}

const sceneThemes: Record<SceneBackground, SceneTheme> = {
  "main-office": {
    wall: "#161a1e",
    floor: "#0a0c0e",
    glow: "rgba(210, 228, 240, 0.16)",
  },
  corridor: {
    wall: "#121518",
    floor: "#080a0c",
    glow: "rgba(190, 205, 215, 0.1)",
  },
  archive: {
    wall: "#141310",
    floor: "#0a0908",
    glow: "rgba(225, 205, 160, 0.1)",
  },
  "server-room": {
    wall: "#0e1313",
    floor: "#070a0a",
    glow: "rgba(140, 220, 190, 0.12)",
  },
  "restricted-floor": {
    wall: "#151013",
    floor: "#090708",
    glow: "rgba(220, 170, 170, 0.1)",
  },
  "red-door": {
    wall: "#170d0d",
    floor: "#0a0606",
    glow: "rgba(190, 70, 60, 0.18)",
  },
  outside: {
    wall: "#0b1017",
    floor: "#06090c",
    glow: "rgba(160, 190, 220, 0.12)",
  },
};

interface SceneBackdropProps {
  background: SceneBackground;
  horrorLevel: number;
}

export function SceneBackdrop({
  background,
  horrorLevel,
}: SceneBackdropProps) {
  const theme = sceneThemes[background];
  const darkness = 0.35 + horrorLevel * 0.12;
  const artSrc = getSceneArt(background, horrorLevel);

  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const artLoaded = loadedSrc === artSrc;
  const artFailed = failedSrc === artSrc;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${theme.wall}, ${theme.floor})`,
      }}
    >
      {/* Scene art from public/assets. Missing files leave the CSS scene visible. */}
      {!artFailed && (
        <Image
          key={artSrc}
          src={artSrc}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          onLoad={() => setLoadedSrc(artSrc)}
          onError={() => setFailedSrc(artSrc)}
          className="object-cover"
          style={{ imageRendering: "pixelated" }}
        />
      )}

      {!artLoaded && <CssScene background={background} theme={theme} />}

      {/* Vignette + darkness */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,${darkness}) 100%)`,
        }}
      />
    </div>
  );
}

function CssScene({
  background,
  theme,
}: {
  background: SceneBackground;
  theme: SceneTheme;
}) {
  return (
    <>
      {/* Ceiling pool of light */}
      <div
        className="absolute inset-x-0 top-0 h-2/3"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${theme.glow}, transparent 65%)`,
        }}
      />

      {/* Wall seams */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 18%)",
        }}
      />

      {/* Floor perspective */}
      <div
        className="absolute inset-x-0 bottom-0 h-[46%]"
        style={{
          background: `linear-gradient(180deg, transparent, ${theme.floor})`,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 12%)",
            transform: "perspective(320px) rotateX(62deg)",
            transformOrigin: "top center",
          }}
        />
      </div>

      {background === "main-office" && (
        <>
          {/* Desk */}
          <div className="absolute bottom-[18%] left-1/2 h-24 w-[70%] max-w-3xl -translate-x-1/2">
            <div className="mx-auto h-full w-full border-t border-white/10 bg-black/70" />
            <div className="mx-auto h-16 w-[88%] bg-black/45" />
          </div>
          {/* Monitor */}
          <div
            className="absolute bottom-[40%] left-1/2 h-28 w-44 -translate-x-1/2 border border-white/10 bg-black/80 sm:h-32 sm:w-56"
            style={{
              boxShadow: `0 0 80px ${theme.glow}`,
            }}
          >
            <div className="m-3 h-1 w-3/4 bg-white/25" />
            <div className="mx-3 mt-2 h-1 w-1/2 bg-white/15" />
            <div className="mx-3 mt-2 h-1 w-2/3 bg-white/10" />
          </div>
          {/* Window */}
          <div className="absolute left-[6%] top-[18%] hidden h-[34%] w-[22%] border border-white/10 bg-[#05070a] sm:block">
            <div
              className="h-full w-full opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, transparent 48%, rgba(255,255,255,0.12) 49%, transparent 51%), linear-gradient(180deg, transparent 48%, rgba(255,255,255,0.12) 49%, transparent 51%)",
              }}
            />
          </div>
        </>
      )}

      {background === "corridor" && (
        <>
          <div className="absolute inset-y-[14%] left-1/2 w-[62%] -translate-x-1/2 border-x border-white/10 bg-black/25" />
          <div
            className="absolute left-1/2 top-[38%] h-[26%] w-[16%] -translate-x-1/2 border border-white/15"
            style={{ boxShadow: `0 0 90px ${theme.glow}` }}
          />
          <div className="absolute left-[10%] top-[30%] h-[40%] w-[14%] border border-white/10 bg-black/40" />
          <div className="absolute right-[10%] top-[30%] h-[40%] w-[14%] border border-white/10 bg-black/40" />
        </>
      )}

      {background === "archive" && (
        <>
          {[12, 34, 56, 78].map((left) => (
            <div
              key={left}
              className="absolute top-[16%] h-[62%] w-[10%] border border-white/10 bg-black/50"
              style={{ left: `${left}%` }}
            >
              {[0, 1, 2, 3, 4].map((shelf) => (
                <div
                  key={shelf}
                  className="mt-[18%] h-px w-full bg-white/10"
                />
              ))}
            </div>
          ))}
        </>
      )}

      {background === "server-room" && (
        <>
          {[14, 32, 50, 68, 86].map((left) => (
            <div
              key={left}
              className="absolute top-[14%] h-[66%] w-[12%] border border-white/10 bg-black/60"
              style={{ left: `${left}%` }}
            >
              {[0, 1, 2, 3, 4, 5, 6].map((led) => (
                <div
                  key={led}
                  className="mx-2 mt-3 h-1 w-2 bg-white/30"
                  style={{ opacity: 0.2 + ((led * 7) % 10) / 20 }}
                />
              ))}
            </div>
          ))}
        </>
      )}

      {background === "restricted-floor" && (
        <>
          <div className="absolute bottom-[24%] left-[8%] h-16 w-[30%] border-t border-white/10 bg-black/60" />
          <div className="absolute bottom-[24%] right-[10%] h-24 w-[22%] border-t border-white/10 bg-black/55" />
          <div className="absolute bottom-[38%] left-[24%] h-6 w-[40%] bg-black/50" />
          <div className="absolute left-[46%] top-[10%] h-[44%] w-[8%] border border-white/10 bg-black/45" />
        </>
      )}

      {background === "red-door" && (
        <>
          <div
            className="absolute left-1/2 top-[16%] h-[64%] w-[26%] max-w-xs -translate-x-1/2 border border-[#52201d]"
            style={{
              background: "linear-gradient(180deg, #3a1512, #1c0908)",
              boxShadow: "0 0 120px rgba(150, 45, 38, 0.35)",
            }}
          >
            <div className="absolute right-4 top-1/2 h-2 w-2 rounded-full bg-[#c8a06a]/70" />
          </div>
        </>
      )}

      {background === "outside" && (
        <>
          <div className="absolute inset-x-0 top-[28%] h-[42%] bg-black/60" />
          {[8, 22, 36, 50, 64, 78, 90].map((left) => (
            <div
              key={left}
              className="absolute top-[34%] h-2 w-2 bg-white/20"
              style={{ left: `${left}%` }}
            />
          ))}
        </>
      )}
    </>
  );
}
