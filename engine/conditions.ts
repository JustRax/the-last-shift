import type {
  Choice,
  ComparisonOperator,
  Condition,
  GameStats,
  Interaction,
  Scenario,
} from "@/types/game";

/** The subset of state the rule engine needs to read. */
export interface RuleState {
  stats: GameStats;
  flags: Record<string, boolean>;
  clues: string[];
  choices: string[];
  playthroughCount: number;
  horrorLevel: number;
}

export function compare(
  left: number,
  operator: ComparisonOperator,
  right: number,
): boolean {
  switch (operator) {
    case ">":
      return left > right;
    case ">=":
      return left >= right;
    case "<":
      return left < right;
    case "<=":
      return left <= right;
    case "===":
      return left === right;
  }
}

export function meetsCondition(
  state: RuleState,
  condition: Condition,
): boolean {
  switch (condition.type) {
    case "flag":
      return (
        Boolean(state.flags[condition.key]) === (condition.value ?? true)
      );
    case "stat":
      return compare(
        state.stats[condition.stat],
        condition.operator,
        condition.value,
      );
    case "clue":
      return state.clues.includes(condition.clueId);
    case "choice":
      return state.choices.includes(condition.choiceId);
    case "playthrough":
      return compare(
        state.playthroughCount,
        condition.operator,
        condition.value,
      );
    case "horror":
      return compare(
        state.horrorLevel,
        condition.operator,
        condition.value,
      );
    case "any":
      return condition.conditions.some((nested) =>
        meetsCondition(state, nested),
      );
    case "not":
      return !meetsConditions(state, condition.conditions);
  }
}

export function meetsConditions(
  state: RuleState,
  conditions?: Condition[],
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((condition) => meetsCondition(state, condition));
}

export type ChoiceState = "available" | "locked" | "hidden";

export function getChoiceState(
  state: RuleState,
  choice: Choice,
): ChoiceState {
  if (meetsConditions(state, choice.conditions)) return "available";
  return choice.hideWhenLocked ? "hidden" : "locked";
}

/**
 * Drop dialogue lines whose conditions do not match the current save.
 * A scene's opening can then answer the choice that led into it without
 * duplicating the whole scene per branch.
 */
export function filterDialogue<T extends { conditions?: Condition[] }>(
  state: RuleState,
  lines: T[],
): T[] {
  if (!lines.some((line) => line.conditions?.length)) return lines;
  return lines.filter((line) => meetsConditions(state, line.conditions));
}

export function getAvailableInteractions(
  state: RuleState & { usedInteractions: string[] },
  scenario: Scenario,
): Interaction[] {
  return (scenario.interactions ?? []).filter(
    (interaction) =>
      !state.usedInteractions.includes(interaction.id) &&
      meetsConditions(state, interaction.conditions),
  );
}
