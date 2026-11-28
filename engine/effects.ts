import type { GameEffects, GameStats } from "@/types/game";

import type { RuleState } from "./conditions";

export const MAX_STAT = 100;
export const MAX_HORROR = 4;

export function clampStat(value: number): number {
  return Math.min(MAX_STAT, Math.max(0, Math.round(value)));
}

export interface EffectsPatch {
  stats?: GameStats;
  flags?: Record<string, boolean>;
  clues?: string[];
  triggeredEvents?: string[];
  horrorLevel?: number;
}

/**
 * Resolve effects into an immutable patch. Stats clamp to 0..100 and the
 * horror level never moves backwards.
 */
export function resolveEffects(
  state: RuleState & { triggeredEvents: string[] },
  effects?: GameEffects,
): EffectsPatch {
  if (!effects) return {};

  const patch: EffectsPatch = {};

  if (effects.stats) {
    const stats: GameStats = { ...state.stats };
    for (const key of Object.keys(effects.stats) as Array<
      keyof GameStats
    >) {
      const delta = effects.stats[key];
      if (typeof delta === "number") {
        stats[key] = clampStat(stats[key] + delta);
      }
    }
    patch.stats = stats;
  }

  if (effects.flags) {
    patch.flags = { ...state.flags, ...effects.flags };
  }

  if (effects.addClues || effects.removeClues) {
    const next = new Set(state.clues);
    effects.addClues?.forEach((clueId) => next.add(clueId));
    effects.removeClues?.forEach((clueId) => next.delete(clueId));
    patch.clues = Array.from(next);
  }

  if (effects.addEvents) {
    const next = new Set(state.triggeredEvents);
    effects.addEvents.forEach((event) => next.add(event));
    patch.triggeredEvents = Array.from(next);
  }

  if (typeof effects.horrorLevel === "number") {
    patch.horrorLevel = Math.max(
      state.horrorLevel,
      Math.min(MAX_HORROR, effects.horrorLevel),
    );
  }

  return patch;
}
