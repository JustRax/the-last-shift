/* =========================================================
   THE LAST SHIFT
   Audio layer (howler)

   - Every sound is optional: a file that fails to load is marked
     unavailable and the game simply stays silent.
   - All volume is derived from the player's settings, so muting,
     the volume slider and reduced flashing/motion are respected
     everywhere sound is produced.
   - Nothing plays before a user gesture because everything is
     triggered by a click or key press.
   ========================================================= */

import { Howl } from "howler";

import { audioAssets } from "@/data/assets";
import type { GameSettings } from "@/store/gameStore";

type AudioCategory = "ambient" | "ui" | "jumpscare";

/** Relative level of each category before the player volume is applied. */
const categoryVolume: Record<AudioCategory, number> = {
  ambient: 0.4,
  ui: 0.55,
  jumpscare: 0.9,
};

/** Sources that failed to load; they are never requested again. */
const unavailable = new Set<string>();
const howls = new Map<string, Howl>();

interface AmbienceHandle {
  src: string;
  howl: Howl;
}

let currentAmbience: AmbienceHandle | null = null;
let ambienceGeneration = 0;

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function getHowl(src: string, loop = false): Howl | null {
  if (typeof window === "undefined") return null;
  if (unavailable.has(src)) return null;

  const existing = howls.get(src);
  if (existing) return existing;

  const howl = new Howl({
    src: [src],
    loop,
    preload: true,
    volume: 0,
    onloaderror: () => {
      unavailable.add(src);
      howls.delete(src);

      if (currentAmbience?.src === src) {
        currentAmbience = null;
      }
    },
    onplayerror: () => {
      /* Autoplay blocked or unsupported format: stay silent. */
    },
  });

  howls.set(src, howl);
  return howl;
}

function targetVolume(
  category: AudioCategory,
  settings: GameSettings,
  scale = 1,
) {
  if (!settings.audioEnabled) return 0;

  const master = settings.audioVolume / 100;
  return clamp(master * categoryVolume[category] * scale);
}

/* =========================================================
   One-shot sound effects
   ========================================================= */

export function playSfx(
  src: string,
  settings: GameSettings,
  category: AudioCategory = "ui",
  volumeScale = 1,
) {
  const volume = targetVolume(category, settings, volumeScale);
  if (volume <= 0) return;

  const howl = getHowl(src);
  if (!howl) return;

  howl.volume(volume);
  howl.play();
}

export function playJumpscareSound(
  jumpscareId: string,
  settings: GameSettings,
) {
  /* Sudden loud audio accompanies the flash, so it is softened for
     players who asked for less flashing or less motion. */
  const softened = settings.reduceFlashing || settings.reduceMotion;

  playSfx(
    audioAssets.jumpscare(jumpscareId),
    settings,
    "jumpscare",
    softened ? 0.4 : 1,
  );
}

/* =========================================================
   Ambient loop
   ========================================================= */

export function stopAmbience(fadeMs = 600) {
  if (typeof window === "undefined") return;

  const handle = currentAmbience;
  currentAmbience = null;

  if (!handle) return;

  const generation = ++ambienceGeneration;

  if (fadeMs <= 0) {
    handle.howl.stop();
    handle.howl.volume(0);
    return;
  }

  handle.howl.fade(handle.howl.volume(), 0, fadeMs);

  window.setTimeout(() => {
    if (generation !== ambienceGeneration) return;
    handle.howl.stop();
    handle.howl.volume(0);
  }, fadeMs + 80);
}

export function setAmbience(src: string | null, settings: GameSettings) {
  if (typeof window === "undefined") return;

  const fadeMs = settings.reduceMotion ? 0 : 1200;

  if (!src || !settings.audioEnabled || settings.audioVolume <= 0) {
    if (currentAmbience) stopAmbience(fadeMs);
    return;
  }

  const volume = targetVolume("ambient", settings);

  if (currentAmbience?.src === src) {
    const howl = currentAmbience.howl;
    howl.fade(howl.volume(), volume, settings.reduceMotion ? 0 : 200);
    return;
  }

  if (currentAmbience) stopAmbience(fadeMs);

  const howl = getHowl(src, true);
  if (!howl) {
    currentAmbience = null;
    return;
  }

  /* Cancel any pending fade-out from the previous scene. */
  ambienceGeneration += 1;
  currentAmbience = { src, howl };

  if (howl.playing()) {
    howl.fade(howl.volume(), volume, fadeMs);
    return;
  }

  if (fadeMs === 0) {
    howl.volume(volume);
  } else {
    howl.volume(0);
    howl.fade(0, volume, fadeMs);
  }

  howl.play();
}
