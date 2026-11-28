"use client";

import { useRouter } from "next/navigation";

import { endings } from "@/data/endings";
import { MenuButton } from "@/components/MenuButton";
import { useHydrated } from "@/hooks/useHydrated";
import { useGameStore } from "@/store/gameStore";

export default function EndingsPage() {
  const router = useRouter();
  const unlockedEndings = useGameStore((state) => state.endings);
  const mounted = useHydrated();

  return (
    <main className="landing-page min-h-[100svh]">
      <div className="office-background" />
      <div className="menu-vignette" />
      <div className="crt-overlay pointer-events-none" />
      <div className="scanlines pointer-events-none" />

      <div className="relative z-10 min-h-[100svh] px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto w-full max-w-3xl">
          <header className="mb-10">
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-[var(--ui-text-subtle)]">
              SYSTEM // SHIFT ARCHIVE
            </p>

            <h1 className="mt-3 font-mono text-3xl uppercase tracking-[0.15em] text-[var(--ui-text)] sm:text-5xl">
              Endings
            </h1>

            <div className="mt-5 h-px w-16 bg-[var(--ui-border-strong)]" />

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ui-text-subtle)]">
              {mounted ? unlockedEndings.length : 0} OF {endings.length}{" "}
              RECOVERED
            </p>
          </header>

          <div className="space-y-3">
            {endings.map((ending) => {
              const unlocked =
                mounted && unlockedEndings.includes(ending.id);

              return (
                <article
                  key={ending.id}
                  className={[
                    "border p-5 sm:p-6",
                    unlocked
                      ? "border-[var(--ui-border)] bg-[var(--ui-panel)]"
                      : "border-[var(--ui-border)] bg-transparent",
                  ].join(" ")}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--ui-text-faint)]">
                      {ending.code}
                    </p>

                    <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-[var(--ui-text-faint)]">
                      {unlocked ? "RECOVERED" : "NO RECORD"}
                    </p>
                  </div>

                  <h2
                    className={[
                      "mt-3 font-mono text-lg uppercase tracking-[0.15em]",
                      unlocked
                        ? "text-[var(--ui-text)]"
                        : "text-[var(--ui-text-faint)]",
                    ].join(" ")}
                  >
                    {unlocked ? ending.title : "— — —"}
                  </h2>

                  {unlocked ? (
                    <>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-subtle)]">
                        {ending.subtitle}
                      </p>

                      <p className="mt-4 font-mono text-[11px] leading-6 text-[var(--ui-text-subtle)]">
                        {ending.paragraphs[0]}
                      </p>

                      {ending.quote && (
                        <p className="mt-4 border-l border-[var(--ui-border-strong)] pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-muted)]">
                          {ending.quote}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-3 font-mono text-[11px] leading-6 text-[var(--ui-text-faint)]">
                      Reach this ending during a shift to recover its record.
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-8">
            <MenuButton onClick={() => router.push("/")}>Back</MenuButton>
          </div>
        </div>
      </div>
    </main>
  );
}
