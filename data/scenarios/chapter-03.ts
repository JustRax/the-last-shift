import type { Scenario } from "@/types/game";

export const chapter03: Scenario[] = [
  {
    id: "chapter-03-archive",
    chapter: 3,
    title: "Distortion",
    time: "03:24 AM",
    background: "archive",
    horrorLevel: 2,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You leave the red door locked and keep walking. The corridor narrows, then opens into the archive without a door in between.",
        conditions: [{ type: "choice", choiceId: "corridor-archive" }],
      },
      {
        speaker: "NARRATION",
        text: "You step back through the red door and pull it shut behind you, which should not be possible, because there is no handle on this side.",
        conditions: [{ type: "choice", choiceId: "reddoor-back" }],
      },
      {
        speaker: "NARRATION",
        text: "The corridor outside is not a corridor anymore.",
        conditions: [{ type: "choice", choiceId: "reddoor-back" }],
      },
      {
        speaker: "NARRATION",
        text: "The archive room is cold, dry, and far too large for the floor it sits on. Shelves recede past where the wall should be.",
      },
      {
        speaker: "NARRATION",
        text: "Every box is labelled with the same employee number. Yours.",
      },
    ],
    interactions: [
      {
        id: "archive-files",
        label: "The RECALL folders",
        description: "A row of identical black binders.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "RECALL MEMO",
                text: "RECALL reconstructs a person from recorded behavior and memory. Early trials produced version drift: reconstructions who remember previous versions.",
                variant: "corrupt",
              },
              {
                speaker: "NARRATION",
                text: "There are handwritten corrections in the margin. Every one of them is in your handwriting.",
              },
            ],
          },
          { type: "clue", clueId: "recall-memo" },
          { type: "flag", flags: { foundPreviousLog: true } },
          { type: "stat", stats: { knowledge: 10, sanity: -6 } },
          { type: "horror", level: 3 },
        ],
      },
      {
        id: "archive-log",
        label: "The previous log",
        description: "A notebook wedged behind a shelf.",
        conditions: [{ type: "clue", clueId: "previous-shifts" }],
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The notebook is a day planner from a year that has not happened. Half of it is full.",
              },
              {
                speaker: "PREVIOUS #427",
                text: "I am writing this so the next one knows. You are not the first. You will not be the last.",
                variant: "corrupt",
              },
              {
                speaker: "PREVIOUS #427",
                text: "If the phone rings three times, let it ring. If the red door opens, do not go up. If they offer to let you stay, they are not offering you a choice.",
                variant: "corrupt",
              },
              {
                speaker: "NARRATION",
                text: "The handwriting deteriorates toward the end. The last page is just the same sentence, written smaller and smaller until it becomes a line.",
              },
            ],
          },
          { type: "clue", clueId: "previous-427-log" },
          { type: "stat", stats: { knowledge: 12, sanity: -10 } },
          { type: "horror", level: 3 },
        ],
      },
      {
        id: "archive-photos",
        label: "The photo wall",
        description: "Security stills, pinned in a grid.",
        usedLabel: "Studied",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Six nights. Six frames. The same silhouette at the edge of each one, always facing the camera.",
              },
              {
                speaker: "NARRATION",
                text: "In the last frame, the silhouette is standing where you are standing now.",
              },
            ],
          },
          { type: "clue", clueId: "observer-photo" },
          { type: "stat", stats: { sanity: -8, knowledge: 5 } },
          { type: "horror", level: 3 },
        ],
      },
    ],
    choices: [
      {
        id: "archive-search-recall",
        text: "Search for the RECALL core files",
        conditions: [{ type: "clue", clueId: "recall-memo" }],
        effects: { stats: { knowledge: 4 } },
        nextScenario: "chapter-03-recall",
      },
      {
        id: "archive-take-log",
        text: "Take the previous log and leave",
        conditions: [{ type: "clue", clueId: "previous-427-log" }],
        effects: { stats: { knowledge: 4, sanity: -3 }, flags: { keptPreviousLog: true } },
        nextScenario: "chapter-03-observer",
      },
      {
        id: "archive-leave",
        text: "Get out of the archive",
        effects: { stats: { danger: 4 } },
        nextScenario: "chapter-03-observer",
      },
    ],
  },
  {
    id: "chapter-03-red-door",
    chapter: 3,
    title: "Behind The Red Door",
    time: "03:31 AM",
    background: "red-door",
    horrorLevel: 3,
    onEnter: { flags: { openedRedDoor: true }, horrorLevel: 3 },
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The key turns easily. The door opens onto a maintenance stairwell that smells of hot dust and old rain.",
      },
      {
        speaker: "NARRATION",
        text: "The stairs go up farther than the building is tall. Every landing has the same painted number, and the number is 4.",
      },
      {
        speaker: "SYSTEM",
        text: "UNAUTHORIZED ACCESS: EMPLOYEE #427. LOGGING.",
        variant: "system",
      },
    ],
    interactions: [
      {
        id: "reddoor-hum",
        label: "Listen at the wall",
        description: "The whole stairwell is humming.",
        usedLabel: "Listened",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Under the hum there are voices — dozens, overlapping, all saying the same handful of words in your cadence.",
              },
              { speaker: "VOICES", text: "welcome back. welcome back. welcome back.", variant: "corrupt" },
            ],
          },
          { type: "stat", stats: { sanity: -12, knowledge: 4 } },
          { type: "horror", level: 4 },
        ],
      },
    ],
    choices: [
      {
        id: "reddoor-climb",
        text: "Climb to the next landing",
        effects: { stats: { danger: 10, knowledge: 5 } },
        nextScenario: "chapter-04-restricted",
      },
      {
        id: "reddoor-back",
        text: "Step back into the corridor",
        effects: { stats: { danger: -5 } },
        nextScenario: "chapter-03-archive",
      },
    ],
  },
  {
    id: "chapter-03-recall",
    chapter: 3,
    title: "RECALL",
    time: "03:52 AM",
    background: "archive",
    horrorLevel: 3,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You pull the RECALL folders off the shelf. The shelf swings in where the wall should be.",
        conditions: [{ type: "choice", choiceId: "archive-search-recall" }],
      },
      {
        speaker: "NARRATION",
        text: "Behind it, the archive keeps going.",
        conditions: [{ type: "choice", choiceId: "archive-search-recall" }],
      },
      {
        speaker: "NARRATION",
        text: "The archive terminal is not a terminal. It is an observation station, and it has been watching this room for a long time.",
      },
      {
        speaker: "TERMINAL",
        text: "PROJECT RECALL // SUBJECT 427 // ACTIVE CONSTRUCTION",
        variant: "system",
      },
      {
        speaker: "NARRATION",
        text: "A progress bar sits at the bottom of the screen. It has been stuck at 99% for what the log calls 428 attempts.",
      },
    ],
    interactions: [
      {
        id: "recall-terminal",
        label: "Open the core record",
        description: "It requires no password.",
        usedLabel: "Opened",
        result: [
          {
            type: "dialogue",
            lines: [
              { speaker: "TERMINAL", text: "RECALL is active. Subject count: 428.", variant: "system" },
              { speaker: "TERMINAL", text: "Successful reconstructions: 0.", variant: "system" },
              {
                speaker: "NARRATION",
                text: "The current subject is a composite. Every line of recorded behavior in this building has been poured into one employee and asked to survive a night shift.",
              },
              {
                speaker: "NARRATION",
                text: "You are not employee #427. You are the four-hundred-and-twenty-eighth attempt at employee #427.",
              },
            ],
          },
          { type: "clue", clueId: "recall-project" },
          { type: "flag", flags: { discoveredRecall: true } },
          { type: "stat", stats: { knowledge: 15, sanity: -15 } },
          { type: "horror", level: 4 },
        ],
      },
      {
        id: "recall-drive",
        label: "The drive bay",
        description: "One drive is flashing, not yet archived.",
        usedLabel: "Copied",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "You copy everything onto the drive. The progress bar moves for the first time in years.",
              },
              { speaker: "TERMINAL", text: "TRANSFER 100%. COPY DETECTED.", variant: "system" },
            ],
          },
          { type: "flag", flags: { hasRecallFiles: true } },
          { type: "stat", stats: { knowledge: 6 } },
        ],
      },
    ],
    choices: [
      {
        id: "recall-download",
        text: "Take the RECALL files with you",
        conditions: [{ type: "clue", clueId: "recall-project" }],
        effects: { stats: { knowledge: 6, danger: 5 }, flags: { hasRecallFiles: true } },
        nextScenario: "chapter-03-observer",
      },
      {
        id: "recall-back",
        text: "Back away from the station",
        effects: { stats: { sanity: 4 } },
        nextScenario: "chapter-03-observer",
      },
    ],
  },
  {
    id: "chapter-03-observer",
    chapter: 3,
    title: "The Observer",
    time: "04:06 AM",
    background: "corridor",
    horrorLevel: 4,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You take the notebook and leave the archive without looking back at the shelves.",
        conditions: [{ type: "choice", choiceId: "archive-take-log" }],
      },
      {
        speaker: "NARRATION",
        text: "You leave everything where it is and get out of the archive. The door closes softer than it should.",
        conditions: [{ type: "choice", choiceId: "archive-leave" }],
      },
      {
        speaker: "NARRATION",
        text: "The files copy. The station doesn't try to stop you, which means it has already decided you won't get far with them.",
        conditions: [{ type: "choice", choiceId: "recall-download" }],
      },
      {
        speaker: "NARRATION",
        text: "You step away from the observation station. The progress bar stays at 99%, watching you leave.",
        conditions: [{ type: "choice", choiceId: "recall-back" }],
      },
      {
        speaker: "NARRATION",
        text: "The corridor lights go out one by one, from the far end toward you, like someone walking a hand along a switch.",
      },
      {
        speaker: "NARRATION",
        text: "When the last light goes, there is a shape standing in the dark that is darker than the dark.",
      },
      {
        speaker: "OBSERVER",
        text: "you have been here before",
        variant: "observer",
      },
      {
        speaker: "OBSERVER",
        text: "you have been here four hundred and twenty-seven times",
        variant: "observer",
      },
      {
        speaker: "OBSERVER",
        text: "you brought a piece of yourself with you. it is not supposed to be loose",
        variant: "observer",
        conditions: [
          {
            type: "any",
            conditions: [
              { type: "choice", choiceId: "428-trust" },
              { type: "choice", choiceId: "call-ask-428" },
            ],
          },
        ],
      },
      {
        speaker: "OBSERVER",
        text: "the one behind you is afraid of you. that is how i started",
        variant: "observer",
        conditions: [
          {
            type: "any",
            conditions: [
              { type: "choice", choiceId: "428-accuse" },
              { type: "choice", choiceId: "428-leave" },
            ],
          },
        ],
      },
    ],
    interactions: [
      {
        id: "observer-camera",
        label: "The security camera",
        description: "Its red light is on.",
        usedLabel: "Watched",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "On the monitor at the end of the corridor, you see yourself standing exactly where you are, alone.",
              },
              {
                speaker: "NARRATION",
                text: "The shape in the dark is not on the monitor. It is only here. It has been careful about that.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -10, knowledge: 6 } },
          { type: "horror", level: 4 },
          { type: "jumpscare", jumpscareId: "jumpscare-observer" },
        ],
      },
    ],
    choices: [
      {
        id: "observer-follow",
        text: "Follow the Observer",
        effects: {
          stats: { knowledge: 10, danger: 15, sanity: -10, trust: 5 },
          flags: { followedObserver: true },
        },
        nextScenario: "chapter-04-restricted",
      },
      {
        id: "observer-run",
        text: "Run for the stairs",
        effects: { stats: { danger: 8, sanity: -6 } },
        nextScenario: "chapter-04-restricted",
      },
    ],
  },
];
