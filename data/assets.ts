/* =========================================================
   THE LAST SHIFT
   Asset manifest

   Everything the game can load from `public/assets` is described
   here. Nothing is hardcoded in components.

   Files are optional. If a file is missing the game degrades
   gracefully: scenes fall back to the CSS-drawn backdrop, portraits
   are hidden, and audio stays silent. See `public/assets/README.md`
   for the full list of expected file names.
   ========================================================= */

import type {
  Choice,
  Clue,
  DialogueLine,
  Interaction,
  SceneBackground,
} from "@/types/game";

export const ASSET_ROOT = "/assets";

/** Horror level at which the `horror-` scene art replaces `normal-`. */
export const HORROR_SCENE_ART_LEVEL = 3;

const scenePath = (file: string) => `${ASSET_ROOT}/scenes/${file}.png`;
const portraitPath = (file: string) => `${ASSET_ROOT}/portraits/${file}.png`;

/* =========================================================
   Scenes
   ========================================================= */

export interface SceneArt {
  /** Calm version of the location. */
  normal: string;
  /** Optional distorted version once the horror level is high enough. */
  horror?: string;
}

export const sceneArt: Record<SceneBackground, SceneArt> = {
  "main-office": {
    normal: scenePath("normal-main-office"),
    horror: scenePath("horror-main-office"),
  },
  corridor: {
    normal: scenePath("normal-corridor"),
    horror: scenePath("horror-corridor"),
  },
  archive: {
    normal: scenePath("normal-archive"),
    horror: scenePath("horror-archive"),
  },
  "server-room": {
    normal: scenePath("normal-server-room"),
    horror: scenePath("horror-server-room"),
  },
  "restricted-floor": {
    normal: scenePath("normal-restricted-floor"),
    horror: scenePath("horror-restricted-floor"),
  },
  "red-door": {
    normal: scenePath("normal-red-door"),
    horror: scenePath("horror-red-door"),
  },
  outside: {
    normal: scenePath("normal-outside"),
    horror: scenePath("horror-outside"),
  },
};

export function getSceneArt(
  background: SceneBackground,
  horrorLevel: number,
): string {
  const art = sceneArt[background];

  if (horrorLevel >= HORROR_SCENE_ART_LEVEL && art.horror) {
    return art.horror;
  }

  return art.normal;
}

/* =========================================================
   Character portraits
   ========================================================= */

/**
 * Portrait file (without directory or extension) per dialogue variant
 * or speaker. The key is matched case-insensitively; `variant` wins
 * over `speaker`.
 */
export const portraitFiles: Record<string, string> = {
  /* Variants */
  narration: "narration",
  system: "system",
  caller: "caller",
  "428": "employee-428",
  manager: "manager",
  observer: "observer",
  corrupt: "corrupt",

  /* Speakers */
  you: "you",
  player: "you",
  me: "you",
  terminal: "terminal",
  keypad: "keypad",
  note: "note",
  handwriting: "handwriting",
  log: "log",
  recording: "recording",
  "memo 06": "memo-06",
  "memo 07": "memo-07",
  "recall memo": "recall-memo",
  voices: "voices",
  "#427": "employee-427",
  "#428": "employee-428",
  "previous #427": "previous-427",
};

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const withPng = (file: string) =>
  /\.(png|jpe?g|webp)$/i.test(file) ? file : `${file}.png`;

const fileName = (path: string) => path.split("/").pop() ?? path;

/**
 * The portrait file a line looks for, whether or not the file exists yet.
 * Used to label the empty portrait slot in the dialogue panel.
 */
export function getPortraitFile(line: DialogueLine): string {
  if (line.portrait) {
    return line.portrait.startsWith("/")
      ? fileName(line.portrait)
      : withPng(line.portrait);
  }

  const keys = [line.variant, line.speaker?.toLowerCase()].filter(
    (key): key is string => Boolean(key),
  );

  for (const key of keys) {
    const file = portraitFiles[key];
    if (file) return `${file}.png`;
  }

  return `${slug(keys[0] ?? "narration")}.png`;
}

/**
 * Resolve the portrait for a dialogue line.
 *
 * A line can set `portrait` itself: either a file name (`"observer"`)
 * or a path (`"/assets/portraits/custom.png"`). Otherwise the line's
 * variant, then its speaker, are looked up in the manifest.
 */
export function getPortraitSrc(line: DialogueLine): string | null {
  if (line.portrait) {
    return line.portrait.startsWith("/")
      ? line.portrait
      : portraitPath(line.portrait);
  }

  const keys = [line.variant, line.speaker?.toLowerCase()].filter(
    (key): key is string => Boolean(key),
  );

  for (const key of keys) {
    const file = portraitFiles[key];
    if (file) return portraitPath(file);
  }

  return null;
}

/* =========================================================
   Evidence, decisions and investigation art

   Every card shows its art slot even before the file exists, so the
   layout is final and dropping the file in is all that is needed.
   ========================================================= */

export interface ArtRef {
  src: string;
  file: string;
}

const artPath = (dir: string, file: string) => `${ASSET_ROOT}/${dir}/${file}`;

export const artDirs = {
  portrait: "portraits",
  evidence: "evidence",
  decisions: "decisions",
  interactions: "interactions",
  scenes: "scenes",
} as const;

function artRef(
  dir: string,
  custom: string | undefined,
  defaultFile: string,
): ArtRef {
  if (custom) {
    if (custom.startsWith("/")) {
      return { src: custom, file: fileName(custom) };
    }

    const file = withPng(custom);
    return { src: artPath(dir, file), file };
  }

  return { src: artPath(dir, defaultFile), file: defaultFile };
}

/** Evidence card art: `assets/evidence/<clue id>.png` by default. */
export function getEvidenceArt(clue: Clue): ArtRef {
  return artRef("evidence", clue.image, withPng(clue.id));
}

/** Decision thumbnail: `assets/decisions/<choice id>.png` by default. */
export function getChoiceArt(choice: Choice): ArtRef {
  return artRef("decisions", choice.image, withPng(choice.id));
}

/** Investigation chip thumbnail: `assets/interactions/<id>.png` by default. */
export function getInteractionArt(interaction: Interaction): ArtRef {
  return artRef("interactions", interaction.image, withPng(interaction.id));
}

/* =========================================================
   Audio
   ========================================================= */

export const audioAssets = {
  ui: {
    click: `${ASSET_ROOT}/audio/sfx/ui-click.mp3`,
    advance: `${ASSET_ROOT}/audio/sfx/ui-advance.mp3`,
  },
  /** One ambient loop per location. */
  ambience: (background: SceneBackground) =>
    `${ASSET_ROOT}/audio/ambient/${background}.mp3`,
  /** One stinger per jumpscare id. */
  jumpscare: (jumpscareId: string) =>
    `${ASSET_ROOT}/audio/jumpscares/${jumpscareId}.mp3`,
};
