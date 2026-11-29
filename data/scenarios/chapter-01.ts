import type { Scenario } from "@/types/game";

export const chapter01: Scenario[] = [
  {
    id: "chapter-01-phone",
    chapter: 1,
    title: "The Shift Begins",
    time: "12:04 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The screen went dark the moment you asked. You sit with the question in a room that has stopped pretending to be empty.",
        conditions: [{ type: "choice", choiceId: "terminal-ask-who" }],
      },
      {
        speaker: "NARRATION",
        text: "You say nothing to the terminal, and it waits with you. The clock gives you midnight without ceremony.",
        conditions: [{ type: "choice", choiceId: "terminal-wait" }],
      },
      {
        speaker: "NARRATION",
        text: "Midnight passes without a sound.",
        conditions: [
          { type: "not", conditions: [{ type: "choice", choiceId: "terminal-ask-who" }] },
          { type: "not", conditions: [{ type: "choice", choiceId: "terminal-wait" }] },
        ],
      },
      {
        speaker: "NARRATION",
        text: "Then the desk phone rings.",
      },
      {
        speaker: "NARRATION",
        text: "Once. Twice. The note in your drawer says not to answer on the third ring.",
      },
      {
        speaker: "NARRATION",
        text: "The caller ID displays a single dash.",
      },
    ],
    interactions: [
      {
        id: "phone-caller-id",
        label: "The caller ID",
        description: "No number, no name.",
        usedLabel: "Checked",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "NARRATION", text: "The display shows one character: #." },
              {
                speaker: "NARRATION",
                text: "The plastic handset is already warm, as if someone has been holding it.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -3, knowledge: 2 } },
        ],
      },
    ],
    choices: [
      {
        id: "phone-answer",
        text: "Answer the phone",
        effects: {
          stats: { knowledge: 5, danger: 5 },
          flags: { answeredPhone: true },
        },
        nextScenario: "chapter-01-call",
      },
      {
        id: "phone-ignore",
        text: "Let it ring out",
        effects: {
          stats: { sanity: -5 },
          flags: { phoneIgnored: true },
        },
        nextScenario: "chapter-01-records",
      },
    ],
  },
  {
    id: "chapter-01-call",
    chapter: 1,
    title: "The Caller",
    time: "12:06 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "CALLER",
        text: "Good. You picked up. That means you can still choose.",
        variant: "caller",
      },
      {
        speaker: "CALLER",
        text: "Listen carefully. If anyone asks whether you remember working here, say no. Not maybe. Not I think so. No.",
        variant: "caller",
      },
      {
        speaker: "NARRATION",
        text: "The voice is calm in a way that makes your jaw ache. Somewhere behind it there is a fan spinning, and a sound like a door closing.",
      },
      {
        speaker: "CALLER",
        text: "And #427 — do not trust the one who tells you to stay until six.",
        variant: "caller",
      },
    ],
    interactions: [
      {
        id: "call-record",
        label: "The recording light",
        description: "The phone is recording something.",
        usedLabel: "Played back",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "You press the playback key. Your own voice answers the recorder, flat and tired, from a time you cannot place.",
              },
              {
                speaker: "RECORDING",
                text: "You are not the first. You will not be the last. The Observer is what is left of the ones before us.",
                variant: "corrupt",
              },
            ],
          },
          { type: "stat", stats: { sanity: -8, knowledge: 5 } },
          { type: "clue", clueId: "caller-warning" },
        ],
      },
    ],
    choices: [
      {
        id: "call-trust",
        text: "Trust the Caller",
        effects: {
          stats: { trust: 10, knowledge: 3 },
          flags: { trustedCaller: true },
          addClues: ["caller-warning"],
        },
        nextScenario: "chapter-01-records",
      },
      {
        id: "call-question",
        text: "Ask how they know your number",
        effects: {
          stats: { knowledge: 6, danger: 5 },
          flags: { trustedCaller: false },
          addClues: ["caller-warning"],
        },
        nextScenario: "chapter-01-records",
      },
      {
        id: "call-hang-up",
        text: "Hang up without answering",
        effects: { stats: { sanity: -4, danger: 3 }, addClues: ["caller-warning"] },
        nextScenario: "chapter-01-records",
      },
    ],
  },
  {
    id: "chapter-01-records",
    chapter: 1,
    title: "Previous Shifts",
    time: "12:31 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The phone rings itself out. On the third ring it stops in the middle of a ring, as if a hand closed over the receiver.",
        conditions: [{ type: "choice", choiceId: "phone-ignore" }],
      },
      {
        speaker: "NARRATION",
        text: "The note said not to answer on the third ring. You didn't. Nothing thanks you for it.",
        conditions: [{ type: "choice", choiceId: "phone-ignore" }],
      },
      {
        speaker: "NARRATION",
        text: "You put the receiver down while the Caller is still mid-sentence. The phone rings once more, short and offended, then gives up.",
        conditions: [{ type: "choice", choiceId: "call-hang-up" }],
      },
      {
        speaker: "NARRATION",
        text: "You are alone with the sound of your own breathing and a receiver that is far too warm.",
        conditions: [{ type: "choice", choiceId: "call-hang-up" }],
      },
      {
        speaker: "NARRATION",
        text: "\"How do you know my number.\" You ask it twice. The second time the line is already dead.",
        conditions: [{ type: "choice", choiceId: "call-question" }],
      },
      {
        speaker: "NARRATION",
        text: "You are left holding a hot receiver and a question with no shape to it.",
        conditions: [{ type: "choice", choiceId: "call-question" }],
      },
      {
        speaker: "NARRATION",
        text: "You do what the Caller told you. You say no, to nothing in particular, and mean it.",
        conditions: [{ type: "choice", choiceId: "call-trust" }],
      },
      {
        speaker: "NARRATION",
        text: "The voice stays on the line, breathing, waiting for you to hang up first. You do.",
        conditions: [{ type: "choice", choiceId: "call-trust" }],
      },
      {
        speaker: "NARRATION",
        text: "The terminal wakes on its own and begins to print. The printer under the desk has no paper in it.",
      },
      { speaker: "TERMINAL", text: "PREVIOUS SHIFT RECORDS", variant: "system" },
      {
        speaker: "NARRATION",
        text: "Line after line, all the same employee number, all ending in the same word.",
      },
    ],
    interactions: [
      {
        id: "records-read",
        label: "Read the shift records",
        description: "Three entries are visible.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "TERMINAL", text: "#427 — 03:12 AM — TERMINATED", variant: "system" },
              { speaker: "TERMINAL", text: "#427 — 04:48 AM — TERMINATED", variant: "system" },
              { speaker: "TERMINAL", text: "#427 — 05:59 AM — TERMINATED", variant: "system" },
              {
                speaker: "NARRATION",
                text: "Three nights. Three versions of you that did not make it to six. The dates are blank.",
              },
            ],
          },
          { type: "clue", clueId: "previous-shifts" },
          { type: "flag", flags: { foundPreviousLog: true } },
          { type: "stat", stats: { knowledge: 10, sanity: -8 } },
          { type: "horror", level: 1 },
        ],
      },
      {
        id: "records-printer",
        label: "The printer",
        description: "It is running with no paper.",
        usedLabel: "Checked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The tray is empty. The pages keep coming. When you touch one, the ink is still wet and it is warm.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -5 } },
          { type: "horror", level: 1 },
        ],
      },
    ],
    choices: [
      {
        id: "records-keep",
        text: "Keep the printout",
        conditions: [{ type: "clue", clueId: "previous-shifts" }],
        effects: {
          stats: { knowledge: 4 },
          flags: { keptRecords: true },
        },
        nextScenario: "chapter-01-photograph",
      },
      {
        id: "records-stop",
        text: "Close the terminal and look away",
        effects: { stats: { sanity: 3 } },
        nextScenario: "chapter-01-photograph",
      },
    ],
  },
  {
    id: "chapter-01-photograph",
    chapter: 1,
    title: "The Photograph",
    time: "01:02 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You fold the printout once and put it in your pocket. It is warm, and it stays warm.",
        conditions: [{ type: "choice", choiceId: "records-keep" }],
      },
      {
        speaker: "NARRATION",
        text: "You look up from the desk for something else to look at.",
        conditions: [{ type: "choice", choiceId: "records-keep" }],
      },
      {
        speaker: "NARRATION",
        text: "You close the terminal. The printer runs on for two more pages, then stops by itself, satisfied.",
        conditions: [{ type: "choice", choiceId: "records-stop" }],
      },
      {
        speaker: "NARRATION",
        text: "You look anywhere that is not the screen.",
        conditions: [{ type: "choice", choiceId: "records-stop" }],
      },
      {
        speaker: "NARRATION",
        text: "There is a framed photograph on the shelf you are certain was not there a minute ago.",
      },
      {
        speaker: "NARRATION",
        text: "Staff, in front of this office. You are in the back row. You have never seen these people.",
      },
    ],
    interactions: [
      {
        id: "photo-look",
        label: "Study the photograph",
        description: "Something about the date.",
        usedLabel: "Studied",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The date under the image is tomorrow. Everyone in it is smiling.",
              },
              {
                speaker: "NARRATION",
                text: "Then you notice the reflection in the office window behind the group. There is one more person in it than in the photograph.",
              },
            ],
          },
          { type: "clue", clueId: "photograph-tomorrow" },
          { type: "flag", flags: { sawPhotograph: true } },
          { type: "stat", stats: { sanity: -8, knowledge: 4 } },
          { type: "horror", level: 1 },
        ],
      },
      {
        id: "photo-back",
        label: "Turn the frame over",
        description: "There is writing on the back.",
        conditions: [{ type: "clue", clueId: "photograph-tomorrow" }],
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "NARRATION", text: "Six words, pressed hard enough to dent the paper." },
              {
                speaker: "HANDWRITING",
                text: "\"It keeps the ones who leave.\"",
                variant: "corrupt",
              },
              {
                speaker: "NARRATION",
                text: "You compare it to the note in your drawer. Identical. You wrote this. You have not written this yet.",
              },
            ],
          },
          { type: "clue", clueId: "handwriting-match" },
          { type: "stat", stats: { knowledge: 8, sanity: -5 } },
        ],
      },
    ],
    choices: [
      {
        id: "photo-put-down",
        text: "Put the photograph face down",
        effects: { stats: { sanity: 2 } },
        nextScenario: "chapter-01-first-horror",
      },
      {
        id: "photo-ask-who",
        text: "Count the people in the window reflection again",
        conditions: [{ type: "clue", clueId: "photograph-tomorrow" }],
        effects: { stats: { knowledge: 5, sanity: -6 }, horrorLevel: 2 },
        nextScenario: "chapter-01-first-horror",
      },
    ],
  },
  {
    id: "chapter-01-first-horror",
    chapter: 1,
    title: "First Horror",
    time: "01:19 AM",
    background: "main-office",
    horrorLevel: 2,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You set the frame face down and keep your hand on it a second longer than you meant to.",
        conditions: [{ type: "choice", choiceId: "photo-put-down" }],
      },
      {
        speaker: "NARRATION",
        text: "Eight people in the reflection. Seven in the photograph. You count again. Eight.",
        conditions: [{ type: "choice", choiceId: "photo-ask-who" }],
      },
      {
        speaker: "NARRATION",
        text: "The extra one is not standing with the group. They are standing where you are standing.",
        conditions: [{ type: "choice", choiceId: "photo-ask-who" }],
      },
      {
        speaker: "NARRATION",
        text: "You turn back to the desk. The photograph is face up again.",
      },
      {
        speaker: "NARRATION",
        text: "One person is missing from the group. In the reflection, that person is standing directly behind your chair.",
      },
      {
        speaker: "SYSTEM",
        text: "WARNING: SUBJECT ORIENTATION UNSTABLE.",
        variant: "system",
      },
    ],
    interactions: [
      {
        id: "horror-photo-again",
        label: "Look at the photograph",
        description: "Against every instinct.",
        conditions: [{ type: "clue", clueId: "photograph-tomorrow" }],
        usedLabel: "Looked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The missing employee is now standing behind you in the photograph. The angle is exactly the one you would see if someone were leaning over your shoulder.",
              },
              { speaker: "NARRATION", text: "There is breath on the back of your neck." },
            ],
          },
          { type: "stat", stats: { sanity: -8, danger: 5 } },
          { type: "horror", level: 3 },
          { type: "jumpscare", jumpscareId: "jumpscare-reflection" },
        ],
      },
    ],
    choices: [
      {
        id: "horror-turn",
        text: "Turn around",
        effects: {
          stats: { sanity: -10, danger: 10, knowledge: 3 },
          flags: { lookedBehind: true },
          horrorLevel: 2,
        },
        nextScenario: "chapter-01-checkpoint",
      },
      {
        id: "horror-dont-turn",
        text: "Do not turn around",
        effects: { stats: { sanity: -5, knowledge: 3 } },
        nextScenario: "chapter-01-checkpoint",
      },
    ],
  },
  {
    id: "chapter-01-checkpoint",
    chapter: 1,
    title: "Checkpoint",
    time: "01:47 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You turn around fast enough to catch something leaving.",
        conditions: [{ type: "choice", choiceId: "horror-turn" }],
      },
      {
        speaker: "NARRATION",
        text: "You do not turn around. You count your breaths until the feeling of being watched gets bored and goes.",
        conditions: [{ type: "choice", choiceId: "horror-dont-turn" }],
      },
      {
        speaker: "NARRATION",
        text: "Eventually you have to know.",
        conditions: [{ type: "choice", choiceId: "horror-dont-turn" }],
      },
      {
        speaker: "NARRATION",
        text: "Nothing is behind you. The photograph is a photograph again. Your hands will not stop shaking.",
      },
      { speaker: "TERMINAL", text: "SHIFT CHECKPOINT REACHED.", variant: "system" },
      {
        speaker: "#428",
        text: "Are you still there?",
        variant: "428",
      },
      {
        speaker: "NARRATION",
        text: "The message appears in a chat window that did not exist a moment ago. There is no sender name. Just a number.",
      },
    ],
    choices: [
      {
        id: "checkpoint-reply",
        text: "Reply: \"Who is this?\"",
        effects: { stats: { knowledge: 4, trust: 5 } },
        nextScenario: "chapter-02-428",
      },
      {
        id: "checkpoint-wait",
        text: "Say nothing. Wait for them to continue.",
        effects: { stats: { danger: 5, sanity: -3 } },
        nextScenario: "chapter-02-428",
      },
    ],
  },
];
