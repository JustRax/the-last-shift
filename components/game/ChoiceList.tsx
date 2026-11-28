"use client";

import {
  getChoiceState,
  type RuleState,
} from "@/engine/conditions";
import { describeCondition } from "@/lib/describe";
import type { Choice, Scenario } from "@/types/game";

interface ChoiceListProps {
  scenario: Scenario;
  state: RuleState;
  onChoose: (choiceId: string) => void;
}

export function ChoiceList({
  scenario,
  state,
  onChoose,
}: ChoiceListProps) {
  const choices = scenario.choices
    .map((choice) => ({ choice, status: getChoiceState(state, choice) }))
    .filter((entry) => entry.status !== "hidden");

  return (
    <div className="mt-6">
      <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--ui-text-subtle)]">
        DECISION
      </p>

      <div className="mt-3 grid gap-2">
        {choices.map(({ choice, status }, index) => (
          <ChoiceRow
            key={choice.id}
            choice={choice}
            index={index}
            locked={status === "locked"}
            onChoose={onChoose}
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

