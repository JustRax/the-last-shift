import type { Scenario } from "@/types/game";

export const chapter00: Scenario[] = [
  {
    id: "chapter-00-wake-up",
    chapter: 0,
    title: "The Wake Up",
    time: "11:47 PM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The fluorescent lights are still on. The floor is empty. Every monitor is dark except yours.",
      },
      {
        speaker: "NARRATION",
        text: "You are sitting at a desk that already feels like yours. You do not remember walking in.",
      },
      {
        speaker: "SYSTEM",
        text: "EMPLOYEE #427 DETECTED. SHIFT CONTINUITY: ACTIVE.",
        variant: "system",
      },
    ],
    interactions: [
      {
        id: "wake-computer",
        label: "The terminal",
        description: "A monitor with a blinking cursor.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "TERMINAL", text: "WELCOME BACK, EMPLOYEE #427.", variant: "system" },
              {
                speaker: "NARRATION",
                text: "Back. The word sits in your chest. You have no memory of being here before.",
              },
            ],
          },
          { type: "clue", clueId: "terminal-welcome" },
          { type: "flag", flags: { readTerminal: true } },
          { type: "stat", stats: { knowledge: 5, sanity: -2 } },
        ],
      },
      {
        id: "wake-badge",
        label: "Your name badge",
        description: "Face down on the desk.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "EMPLOYEE: #427. STATUS: ACTIVE. LAST SHIFT: TODAY. The plastic is warm.",
              },
            ],
          },
          { type: "clue", clueId: "id-card" },
          { type: "stat", stats: { knowledge: 3 } },
        ],
      },
      {
        id: "wake-drawer",
        label: "Desk drawer",
        description: "It is not quite closed.",
        usedLabel: "Searched",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Inside: pens, a dead phone charger, and a folded note in familiar handwriting.",
              },
              {
                speaker: "NOTE",
                text: "\"If the phone rings twice, do not answer on the third ring.\"",
                variant: "corrupt",
              },
              {
                speaker: "NARRATION",
                text: "It is your handwriting. You are certain, and you have no idea how you are certain.",
              },
            ],
          },
          { type: "clue", clueId: "handwritten-note" },
          { type: "flag", flags: { foundNote: true } },
          { type: "stat", stats: { sanity: -5, knowledge: 3 } },
        ],
      },
      {
        id: "wake-window",
        label: "The window",
        description: "City lights, four floors down.",
        usedLabel: "Looked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The street below is empty. Every window in the building across the lot is dark, except one.",
              },
              {
                speaker: "NARRATION",
                text: "After a moment, that one goes dark too.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -3 } },
        ],
      },
    ],
    choices: [
      {
        id: "wake-read-terminal",
        text: "Open the terminal and read the message",
        effects: { stats: { knowledge: 3 } },
        nextScenario: "chapter-00-terminal",
      },
      {
        id: "wake-look-for-exit",
        text: "Stand up and look for a way out",
        effects: { stats: { danger: 5 } },
        nextScenario: "chapter-00-exit-door",
      },
    ],
  },
  {
    id: "chapter-00-exit-door",
    chapter: 0,
    title: "The Door",
    time: "11:51 PM",
    background: "corridor",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The corridor outside your office is lit in a thin, even grey. The main doors at the far end have no handle on this side.",
      },
      {
        speaker: "NARRATION",
        text: "A keypad glows beside them. The display reads: LOCKED PENDING SHIFT COMPLETION.",
      },
    ],
    interactions: [
      {
        id: "exit-keypad",
        label: "The keypad",
        description: "Four digits, no instructions.",
        usedLabel: "Tested",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "KEYPAD", text: "ACCESS DENIED. EMPLOYEE #427: SHIFT IN PROGRESS.", variant: "system" },
              {
                speaker: "NARRATION",
                text: "You try 1147. You do not know why you try it. It does not work.",
              },
            ],
          },
          { type: "stat", stats: { danger: 5 } },
        ],
      },
      {
        id: "exit-corridor-clock",
        label: "The corridor clock",
        description: "A wall clock, second hand moving.",
        usedLabel: "Checked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "11:51 PM. The second hand moves backwards, one tick at a time, then forwards again.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -4 } },
        ],
      },
    ],
    choices: [
      {
        id: "exit-return-to-desk",
        text: "Return to your desk",
        effects: { stats: { knowledge: 2 } },
        nextScenario: "chapter-00-terminal",
      },
    ],
  },
  {
    id: "chapter-00-terminal",
    chapter: 0,
    title: "Welcome Back",
    time: "11:58 PM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You come back to the desk with the message still in your head. WELCOME BACK. As if you had ever been gone.",
        conditions: [{ type: "choice", choiceId: "wake-read-terminal" }],
      },
      {
        speaker: "NARRATION",
        text: "Nothing in the room has moved. That is somehow worse than if something had.",
        conditions: [{ type: "choice", choiceId: "wake-read-terminal" }],
      },
      {
        speaker: "NARRATION",
        text: "The corridor gave you a locked door, a clock running backwards, and no way out. You come back because there is nowhere else to go.",
        conditions: [{ type: "choice", choiceId: "exit-return-to-desk" }],
      },
      {
        speaker: "NARRATION",
        text: "The terminal is the only bright thing in the room. You sit down in front of it because standing feels wrong.",
      },
      {
        speaker: "TERMINAL",
        text: "WELCOME BACK, EMPLOYEE #427.\nSHIFT BEGINS AT 00:00.\nREMAIN ON SITE UNTIL 06:00.",
        variant: "system",
      },
      {
        speaker: "NARRATION",
        text: "A cursor blinks under the message. There is no menu. There is only the space where your answer should go.",
      },
    ],
    interactions: [
      {
        id: "terminal-who",
        label: "Type: WHO IS THIS?",
        description: "Ask the system who it thinks you are.",
        usedLabel: "Asked",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "TERMINAL", text: "THIS TERMINAL IS EMPLOYEE #427.", variant: "system" },
              {
                speaker: "NARRATION",
                text: "You look at the reflection in the dark monitor beside it. It is a fraction of a second late.",
              },
              { speaker: "NARRATION", text: "You decide not to test that again." },
            ],
          },
          { type: "stat", stats: { sanity: -6, knowledge: 4 } },
          { type: "horror", level: 1 },
        ],
      },
    ],
    choices: [
      {
        id: "terminal-ask-who",
        text: "Ask who is really there",
        effects: { stats: { knowledge: 4, sanity: -3 }, flags: { questionedTerminal: true } },
        nextScenario: "chapter-01-phone",
      },
      {
        id: "terminal-wait",
        text: "Say nothing and wait for midnight",
        effects: { stats: { sanity: 2 } },
        nextScenario: "chapter-01-phone",
      },
    ],
  },
];
