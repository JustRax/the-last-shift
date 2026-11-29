import { create } from "zustand";
import { persist } from "zustand/middleware";

import { getEnding } from "@/data/endings";
import { START_SCENARIO_ID } from "@/data/scenarios";
import { getScenario } from "@/engine/scenarios";
import { filterDialogue, meetsConditions } from "@/engine/conditions";
import { resolveEffects } from "@/engine/effects";
import type {
  DialogueLine,
  GameStats,
  InteractionResult,
} from "@/types/game";

export type Theme = "dark" | "light" | "system";

export interface GameSettings {
  reduceFlashing: boolean;
  reduceShake: boolean;
  reduceMotion: boolean;
  audioEnabled: boolean;
  /** Master volume, 0–100. */
  audioVolume: number;
}

export interface GameState {
  currentScenarioId: string;
  currentChapter: number;

  stats: GameStats;

  flags: Record<string, boolean>;
  clues: string[];
  choices: string[];
  triggeredEvents: string[];
  endings: string[];
  achievements: string[];

  playthroughCount: number;
  horrorLevel: number;

  hasSave: boolean;

  theme: Theme;
  settings: GameSettings;

  /* Runtime state (not part of the durable save semantics) */
  usedInteractions: string[];
  dialogue: DialogueLine[];
  dialogueIndex: number;
  /** Last line the player finished reading, kept for the decision screen. */
  lastLine: DialogueLine | null;
  activeJumpscare: string | null;
  endingId: string | null;
  /** Ending reached by the last choice, waiting for its closing beat to play. */
  pendingEndingId: string | null;

  startNewGame: () => void;
  enterScenario: (scenarioId: string) => void;
  advanceDialogue: () => void;
  dismissJumpscare: () => void;
  investigate: (interactionId: string) => void;
  choose: (choiceId: string) => void;
  setTheme: (theme: Theme) => void;
  updateSettings: (patch: Partial<GameSettings>) => void;
  resetProgress: () => void;
}

export const initialStats: GameStats = {
  sanity: 100,
  knowledge: 0,
  trust: 0,
  danger: 0,
};

const initialSettings: GameSettings = {
  reduceFlashing: false,
  reduceShake: false,
  reduceMotion: false,
  audioEnabled: true,
  audioVolume: 70,
};

const initialProgress = {
  currentScenarioId: START_SCENARIO_ID,
  currentChapter: 0,
  stats: { ...initialStats },
  flags: {} as Record<string, boolean>,
  clues: [] as string[],
  choices: [] as string[],
  triggeredEvents: [] as string[],
  endings: [] as string[],
  achievements: [] as string[],
  playthroughCount: 0,
  horrorLevel: 0,
  hasSave: false,
  usedInteractions: [] as string[],
  dialogue: [] as DialogueLine[],
  dialogueIndex: 0,
  lastLine: null as DialogueLine | null,
  activeJumpscare: null as string | null,
  endingId: null as string | null,
  pendingEndingId: null as string | null,
};

/** Unlock an ending and hand the player over to the ending screen. */
function endingPatch(state: GameState, endingId: string): Partial<GameState> {
  return {
    endingId,
    pendingEndingId: null,
    dialogue: [],
    dialogueIndex: 0,
    endings: state.endings.includes(endingId)
      ? state.endings
      : [...state.endings, endingId],
    achievements: state.achievements.includes(`ending:${endingId}`)
      ? state.achievements
      : [...state.achievements, `ending:${endingId}`],
  };
}

