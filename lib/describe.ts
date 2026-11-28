import type {
  ComparisonOperator,
  Condition,
  StatKey,
} from "@/types/game";

import { getClue } from "@/data/clues";

const statLabels: Record<StatKey, string> = {
  sanity: "Sanity",
  knowledge: "Knowledge",
  trust: "Trust",
  danger: "Danger",
};

const operatorLabels: Record<ComparisonOperator, string> = {
  ">": "above",
  ">=": "at least",
  "<": "below",
  "<=": "at most",
  "===": "exactly",
};

const flagLabels: Record<string, string> = {
  foundKey: "Needs the unlogged brass key",
  discoveredRecall: "Needs what you learned about RECALL",
  followedObserver: "Needs to have followed the Observer",
  hasCoreKey: "Needs the RECALL core key",
  trustedCaller: "Needs trust in the Caller",
  trustedManager: "Needs trust in the Manager",
  saved428: "Needs a promise to #428",
};

/** Human-readable requirement hint for locked choices. */
export function describeCondition(condition: Condition): string {
  switch (condition.type) {
    case "flag":
      if (condition.value === false) {
        return "Conflicts with a past choice";
      }
      return flagLabels[condition.key] ?? "A past decision is required";
    case "stat":
      return `${statLabels[condition.stat]} ${operatorLabels[condition.operator]} ${condition.value}`;
    case "clue":
      return getClue(condition.clueId)?.title ?? "Missing evidence";
    case "choice":
      return "A previous decision is required";
    case "playthrough":
      return "Another shift is required";
    case "horror":
      return "You are not disturbed enough";
    case "any":
      return condition.conditions.map(describeCondition).join(" or ");
    case "not":
      return "Conflicts with what you know";
  }
}
