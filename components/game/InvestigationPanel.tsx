"use client";

import { getInteractionArt } from "@/data/assets";
import { getAvailableInteractions, meetsConditions } from "@/engine/conditions";
import type { GameState } from "@/store/gameStore";
import type { Scenario } from "@/types/game";
import { ArtSlot } from "./ArtSlot";

interface InvestigationPanelProps {
  scenario: Scenario;
  state: GameState;
  onInvestigate: (interactionId: string) => void;
}

export function InvestigationPanel({
  scenario,
  state,
  onInvestigate,
}: InvestigationPanelProps) {
  const interactions = scenario.interactions ?? [];
  if (interactions.length === 0) return null;

  const available = getAvailableInteractions(state, scenario);

  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-subtle)]">
        INVESTIGATE
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {interactions.map((interaction) => {
          const used = state.usedInteractions.includes(interaction.id);
          const locked =
            !used && !meetsConditions(state, interaction.conditions);
          const usable = available.some(
            (candidate) => candidate.id === interaction.id,
          );
          const art = getInteractionArt(interaction);

          return (
            <button
              key={interaction.id}
              type="button"
              disabled={!usable}
              onClick={() => onInvestigate(interaction.id)}
              title={interaction.description}
              className={[
                "flex min-h-10 items-center gap-2 border px-2 py-2 text-left font-mono text-[10px] uppercase tracking-[0.18em] transition-colors sm:px-3",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]",
                used
                  ? "border-transparent bg-transparent text-[var(--ui-text-faint)]"
                  : locked
                    ? "cursor-not-allowed border-[var(--ui-border)] text-[var(--ui-text-faint)] opacity-60"
                    : "border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-muted)] hover:border-[var(--ui-border-strong)] hover:bg-[var(--ui-panel-hover)] hover:text-[var(--ui-text)]",
              ].join(" ")}
            >
              <ArtSlot
                src={art.src}
                file={art.file}
                title={`Add public${art.src}`}
                sizes="80px"
                className="h-10 w-20"
              />

              <span className="text-[var(--ui-text-faint)]">
                {used ? "✓" : ">"}{" "}
              </span>
              {used ? (interaction.usedLabel ?? "Inspected") : interaction.label}
            </button>
          );
        })}
      </div>

      {available.length === 0 && (
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ui-text-faint)]">
          There is nothing left to examine here.
        </p>
      )}
    </div>
  );
}
