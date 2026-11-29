"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { audioAssets } from "@/data/assets";
import { getChoiceState } from "@/engine/conditions";
import { useSceneAmbience } from "@/hooks/useAudio";
import { useHydrated } from "@/hooks/useHydrated";
import { getScenario } from "@/engine/scenarios";
import { playSfx } from "@/lib/audio";
import { useGameStore } from "@/store/gameStore";
import { ChoiceList } from "./ChoiceList";
import { DialoguePanel, NarrationEcho } from "./DialoguePanel";
import { EndingScreen } from "./EndingScreen";
import { EvidencePanel } from "./EvidencePanel";
import { GameHud } from "./GameHud";
import { HorrorLayer } from "./HorrorLayer";
import { InvestigationPanel } from "./InvestigationPanel";
import { JumpscareOverlay } from "./JumpscareOverlay";
import { SceneBackdrop } from "./SceneBackdrop";

export function GameScreen() {
  const router = useRouter();
  const state = useGameStore();
  const mounted = useHydrated();
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  useEffect(() => {
    if (mounted && !state.hasSave) {
      router.replace("/");
    }
  }, [mounted, state.hasSave, router]);

  const scenario = getScenario(state.currentScenarioId);

  useSceneAmbience(
    scenario && !state.endingId
      ? audioAssets.ambience(scenario.background)
      : null,
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setEvidenceOpen(false);
        return;
      }

      if (evidenceOpen || state.activeJumpscare || state.endingId) return;

      if (state.dialogue.length > 0) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          playSfx(audioAssets.ui.advance, state.settings);
          state.advanceDialogue();
        }
        return;
      }

      if (!scenario) return;

      const index = Number.parseInt(event.key, 10);
      if (Number.isNaN(index) || index < 1 || index > 9) return;

      const visible = scenario.choices.filter(
        (choice) => getChoiceState(state, choice) !== "hidden",
      );
      const target = visible[index - 1];

      if (target && getChoiceState(state, target) === "available") {
        playSfx(audioAssets.ui.click, state.settings);
        state.choose(target.id);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state, scenario, evidenceOpen]);

  if (!mounted || !state.hasSave) {
    return (
      <main className="flex min-h-[100svh] items-center justify-center bg-[var(--ui-bg)]">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--ui-text-faint)]">
          ESTABLISHING CONNECTION…
        </p>
      </main>
    );
  }

  if (state.endingId) {
    return (
      <EndingScreen
        endingId={state.endingId}
        discoveredCount={state.endings.length}
        onNewShift={() => state.startNewGame()}
        onMenu={() => router.push("/")}
      />
    );
  }

  if (!scenario) {
    return (
      <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 bg-[var(--ui-bg)] px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--ui-danger)]">
          SCENARIO RECORD MISSING
        </p>

        <button
          type="button"
          onClick={() => router.push("/")}
          className="border border-[var(--ui-border)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ui-text-muted)]"
        >
          Return to menu
        </button>
      </main>
    );
  }

  const currentLine = state.dialogue[state.dialogueIndex];

  return (
    <main className="game-root relative min-h-[100svh] overflow-hidden bg-[var(--ui-bg)]">
      <SceneBackdrop
        background={scenario.background}
        horrorLevel={state.horrorLevel}
      />

      <HorrorLayer
        horrorLevel={state.horrorLevel}
        settings={state.settings}
      />

      <div className="crt-overlay pointer-events-none" />
      <div className="scanlines pointer-events-none" />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <GameHud
          scenario={scenario}
          stats={state.stats}
          clueCount={state.clues.length}
          horrorLevel={state.horrorLevel}
          onOpenEvidence={() => {
            playSfx(audioAssets.ui.click, state.settings);
            setEvidenceOpen(true);
          }}
          onExit={() => router.push("/")}
        />

        <div className="flex-1 px-4 py-6 sm:px-6 sm:py-10">
          <div className="mx-auto flex h-full w-full max-w-5xl items-end">
            <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-[var(--ui-text-faint)]">
              {scenario.title.toUpperCase()}
            </p>
          </div>
        </div>

        <section className="game-console relative border-t border-[var(--ui-border)] bg-[var(--ui-surface)]/92 px-4 py-5 backdrop-blur-md sm:px-6 sm:py-7">
          <div className="mx-auto w-full max-w-4xl">
            {currentLine ? (
              <DialoguePanel
                line={currentLine}
                index={state.dialogueIndex}
                total={state.dialogue.length}
                onAdvance={() => {
                  playSfx(audioAssets.ui.advance, state.settings);
                  state.advanceDialogue();
                }}
              />
            ) : (
              <>
                {state.lastLine && <NarrationEcho line={state.lastLine} />}

                <InvestigationPanel
                  scenario={scenario}
                  state={state}
                  onInvestigate={(interactionId) => {
                    playSfx(audioAssets.ui.click, state.settings);
                    state.investigate(interactionId);
                  }}
                />

                <ChoiceList
                  scenario={scenario}
                  state={state}
                  onChoose={(choiceId) => {
                    playSfx(audioAssets.ui.click, state.settings);
                    state.choose(choiceId);
                  }}
                />
              </>
            )}
          </div>
        </section>
      </div>

      <EvidencePanel
        open={evidenceOpen}
        discovered={state.clues}
        onClose={() => setEvidenceOpen(false)}
      />

      {state.activeJumpscare && (
        <JumpscareOverlay
          jumpscareId={state.activeJumpscare}
          settings={state.settings}
          onDismiss={() => state.dismissJumpscare()}
        />
      )}
    </main>
  );
}
