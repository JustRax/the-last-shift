"use client";

import { useEffect, useState } from "react";

import {
  getChoiceState,
  type RuleState,
} from "@/engine/conditions";
import { getChoiceArt } from "@/data/assets";
import { describeCondition } from "@/lib/describe";
import type { Choice, Scenario } from "@/types/game";
import { ArtSlot } from "./ArtSlot";

interface ChoiceListProps {
  scenario: Scenario;
  state: RuleState;
  onChoose: (choiceId: string) => void;
}

/**
 * The decision list renders in the same place the dialogue's Continue button
 * occupied, so a second, faster click/tap (or a double click) meant to keep
 * advancing the dialogue would land on the first choice. Decisions only start
 * accepting input once this short window has passed.
 */
const DECISION_ARM_DELAY_MS = 400;

export function ChoiceList({
  scenario,
  state,
  onChoose,
}: ChoiceListProps) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setArmed(true),
      DECISION_ARM_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, []);

  const choices = scenario.choices
    .map((choice) => ({ choice, status: getChoiceState(state, choice) }))
    .filter((entry) => entry.status !== "hidden");

  function handleChoose(choiceId: string) {
    if (!armed) return;
    onChoose(choiceId);
  }

  return (
    <div className="mt-6">
      <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-subtle)]">
        DECISION
      </p>

      <div className="mt-3 grid max-h-[55vh] gap-2 overflow-y-auto pr-1 sm:max-h-none sm:overflow-visible sm:pr-0">
        {choices.map(({ choice, status }, index) => (
          <ChoiceRow
            key={choice.id}
            choice={choice}
            index={index}
            locked={status === "locked"}
            onChoose={handleChoose}
          />
        ))}
      </div>
    </div>
  );
}

function ChoiceRow({
  choice,
  index,
  locked,
  onChoose,
}: {
  choice: Choice;
  index: number;
  locked: boolean;
  onChoose: (choiceId: string) => void;
}) {
  const hint = locked
    ? choice.conditions?.map(describeCondition).join(" · ")
    : undefined;
  const art = getChoiceArt(choice);

  return (
    <button
      type="button"
      disabled={locked}
      onClick={() => onChoose(choice.id)}
      className={[
        "group flex w-full items-start gap-4 border px-4 py-4 text-left transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-border-strong)]",
        locked
          ? "cursor-not-allowed border-[var(--ui-border)] bg-transparent opacity-55"
          : "border-[var(--ui-border)] bg-[var(--ui-panel)] hover:border-[var(--ui-border-strong)] hover:bg-[var(--ui-panel-hover)]",
      ].join(" ")}
    >
      <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-[var(--ui-text-faint)]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <ArtSlot
        src={art.src}
        file={art.file}
        title={`Add public${art.src}`}
        sizes="80px"
        className="h-11 w-16 sm:h-12 sm:w-20"
      />

      <span className="flex-1">
        <span
          className={[
            "block font-mono text-xs leading-6 sm:text-sm",
            locked
              ? "text-[var(--ui-text-subtle)]"
              : "text-[var(--ui-text-muted)] group-hover:text-[var(--ui-text)]",
          ].join(" ")}
        >
          {choice.text}
        </span>

        {hint && (
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--ui-text-faint)]">
            LOCKED — {hint}
          </span>
        )}
      </span>

      {!locked && (
        <span
          aria-hidden="true"
          className="mt-0.5 font-mono text-[10px] text-[var(--ui-text-faint)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--ui-text-muted)]"
        >
          &gt;
        </span>
      )}
    </button>
  );
}

