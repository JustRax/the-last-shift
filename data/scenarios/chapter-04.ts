import type { Scenario } from "@/types/game";

export const chapter04: Scenario[] = [
  {
    id: "chapter-04-restricted",
    chapter: 4,
    title: "The Nightmare",
    time: "04:33 AM",
    background: "restricted-floor",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You climb past the fourth landing. The stairs end at a door marked 4, and the door opens onto an elevator lobby.",
        conditions: [{ type: "choice", choiceId: "reddoor-climb" }],
      },
      {
        speaker: "NARRATION",
        text: "The elevator is waiting with its doors already open.",
        conditions: [{ type: "choice", choiceId: "reddoor-climb" }],
      },
      {
        speaker: "NARRATION",
        text: "You follow the Observer into the stairwell and up. They do not use the stairs. They are simply on the next landing each time you look up.",
        conditions: [{ type: "choice", choiceId: "observer-follow" }],
      },
      {
        speaker: "NARRATION",
        text: "Then a door, and an elevator lobby, and an elevator with its doors open.",
        conditions: [{ type: "choice", choiceId: "observer-follow" }],
      },
      {
        speaker: "NARRATION",
        text: "You run. The stairs fold under you the way stairs do in dreams and put you down in an elevator lobby.",
        conditions: [{ type: "choice", choiceId: "observer-run" }],
      },
      {
        speaker: "NARRATION",
        text: "The elevator is open. You do not remember pressing the button.",
        conditions: [{ type: "choice", choiceId: "observer-run" }],
      },
      {
        speaker: "NARRATION",
        text: "The fourth floor is not on the elevator panel, but the elevator opens onto it anyway.",
      },
      {
        speaker: "NARRATION",
        text: "Here the office furniture is stacked in corridors. Desks from other versions of this floor. One of them is yours, exactly.",
      },
      {
        speaker: "SYSTEM",
        text: "FLOOR 4 // RESTRICTED // OBSERVATION IN PROGRESS.",
        variant: "system",
      },
    ],
    interactions: [
      {
        id: "restricted-428-file",
        label: "The file cabinet",
        description: "A drawer labelled #428.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The folder is thin. Inside: memory fragments tagged #427 — your desk, your note in the drawer, your handwriting.",
              },
              {
                speaker: "NARRATION",
                text: "#428 is not a coworker. #428 is a piece of you that the building could not finish digesting.",
              },
            ],
          },
          { type: "clue", clueId: "428-fragment" },
          { type: "stat", stats: { knowledge: 10, sanity: -8 } },
          { type: "horror", level: 4 },
        ],
      },
      {
        id: "restricted-plate",
        label: "The door plate",
        description: "Bolted beside the stairwell.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "STAFF MUST NOT REMAIN AFTER 05:59. Below it, scratched into the metal with something sharp: SIX IS NOT THE END. SIX IS THE RESET.",
              },
            ],
          },
          { type: "stat", stats: { knowledge: 5, sanity: -4 } },
        ],
      },
    ],
    choices: [
      {
        id: "restricted-server",
        text: "Find the server room",
        effects: { stats: { knowledge: 3, danger: 5 } },
        nextScenario: "chapter-04-server",
      },
      {
        id: "restricted-428",
        text: "Find #428",
        effects: { stats: { trust: 5 } },
        nextScenario: "chapter-04-confrontation",
      },
    ],
  },
  {
    id: "chapter-04-server",
    chapter: 4,
    title: "The Core",
    time: "04:51 AM",
    background: "server-room",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You find the door by following the cold.",
        conditions: [{ type: "choice", choiceId: "restricted-server" }],
      },
      {
        speaker: "NARRATION",
        text: "It is the only door on this floor with a lock that is warm.",
        conditions: [{ type: "choice", choiceId: "restricted-server" }],
      },
      {
        speaker: "NARRATION",
        text: "The server room is kept at the temperature of a walk-in freezer. Your breath hangs in front of the racks.",
      },
      {
        speaker: "NARRATION",
        text: "One rack is not a rack. It is a chair, bolted upright, with a cable where a person's spine should be.",
      },
      {
        speaker: "TERMINAL",
        text: "RECALL CORE // 428 ARCHIVED SUBJECTS // ONE ACTIVE.",
        variant: "system",
      },
    ],
    interactions: [
      {
        id: "server-logs",
        label: "Read the server logs",
        description: "A wall of scrolling text.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "LOG", text: "SHIFT 428 START 23:47. SUBJECT MEMORY LOADED.", variant: "system" },
              { speaker: "LOG", text: "PRIOR SUBJECT VERSION ARCHIVED. LOOP TERMINATION PENDING.", variant: "system" },
              {
                speaker: "NARRATION",
                text: "Every archived version is listed by the exact minute it stopped being playable. All of them are close to six.",
              },
            ],
          },
          { type: "clue", clueId: "server-logs" },
          { type: "stat", stats: { knowledge: 10, sanity: -8 } },
        ],
      },
      {
        id: "server-key",
        label: "The override slot",
        description: "A keyhole under a warning label.",
        usedLabel: "Took key",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The key sits in a sealed glass tube. The label reads: FOR TOTAL PURGE. USE ONLY IF SUBJECT PERSISTS.",
              },
              {
                speaker: "NARRATION",
                text: "You break the seal. The alarm that follows is very quiet, and it does not stop.",
              },
            ],
          },
          { type: "clue", clueId: "recall-core-key" },
          { type: "flag", flags: { hasCoreKey: true } },
          { type: "stat", stats: { danger: 10, knowledge: 5 } },
        ],
      },
    ],
    choices: [
      {
        id: "server-take-key",
        text: "Take the core key and leave",
        conditions: [{ type: "flag", key: "hasCoreKey" }],
        effects: { stats: { danger: 8 } },
        nextScenario: "chapter-05-truth",
      },
      {
        id: "server-leave",
        text: "Leave the core running",
        effects: { stats: { sanity: 3 } },
        nextScenario: "chapter-05-truth",
      },
    ],
  },
  {
    id: "chapter-04-confrontation",
    chapter: 4,
    title: "#428",
    time: "05:04 AM",
    background: "restricted-floor",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You follow the sound of breathing between the stacked desks.",
        conditions: [{ type: "choice", choiceId: "restricted-428" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 is sitting on the floor between two stacked desks, holding their left hand like it hurts.",
      },
      {
        speaker: "#428",
        text: "They're going to wipe me when the shift ends. I'm not on the manifest. I'm a leftover.",
        variant: "428",
      },
      {
        speaker: "#428",
        text: "I remember your childhood. I remember the smell of your grandmother's kitchen. I don't know if that means I'm you, or if it means I'm just the parts that didn't fit.",
        variant: "428",
      },
    ],
    interactions: [
      {
        id: "428-scar",
        label: "#428's hand",
        description: "A burn scar on the palm.",
        usedLabel: "Compared",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The scar is on their left palm, an old crescent. You look at your own left palm.",
              },
              { speaker: "NARRATION", text: "It is the same scar. You do not remember getting it. You never have." },
            ],
          },
          { type: "clue", clueId: "428-scar" },
          { type: "stat", stats: { knowledge: 8, sanity: -8, trust: 5 } },
        ],
      },
    ],
    choices: [
      {
        id: "428-save",
        text: "Promise to get #428 out",
        effects: {
          stats: { trust: 20, knowledge: 5, danger: 5 },
          flags: { saved428: true },
        },
        nextScenario: "chapter-05-truth",
      },
      {
        id: "428-ask",
        text: "Ask #428 what they actually are",
        effects: { stats: { knowledge: 8, trust: 5 } },
        nextScenario: "chapter-04-428-truth",
      },
      {
        id: "428-leave",
        text: "Leave #428 behind",
        effects: {
          stats: { danger: 10, sanity: -10, trust: -10 },
          flags: { saved428: false },
        },
        nextScenario: "chapter-05-truth",
      },
    ],
  },
  {
    id: "chapter-04-428-truth",
    chapter: 4,
    title: "What #428 Is",
    time: "05:09 AM",
    background: "restricted-floor",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You ask what they actually are. #428 takes a long time to decide to answer.",
        conditions: [{ type: "choice", choiceId: "428-ask" }],
      },
      {
        speaker: "#428",
        text: "I'm the version that almost worked. They built me from the parts of you that kept trying to leave.",
        variant: "428",
      },
      {
        speaker: "#428",
        text: "Every time you walked toward the exit, that part got cut out and put here. So technically, the wanting to leave is me.",
        variant: "428",
      },
      {
        speaker: "NARRATION",
        text: "They laugh, and it is your laugh, and you hate how much it sounds like relief.",
      },
    ],
    choices: [
      {
        id: "428-truth-save",
        text: "Tell #428: \"Then we both leave.\"",
        effects: {
          stats: { trust: 20, knowledge: 8, danger: 8 },
          flags: { saved428: true },
        },
        nextScenario: "chapter-05-truth",
      },
      {
        id: "428-truth-silence",
        text: "Say nothing",
        effects: { stats: { sanity: -8, trust: -5 }, flags: { saved428: false } },
        nextScenario: "chapter-05-truth",
      },
    ],
  },
];
