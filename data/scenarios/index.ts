import type { Scenario } from "@/types/game";

import { chapter00 } from "./chapter-00";
import { chapter01 } from "./chapter-01";
import { chapter02 } from "./chapter-02";
import { chapter03 } from "./chapter-03";
import { chapter04 } from "./chapter-04";
import { chapter05 } from "./chapter-05";

export const START_SCENARIO_ID = "chapter-00-wake-up";

export const scenarios: Scenario[] = [
  ...chapter00,
  ...chapter01,
  ...chapter02,
  ...chapter03,
  ...chapter04,
  ...chapter05,
];

export const chapterTitles: string[] = [
  "The Wake Up",
  "The Shift Begins",
  "Something Is Wrong",
  "Distortion",
  "The Nightmare",
  "The Truth",
];
