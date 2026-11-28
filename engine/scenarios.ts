import { scenarios } from "@/data/scenarios";
import type { Scenario } from "@/types/game";

const scenarioIndex = new Map(
  scenarios.map((scenario) => [scenario.id, scenario]),
);

export function getScenario(
  scenarioId: string,
): Scenario | undefined {
  return scenarioIndex.get(scenarioId);
}

export function scenarioExists(scenarioId: string): boolean {
  return scenarioIndex.has(scenarioId);
}