function enterScenarioPatch(
  state: GameState,
  scenarioId: string,
): Partial<GameState> {
  const scenario = getScenario(scenarioId);
  if (!scenario) return {};

  const effects = resolveEffects(state, scenario.onEnter);
  /* Entry effects (flags, clues, horror) can gate the opening lines, so the
     scene is filtered against the state the player actually enters with. */
  const enteredState: GameState = { ...state, ...effects };

  return {
    ...effects,
    currentScenarioId: scenario.id,
    currentChapter: scenario.chapter,
    dialogue: filterDialogue(enteredState, scenario.dialogue),
    dialogueIndex: 0,
    lastLine: null,
    horrorLevel: Math.max(
      state.horrorLevel,
      scenario.horrorLevel ?? 0,
      effects.horrorLevel ?? 0,
    ),
    activeJumpscare: null,
    endingId: null,
    pendingEndingId: null,
  };
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...initialProgress,

      theme: "dark",
      settings: initialSettings,

      startNewGame: () =>
        set((state) => {
          const fresh: GameState = {
            ...state,
            ...initialProgress,
            stats: { ...initialStats },
            endings: state.endings,
            achievements: state.achievements,
            playthroughCount: state.playthroughCount + 1,
            hasSave: true,
          };

          return {
            ...initialProgress,
            stats: { ...initialStats },
            endings: state.endings,
            achievements: state.achievements,
            playthroughCount: state.playthroughCount + 1,
            hasSave: true,
            ...enterScenarioPatch(fresh, START_SCENARIO_ID),
          };
        }),

      enterScenario: (scenarioId) =>
        set((state) => enterScenarioPatch(state, scenarioId)),

      advanceDialogue: () =>
        set((state) => {
          if (state.dialogue.length === 0) {
            return state.pendingEndingId
              ? endingPatch(state, state.pendingEndingId)
              : {};
          }
          if (state.dialogueIndex < state.dialogue.length - 1) {
            return { dialogueIndex: state.dialogueIndex + 1 };
          }
          return {
            dialogue: [],
            dialogueIndex: 0,
            lastLine: state.dialogue[state.dialogueIndex] ?? null,
            ...(state.pendingEndingId
              ? endingPatch(state, state.pendingEndingId)
              : {}),
          };
        }),

      dismissJumpscare: () => set({ activeJumpscare: null }),

      investigate: (interactionId) =>
        set((state) => {
          const scenario = getScenario(state.currentScenarioId);
          const interaction = scenario?.interactions?.find(
            (candidate) => candidate.id === interactionId,
          );

          if (!interaction) return {};
          if (!meetsConditions(state, interaction.conditions)) return {};
          if (state.usedInteractions.includes(interaction.id)) return {};

          let working: GameState = { ...state };
          const patch: Partial<GameState> = {
            usedInteractions: [...state.usedInteractions, interaction.id],
          };
          const lines: DialogueLine[] = [];

          const applyEffects = (result: InteractionResult) => {
            if (result.type === "clue") {
              if (!working.clues.includes(result.clueId)) {
                const clues = [...working.clues, result.clueId];
                working = { ...working, clues };
                patch.clues = clues;
              }
              return;
            }

            if (result.type === "stat") {
              const effects = resolveEffects(working, {
                stats: result.stats,
              });
              working = { ...working, ...effects };
              Object.assign(patch, effects);
              return;
            }

            if (result.type === "flag") {
              const effects = resolveEffects(working, {
                flags: result.flags,
              });
              working = { ...working, ...effects };
              Object.assign(patch, effects);
              return;
            }

            if (result.type === "horror") {
              const effects = resolveEffects(working, {
                horrorLevel: result.level,
              });
              working = { ...working, ...effects };
              Object.assign(patch, effects);
            }
          };

          for (const result of interaction.result) {
            if (result.type === "dialogue") {
              lines.push(...result.lines);
              continue;
            }

            if (result.type === "jumpscare") {
              patch.activeJumpscare = result.jumpscareId;
              continue;
            }

            applyEffects(result);
          }

          patch.dialogue = lines;
          patch.dialogueIndex = 0;

          return patch;
        }),

      choose: (choiceId) =>
        set((state) => {
          const scenario = getScenario(state.currentScenarioId);
          const choice = scenario?.choices.find(
            (candidate) => candidate.id === choiceId,
          );

          if (!scenario || !choice) return {};
          if (!meetsConditions(state, choice.conditions)) return {};

          const effects = resolveEffects(state, choice.effects);
          const choicePatch: Partial<GameState> = {
            ...effects,
            choices: [...state.choices, choice.id],
            dialogue: [],
            dialogueIndex: 0,
            activeJumpscare: null,
          };

          if (choice.endingId) {
            const ending = getEnding(choice.endingId);
            if (!ending) return choicePatch;

            const closing = filterDialogue(
              { ...state, ...choicePatch } as GameState,
              ending.closing,
            );

            if (closing.length === 0) {
              return { ...choicePatch, ...endingPatch(state, ending.id) };
            }

            /* Play the walk-out beat in the console first; the ending screen
               opens when its last line is read. */
            return {
              ...choicePatch,
              dialogue: closing,
              dialogueIndex: 0,
              pendingEndingId: ending.id,
            };
          }

          if (choice.nextScenario) {
            const advanced = { ...state, ...choicePatch } as GameState;
            return {
              ...choicePatch,
              ...enterScenarioPatch(advanced, choice.nextScenario),
            };
          }

          return choicePatch;
        }),

      setTheme: (theme) => set({ theme }),

      updateSettings: (patch) =>
        set((state) => ({
          settings: { ...state.settings, ...patch },
        })),

      resetProgress: () =>
        set((state) => {
          if (typeof window !== "undefined") {
            window.localStorage.removeItem("the-last-shift-save");
          }

          return {
            ...initialProgress,
            stats: { ...initialStats },
            hasSave: false,
            playthroughCount: 0,
            endings: [],
            achievements: [],
            theme: state.theme,
            settings: state.settings,
          };
        }),
    }),
    {
      name: "the-last-shift-save",
      version: 1,
      /* Settings and stats gained new fields over time, so older saves
         are merged over the defaults instead of replacing them. */
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<GameState>;

        return {
          ...currentState,
          ...persisted,
          stats: { ...initialStats, ...(persisted.stats ?? {}) },
          settings: { ...initialSettings, ...(persisted.settings ?? {}) },
        };
      },
      partialize: (state) => ({
        currentScenarioId: state.currentScenarioId,
        currentChapter: state.currentChapter,
        stats: state.stats,
        flags: state.flags,
        clues: state.clues,
        choices: state.choices,
        triggeredEvents: state.triggeredEvents,
        endings: state.endings,
        achievements: state.achievements,
        playthroughCount: state.playthroughCount,
        horrorLevel: state.horrorLevel,
        hasSave: state.hasSave,
        theme: state.theme,
        settings: state.settings,
        usedInteractions: state.usedInteractions,
        dialogue: state.dialogue,
        dialogueIndex: state.dialogueIndex,
        lastLine: state.lastLine,
        endingId: state.endingId,
        pendingEndingId: state.pendingEndingId,
      }),
    },
  ),
);
