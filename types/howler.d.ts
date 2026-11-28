/**
 * Minimal ambient declarations for howler (the package ships no types).
 * Only the surface used by `lib/audio.ts` is described.
 */
declare module "howler" {
  export interface HowlOptions {
    src: string[];
    volume?: number;
    loop?: boolean;
    preload?: boolean | "metadata";
    html5?: boolean;
    onload?: () => void;
    onloaderror?: (soundId: number, error: unknown) => void;
    onplayerror?: (soundId: number, error: unknown) => void;
    onend?: () => void;
    onfade?: () => void;
  }

  export class Howl {
    constructor(options: HowlOptions);
    play(): number;
    pause(): void;
    stop(): void;
    volume(): number;
    volume(volume: number): this;
    fade(from: number, to: number, duration: number): this;
    playing(): boolean;
    state(): "unloaded" | "loading" | "loaded";
    unload(): void;
  }

  export const Howler: {
    volume(volume?: number): number;
    mute(muted?: boolean): boolean;
  };
}
