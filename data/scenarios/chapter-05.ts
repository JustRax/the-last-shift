import type { Scenario } from "@/types/game";

export const chapter05: Scenario[] = [
  {
    id: "chapter-05-truth",
    chapter: 5,
    title: "The Truth",
    time: "05:38 AM",
    background: "main-office",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You take the key. The server room door closes behind you, and the next door is your office.",
        conditions: [{ type: "choice", choiceId: "server-take-key" }],
      },
      {
        speaker: "NARRATION",
        text: "You leave the core running and walk out. The corridor takes one turn and puts you back at your own desk.",
        conditions: [{ type: "choice", choiceId: "server-leave" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 follows you the whole way back, close enough that you can hear them breathing.",
        conditions: [
          {
            type: "any",
            conditions: [
              { type: "choice", choiceId: "428-save" },
              { type: "choice", choiceId: "428-truth-save" },
            ],
          },
        ],
      },
      {
        speaker: "NARRATION",
        text: "You leave #428 sitting between the desks. They do not call after you. The corridor is very quiet without them.",
        conditions: [{ type: "choice", choiceId: "428-leave" }],
      },
      {
        speaker: "NARRATION",
        text: "You say nothing. #428 nods like they expected that, and stays where they are.",
        conditions: [{ type: "choice", choiceId: "428-truth-silence" }],
      },
      {
        speaker: "NARRATION",
        text: "You are back at your desk. You do not remember walking back. The terminal is waiting with the patience of a machine that has done this before.",
      },
      {
        speaker: "TERMINAL",
        text: "SHIFT COMPLETION IN 00:22:00. PLEASE REMAIN SEATED.",
        variant: "system",
      },
      {
        speaker: "#428",
        text: "I'm still here. If you're leaving, I want to be holding the door.",
        variant: "428",
        conditions: [
          {
            type: "any",
            conditions: [
              { type: "choice", choiceId: "428-save" },
              { type: "choice", choiceId: "428-truth-save" },
            ],
          },
        ],
      },
      {
        speaker: "NARRATION",
        text: "You do not turn around. You are afraid of how much you want to.",
        conditions: [
          {
            type: "any",
            conditions: [
              { type: "choice", choiceId: "428-save" },
              { type: "choice", choiceId: "428-truth-save" },
            ],
          },
        ],
      },
      {
        speaker: "NARRATION",
        text: "The office is almost normal. Almost. The photograph on the shelf is face down, and it is breathing.",
      },
    ],
    interactions: [
      {
        id: "final-terminal",
        label: "Open the final report",
        description: "The file the system does not want read.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "TERMINAL",
                text: "SUBJECT 427 // RECONSTRUCTION 428 // STATUS: NEAR-COMPLETE.",
                variant: "system",
              },
              {
                speaker: "TERMINAL",
                text: "IF SUBJECT REACHES 06:00 WITH NO ANOMALOUS MEMORY, CONSTRUCTION IS DECLARED SUCCESSFUL AND THE SUBJECT IS DEPLOYED.",
                variant: "system",
              },
              {
                speaker: "NARRATION",
                text: "Deployed. You think of the building across the lot, its one lit window going dark.",
              },
              {
                speaker: "NARRATION",
                text: "You think of the four hundred and twenty-seven employees who did not reach six.",
              },
            ],
          },
          { type: "stat", stats: { knowledge: 12, sanity: -10 } },
          { type: "horror", level: 4 },
        ],
      },
      {
        id: "final-window",
        label: "The window",
        description: "Dawn should be close.",
        usedLabel: "Looked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The sky is the exact colour it was at 11:47 PM. The city below is unchanged. The clock on the wall says 5:38 AM and means it.",
              },
              {
                speaker: "NARRATION",
                text: "In the window, your reflection raises a hand. You have not moved your hand.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -12 } },
          { type: "horror", level: 4 },
          { type: "jumpscare", jumpscareId: "jumpscare-reflection" },
        ],
      },
    ],
    choices: [
      {
        id: "truth-decide",
        text: "Decide what to do before six",
        effects: { horrorLevel: 4 },
        nextScenario: "chapter-05-decision",
      },
    ],
  },
  {
    id: "chapter-05-decision",
    chapter: 5,
    title: "The Last Decision",
    time: "05:54 AM",
    background: "main-office",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "Six minutes. The terminal clock is the only clock in the building now.",
      },
      { speaker: "TERMINAL", text: "06:00 AM APPROACHING. REMAIN SEATED.", variant: "system" },
      {
        speaker: "NARRATION",
        text: "Every door you have passed tonight is open at once. You can hear the stairwell, the archive, the server room, and something breathing in all of them.",
      },
    ],
    choices: [
      {
        id: "decision-exit",
        text: "Walk out through the main doors",
        conditions: [
          { type: "stat", stat: "knowledge", operator: ">=", value: 30 },
          { type: "stat", stat: "danger", operator: "<=", value: 70 },
        ],
        effects: { stats: { sanity: -5 } },
        endingId: "ending-exit",
      },
      {
        id: "decision-stay",
        text: "Stay at your desk until 6:00 AM",
        endingId: "ending-loop",
      },
      {
        id: "decision-truth",
        text: "Broadcast the RECALL files to every monitor",
        conditions: [
          { type: "flag", key: "discoveredRecall" },
          { type: "clue", clueId: "previous-427-log" },
        ],
        endingId: "ending-truth",
      },
      {
        id: "decision-observer",
        text: "Accept the Observer's offer",
        conditions: [{ type: "flag", key: "followedObserver" }],
        endingId: "ending-observer",
      },
      {
        id: "decision-reset",
        text: "Destroy the RECALL core",
        conditions: [
          { type: "flag", key: "hasCoreKey" },
          { type: "clue", clueId: "recall-project" },
        ],
        endingId: "ending-reset",
      },
      {
        id: "decision-caller",
        text: "Take the Caller's escape route",
        conditions: [
          { type: "flag", key: "trustedCaller" },
          { type: "not", conditions: [{ type: "flag", key: "discoveredRecall" }] },
        ],
        endingId: "ending-false-escape",
      },
      {
        id: "decision-428",
        text: "Leave with #428",
        hideWhenLocked: true,
        conditions: [
          { type: "flag", key: "saved428" },
          { type: "clue", clueId: "428-scar" },
        ],
        endingId: "ending-428",
      },
    ],
  },
];
