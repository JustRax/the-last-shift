/* =========================================================
   THE LAST SHIFT
   Shared game types
   ========================================================= */

export type StatKey = "sanity" | "knowledge" | "trust" | "danger";

export interface GameStats {
  sanity: number;
  knowledge: number;
  trust: number;
  danger: number;
}

export type ComparisonOperator = ">" | ">=" | "<" | "<=" | "===";

export type Condition =
  | { type: "flag"; key: string; value?: boolean }
  | {
      type: "stat";
      stat: StatKey;
      operator: ComparisonOperator;
      value: number;
    }
  | { type: "clue"; clueId: string }
  | { type: "choice"; choiceId: string }
  | { type: "playthrough"; operator: ">=" | "==="; value: number }
  | { type: "horror"; operator: ComparisonOperator; value: number }
  | { type: "any"; conditions: Condition[] }
  | { type: "not"; conditions: Condition[] };

export type DialogueVariant =
  | "narration"
  | "system"
  | "caller"
  | "428"
  | "manager"
  | "observer"
  | "corrupt";

export interface DialogueLine {
  speaker?: string;
  text: string;
  variant?: DialogueVariant;
  /**
   * When set, the line only plays if the save matches. Used for openings
   * that answer the choice that led into the scene; skipped lines are
   * dropped before the scene starts, so the counter stays correct.
   */
  conditions?: Condition[];
  /**
   * Portrait file name (`"observer"`) or path (`"/assets/portraits/x.png"`).
   * Defaults to the portrait mapped from `variant` / `speaker`.
   */
  portrait?: string;
}

export interface GameEffects {
  stats?: Partial<GameStats>;
  flags?: Record<string, boolean>;
  addClues?: string[];
  removeClues?: string[];
  addEvents?: string[];
  horrorLevel?: number;
}

export interface Choice {
  id: string;
  text: string;
  /** Thumbnail file name or path; defaults to `assets/decisions/<id>.png`. */
  image?: string;
  conditions?: Condition[];
  /** Hide instead of showing the choice as locked. */
  hideWhenLocked?: boolean;
  effects?: GameEffects;
  nextScenario?: string;
  /** Ends the current shift with this ending. */
  endingId?: string;
}

export type InteractionResult =
  | { type: "dialogue"; lines: DialogueLine[] }
  | { type: "clue"; clueId: string }
  | { type: "stat"; stats: Partial<GameStats> }
  | { type: "flag"; flags: Record<string, boolean> }
  | { type: "horror"; level: number }
  | { type: "jumpscare"; jumpscareId: string };

export interface Interaction {
  id: string;
  label: string;
  /** Thumbnail file name or path; defaults to `assets/interactions/<id>.png`. */
  image?: string;
  description?: string;
  conditions?: Condition[];
  /** Investigation note shown when the object has been used. */
  usedLabel?: string;
  result: InteractionResult[];
}

export type SceneBackground =
  | "main-office"
  | "corridor"
  | "archive"
  | "server-room"
  | "restricted-floor"
  | "red-door"
  | "outside";

export interface Scenario {
  id: string;
  chapter: number;
  title: string;
  time: string;
  background: SceneBackground;
  dialogue: DialogueLine[];
  interactions?: Interaction[];
  choices: Choice[];
  horrorLevel?: number;
  onEnter?: GameEffects;
}

export type ClueCategory = "document" | "visual" | "audio" | "physical";

export interface Clue {
  id: string;
  title: string;
  /** Thumbnail file name or path; defaults to `assets/evidence/<id>.png`. */
  image?: string;
  category: ClueCategory;
  source: string;
  summary: string;
}

export interface Ending {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  /** Short beat played in the game console before the ending screen. */
  closing: DialogueLine[];
  paragraphs: string[];
  quote?: string;
}
