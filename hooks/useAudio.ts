"use client";

import { useEffect } from "react";

import { setAmbience, stopAmbience } from "@/lib/audio";
import { useGameStore } from "@/store/gameStore";

/**
 * Keep one ambient loop playing for the current scene. Pass `null`
 * (or a scene without a file) for silence.
 */
export function useSceneAmbience(src: string | null) {
  const settings = useGameStore((state) => state.settings);

  useEffect(() => {
    setAmbience(src, settings);
  }, [src, settings]);

  useEffect(
    () => () => {
      stopAmbience(400);
    },
    [],
  );
}
