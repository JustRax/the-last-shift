import type { Scenario } from "@/types/game";

export const chapter02: Scenario[] = [
  {
    id: "chapter-02-428",
    chapter: 2,
    title: "Employee #428",
    time: "02:03 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "The chat window closes itself. Someone is standing in the doorway now, in your uniform, one size too small. Their badge says #428.",
      },
      {
        speaker: "#428",
        text: "You're the one they woke up tonight. I thought you'd be taller.",
        variant: "428",
      },
      {
        speaker: "#428",
        text: "You asked who I am. I've been asking that about myself all night.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "checkpoint-reply" }],
      },
      {
        speaker: "#428",
        text: "You didn't answer me. That's not the same as not hearing me. I'll take it.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "checkpoint-wait" }],
      },
      {
        speaker: "NARRATION",
        text: "They stay in the doorway as if the room has to invite them in.",
        conditions: [{ type: "choice", choiceId: "checkpoint-wait" }],
      },
      {
        speaker: "#428",
        text: "I've been here longer than the building admits. Ask me something. I'll tell you the truth, or something close to it.",
        variant: "428",
      },
    ],
    interactions: [
      {
        id: "428-badge",
        label: "#428's badge",
        description: "The plastic is scratched.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "EMPLOYEE: #428. HIRE DATE: —. Under PRIOR RECORD, one line: #427.",
              },
              {
                speaker: "NARRATION",
                text: "#428 notices you reading and does not stop you. They watch your face instead.",
              },
              { speaker: "#428", text: "Yeah. I know.", variant: "428" },
            ],
          },
          { type: "clue", clueId: "428-file" },
          { type: "stat", stats: { knowledge: 8, sanity: -4, trust: 5 } },
        ],
      },
      {
        id: "428-desk",
        label: "The empty desk",
        description: "It is the twin of yours.",
        usedLabel: "Checked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Same drawer arrangement. Same note inside, but the handwriting is different. Or maybe it is the same handwriting, written slower.",
              },
            ],
          },
          { type: "stat", stats: { knowledge: 4 } },
        ],
      },
    ],
    choices: [
      {
        id: "428-trust",
        text: "Tell #428 you trust them",
        effects: {
          stats: { trust: 15, knowledge: 4 },
          flags: { trusted428: true },
        },
        nextScenario: "chapter-02-caller",
      },
      {
        id: "428-question",
        text: "Ask why the system calls it \"back\"",
        effects: { stats: { knowledge: 8, trust: 3 }, flags: { trusted428: true } },
        nextScenario: "chapter-02-caller",
      },
      {
        id: "428-accuse",
        text: "Tell #428 to get away from your desk",
        effects: {
          stats: { danger: 10, trust: -5, sanity: -4 },
          flags: { accused428: true },
        },
        nextScenario: "chapter-02-caller",
      },
    ],
  },
  {
    id: "chapter-02-caller",
    chapter: 2,
    title: "The Second Call",
    time: "02:21 AM",
    background: "main-office",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "#428 stays close to the desk, closer than a stranger would.",
        conditions: [{ type: "choice", choiceId: "428-trust" }],
      },
      {
        speaker: "#428",
        text: "If that's the voice from before, don't let it hear me.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "428-trust" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 answers your question by not answering it, which is an answer.",
        conditions: [{ type: "choice", choiceId: "428-question" }],
      },
      {
        speaker: "#428",
        text: "The system calls it back because that's the word it uses for loading a save.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "428-question" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 steps back into the doorway and stays there, hands where you can see them.",
        conditions: [{ type: "choice", choiceId: "428-accuse" }],
      },
      {
        speaker: "#428",
        text: "Fine. I'll stand here. But when that phone rings, you'll want someone in the room.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "428-accuse" }],
      },
      {
        speaker: "NARRATION",
        text: "The phone rings again. #428 looks at it the way people look at a fire alarm.",
      },
      {
        speaker: "#428",
        text: "That's not me. Whatever it says, it isn't me.",
        variant: "428",
      },
      {
        speaker: "NARRATION",
        text: "It rings a second time. Nothing in the room moves except the light above your desk, which has started to stutter.",
      },
    ],
    interactions: [
      {
        id: "caller-display",
        label: "The caller display",
        description: "It changed since the first call.",
        usedLabel: "Checked",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "The display now shows a time instead of a number: 11:47 PM.",
              },
            ],
          },
          { type: "stat", stats: { knowledge: 5, sanity: -4 } },
          { type: "horror", level: 2 },
        ],
      },
    ],
    choices: [
      {
        id: "caller-answer",
        text: "Answer it",
        effects: { stats: { knowledge: 5, danger: 5 } },
        nextScenario: "chapter-02-call",
      },
      {
        id: "caller-ignore",
        text: "Unplug the phone",
        effects: {
          stats: { sanity: 4, danger: 4 },
          flags: { phoneIgnored: true },
        },
        nextScenario: "chapter-02-memo",
      },
    ],
  },
  {
    id: "chapter-02-call",
    chapter: 2,
    title: "Do Not Stay",
    time: "02:23 AM",
    background: "main-office",
    horrorLevel: 2,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You lift the receiver. #428 stops breathing so they can hear it too. There is no dial tone — the line has been open since the first call.",
        conditions: [{ type: "choice", choiceId: "caller-answer" }],
      },
      {
        speaker: "CALLER",
        text: "You're still there. That means you haven't listened.",
        variant: "caller",
      },
      {
        speaker: "CALLER",
        text: "I can get you out. There's a service door past the archive, down the stairwell, past the red door. But you have to leave before the building decides you're finished.",
        variant: "caller",
      },
      {
        speaker: "NARRATION",
        text: "Behind you, #428 says nothing. When you look, they are standing very still, head tilted, listening to a voice they should not be able to hear.",
      },
      {
        speaker: "CALLER",
        text: "Whatever the one in the doorway tells you — it's a copy. Copies lie to stay alive.",
        variant: "caller",
      },
    ],
    choices: [
      {
        id: "call-believe",
        text: "Believe the Caller",
        effects: {
          stats: { trust: 10, knowledge: 4, danger: 4 },
          flags: { trustedCaller: true },
        },
        nextScenario: "chapter-02-memo",
      },
      {
        id: "call-doubt",
        text: "Tell the Caller you've heard enough",
        effects: { stats: { knowledge: 6, trust: -3 }, flags: { trustedCaller: false } },
        nextScenario: "chapter-02-memo",
      },
      {
        id: "call-ask-428",
        text: "Ask #428 what they hear",
        effects: { stats: { trust: 8, knowledge: 5 }, flags: { trusted428: true } },
        nextScenario: "chapter-02-memo",
      },
    ],
  },
  {
    id: "chapter-02-memo",
    chapter: 2,
    title: "Contradictions",
    time: "02:42 AM",
    background: "corridor",
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You pull the cord out of the wall. It rings twice more anyway, from a phone that is no longer connected.",
        conditions: [{ type: "choice", choiceId: "caller-ignore" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 is gone when you turn around. The break room door is open at the end of the corridor, warm light spilling out.",
        conditions: [{ type: "choice", choiceId: "caller-ignore" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 walks you to the break room without being asked, and stops at the door.",
        conditions: [{ type: "choice", choiceId: "call-believe" }],
      },
      {
        speaker: "#428",
        text: "I'm not going in. The warm rooms are theirs.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "call-believe" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 follows you to the break room and waits until the door clicks shut.",
        conditions: [{ type: "choice", choiceId: "call-doubt" }],
      },
      {
        speaker: "#428",
        text: "You told it you'd heard enough. It doesn't hear that. It only hears whether you're still on the line.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "call-doubt" }],
      },
      {
        speaker: "NARRATION",
        text: "#428 tells you what they heard through the receiver: their own voice, reading the warning back to you.",
        conditions: [{ type: "choice", choiceId: "call-ask-428" }],
      },
      {
        speaker: "#428",
        text: "Either it's using me to talk to you, or I'm using it. I can't tell which way it goes.",
        variant: "428",
        conditions: [{ type: "choice", choiceId: "call-ask-428" }],
      },
      {
        speaker: "NARRATION",
        text: "The break room is the only place on the floor with warm light. Two memos are pinned to the bulletin board, overlapping.",
      },
      {
        speaker: "NARRATION",
        text: "The corridor clock reads 2:42 AM. Your watch — the one you do not remember putting on — still reads 11:47 PM.",
      },
    ],
    interactions: [
      {
        id: "memo-read",
        label: "Read the memos",
        description: "Both are signed by the Manager.",
        usedLabel: "Read",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "MEMO 06",
                text: "Staff are reminded that no employee may leave the premises before 06:00.",
                variant: "manager",
              },
              {
                speaker: "MEMO 07",
                text: "Staff are reminded that no employee may remain on the premises after 05:59.",
                variant: "manager",
              },
              {
                speaker: "NARRATION",
                text: "Same date. Same signature. You read them twice to make sure you are not misreading the verb.",
              },
            ],
          },
          { type: "clue", clueId: "manager-memo" },
          { type: "stat", stats: { knowledge: 8, sanity: -6 } },
        ],
      },
      {
        id: "memo-clock",
        label: "The corridor clock",
        description: "Compare it with your watch.",
        usedLabel: "Compared",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Corridor clock: 2:42 AM. Terminal: 2:42 AM. Watch: 11:47 PM, second hand frozen.",
              },
              {
                speaker: "NARRATION",
                text: "You take the watch off. The strap has worn a mark on your wrist that has been there for years.",
              },
            ],
          },
          { type: "clue", clueId: "clock-mismatch" },
          { type: "stat", stats: { sanity: -6, knowledge: 5 } },
        ],
      },
    ],
    choices: [
      {
        id: "memo-confront",
        text: "Call the Manager",
        conditions: [{ type: "clue", clueId: "manager-memo" }],
        effects: {
          stats: { knowledge: 4, danger: 5 },
          flags: { confrontedManager: true },
        },
        nextScenario: "chapter-02-corridor",
      },
      {
        id: "memo-leave",
        text: "Leave the break room",
        effects: { stats: { sanity: 2 } },
        nextScenario: "chapter-02-corridor",
      },
    ],
  },
  {
    id: "chapter-02-corridor",
    chapter: 2,
    title: "The Red Door",
    time: "03:11 AM",
    background: "corridor",
    horrorLevel: 2,
    dialogue: [
      {
        speaker: "NARRATION",
        text: "You dial the extension printed on both memos. Someone picks up before it rings.",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
      },
      {
        speaker: "NARRATION",
        text: "The break room's phone is already off the hook.",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
      },
      {
        speaker: "MANAGER",
        text: "Employee #427. Your shift is not complete. Return to your workstation and remain there until 06:00.",
        variant: "manager",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
      },
      {
        speaker: "MANAGER",
        text: "Any deviation will be recorded as a failure of the reconstruction.",
        variant: "manager",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
      },
      {
        speaker: "NARRATION",
        text: "You leave the memos pinned where they are and walk out. Behind you, the break room light clicks off.",
        conditions: [{ type: "choice", choiceId: "memo-leave" }],
      },
      {
        speaker: "NARRATION",
        text: "You say yes. The word comes out easy, which frightens you more than the Manager did, and the corridor does not take you back to your desk.",
        conditions: [{ type: "choice", choiceId: "manager-obey" }],
      },
      {
        speaker: "NARRATION",
        text: "You say no. The line stays open a while, then the break room light goes out, and you step into the corridor to get away from the phone.",
        conditions: [{ type: "choice", choiceId: "manager-refuse" }],
      },
      {
        speaker: "NARRATION",
        text: "The corridor is longer than it was. At the far end, past the archive, there is a door you have not seen before.",
      },
      {
        speaker: "NARRATION",
        text: "It is painted a flat, wet red. The paint is still drying at the edges.",
      },
      {
        speaker: "#428",
        text: "That door isn't on any floor plan. I've checked. I've checked a lot.",
        variant: "428",
      },
    ],
    interactions: [
      {
        id: "manager-ask",
        label: "Ask about the memos",
        description: "Both cannot be true.",
        usedLabel: "Asked",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "MANAGER",
                text: "Contradictions are a feature of incomplete memory. They are not the concern of the employee.",
                variant: "manager",
              },
              {
                speaker: "NARRATION",
                text: "The line clicks dead. For a moment you hear something underneath the silence: a room full of identical voices, all finishing the same sentence.",
              },
            ],
          },
          { type: "stat", stats: { knowledge: 8, sanity: -6 } },
          { type: "horror", level: 2 },
        ],
      },
      {
        id: "corridor-key-rack",
        label: "The key rack",
        description: "A board of unlabelled keys.",
        usedLabel: "Searched",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "Most of the keys are decoys. One brass key has no tag and no entry in the log.",
              },
              {
                speaker: "NARRATION",
                text: "It is warm, and it fits nothing on this floor. You put it in your pocket anyway.",
              },
            ],
          },
          { type: "clue", clueId: "brass-key" },
          { type: "flag", flags: { foundKey: true } },
          { type: "stat", stats: { knowledge: 3 } },
        ],
      },
      {
        id: "corridor-red-door",
        label: "The red door",
        description: "No handle. Only a lock.",
        usedLabel: "Tested",
        result: [
          {
            type: "dialogue",
            lines: [
              {
                speaker: "NARRATION",
                text: "There is a keyhole, and behind the door a sound like a large machine being polite.",
              },
              {
                speaker: "NARRATION",
                text: "When you press your ear to the paint, the machine stops. Something on the other side presses back.",
              },
            ],
          },
          { type: "stat", stats: { sanity: -6, danger: 4 } },
          { type: "horror", level: 2 },
        ],
      },
    ],
    choices: [
      {
        id: "manager-obey",
        text: "Agree and return to your desk",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
        hideWhenLocked: true,
        effects: {
          stats: { trust: 10, danger: -5, sanity: -3 },
          flags: { trustedManager: true, managerResolved: true },
        },
        nextScenario: "chapter-02-corridor",
      },
      {
        id: "manager-refuse",
        text: "Refuse",
        conditions: [
          { type: "flag", key: "confrontedManager" },
          { type: "not", conditions: [{ type: "flag", key: "managerResolved" }] },
        ],
        hideWhenLocked: true,
        effects: {
          stats: { knowledge: 6, danger: 10, trust: -5 },
          flags: { trustedManager: false, managerResolved: true },
        },
        nextScenario: "chapter-02-corridor",
      },
      {
        id: "corridor-open-red",
        text: "Unlock the red door",
        conditions: [{ type: "flag", key: "foundKey" }],
        effects: {
          stats: { danger: 10, knowledge: 5 },
          flags: { openedRedDoor: true },
          horrorLevel: 3,
        },
        nextScenario: "chapter-03-red-door",
      },
      {
        id: "corridor-archive",
        text: "Go to the archive instead",
        effects: { stats: { knowledge: 3 } },
        nextScenario: "chapter-03-archive",
      },
    ],
  },
];
