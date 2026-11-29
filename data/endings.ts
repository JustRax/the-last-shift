import type { Ending } from "@/types/game";

export const endings: Ending[] = [
  {
    id: "ending-exit",
    code: "ENDING 01",
    title: "The Exit",
    subtitle: "You walk out.",
    closing: [
      {
        speaker: "NARRATION",
        text: "You stand up. The chair holds on for a second longer than a chair should, and then lets you go.",
      },
      {
        speaker: "NARRATION",
        text: "The main doors are at the end of the corridor. The corridor is shorter than it was an hour ago.",
      },
      {
        speaker: "NARRATION",
        text: "Behind you the terminal says something. You do not turn around to hear it better.",
      },
    ],
    paragraphs: [
      "The main doors open without resistance. Cold air, wet asphalt, the low hum of a city that has no idea what it is built on.",
      "You do not look back. You are not sure you would recognize the building if you did.",
      "At 06:00 AM, a terminal in an empty office prints a single line.",
    ],
    quote: "SHIFT COMPLETE.",
  },
  {
    id: "ending-loop",
    code: "ENDING 02",
    title: "The Loop",
    subtitle: "You stay until six.",
    closing: [
      {
        speaker: "NARRATION",
        text: "You sit back down. It is easier than standing was. The chair fits you a little better than it did at midnight.",
      },
      {
        speaker: "TERMINAL",
        text: "THANK YOU. REMAINING SUBJECTS APPRECIATE YOUR COOPERATION.",
        variant: "system",
      },
      {
        speaker: "NARRATION",
        text: "The clock has five minutes left. You have had five minutes left before, and you cannot remember when.",
      },
    ],
    paragraphs: [
      "You sit at the desk and watch the clock. 05:59. Then the screen goes white.",
      "You are sitting at a desk that already feels like yours. Your name badge says EMPLOYEE #427.",
      "The terminal wakes before you do.",
    ],
    quote: "WELCOME BACK, EMPLOYEE #427.",
  },
  {
    id: "ending-truth",
    code: "ENDING 03",
    title: "The Truth",
    subtitle: "You tell everyone what the building is.",
    closing: [
      {
        speaker: "NARRATION",
        text: "You drag the RECALL archive onto every terminal on the floor and press send. Your hand takes forever to click.",
      },
      {
        speaker: "TERMINAL",
        text: "WARNING: SUBJECT IS TRANSMITTING ARCHIVE DATA.",
        variant: "system",
      },
      {
        speaker: "NARRATION",
        text: "The progress bar fills. Somewhere in the walls, a hum you had stopped noticing stops.",
      },
    ],
    paragraphs: [
      "You push the RECALL files to every monitor in the building. Records, subject counts, terminated shifts, the previous log in your own handwriting.",
      "For one moment the office is completely silent, and you understand: you were never an employee. You are an attempt.",
      "The lights come on. The doors unlock. Whatever happens next, it happens outside the experiment.",
    ],
    quote: "SUBJECT ACHIEVED RECALL.",
  },
  {
    id: "ending-observer",
    code: "ENDING 04",
    title: "The Observer",
    subtitle: "You accept what is left of them.",
    closing: [
      {
        speaker: "NARRATION",
        text: "You say yes. The office agrees with you — the lights dim by one degree, politely.",
      },
      {
        speaker: "NARRATION",
        text: "The Observer is waiting at the end of the corridor, exactly where it has always been waiting.",
      },
      {
        speaker: "NARRATION",
        text: "You walk toward it. Your footsteps arrive a half second before you do.",
      },
    ],
    paragraphs: [
      "The Observer does not speak. It simply waits at the end of the corridor, and this time you walk toward it.",
      "You feel the previous versions settle around you like coats on a chair. Their memories are not yours. They fit anyway.",
      "On a security monitor, a new employee enters the office at 11:47 PM and sits at your desk.",
    ],
    quote: "CAMERA 04 // NO SUBJECT MOVEMENT.",
  },
  {
    id: "ending-reset",
    code: "ENDING 05",
    title: "The Reset",
    subtitle: "You destroy the core.",
    closing: [
      {
        speaker: "NARRATION",
        text: "The override key turns. Nothing asks you to confirm.",
      },
      {
        speaker: "NARRATION",
        text: "Every fan in the server room spins down at once. In the silence you can hear your own pulse in the walls.",
      },
      {
        speaker: "TERMINAL",
        text: "CORE LINK LOST. RECOVER LAST MEMORY?",
        variant: "system",
      },
      {
        speaker: "NARRATION",
        text: "There is one thing you want to keep. You reach for it, and your hand closes on nothing.",
      },
    ],
    paragraphs: [
      "The override key turns. The server room drops into silence so complete it feels like the building is holding its breath.",
      "Your memories go first — the note, the photograph, the phone call, the face of #428. Then the walls.",
      "Somewhere, a system tries to open a file that no longer exists.",
    ],
    quote: "MEMORY DATA CORRUPTED.",
  },
  {
    id: "ending-false-escape",
    code: "ENDING 06",
    title: "The False Escape",
    subtitle: "You trust the voice on the phone.",
    closing: [
      {
        speaker: "CALLER",
        text: "Service door. Second right, past the fire panel. Stay on the line with me.",
        variant: "caller",
      },
      {
        speaker: "NARRATION",
        text: "You follow the voice through a corridor you have never seen. The door opens before you touch it.",
      },
      {
        speaker: "NARRATION",
        text: "The Caller keeps talking. You stop listening to the words and start listening to the pauses.",
      },
    ],
    paragraphs: [
      "The service exit leads to a parking garage you have never seen. The Caller keeps talking, calm and certain, all the way to the street.",
      "Outside, the city is empty. There is one building on the block, and it has your office on the fourth floor.",
      "The phone in your pocket rings. You know exactly how many times it will ring before you answer.",
    ],
    quote: "EXIT ROUTE VERIFIED.",
  },
  {
    id: "ending-428",
    code: "SECRET ENDING",
    title: "#428",
    subtitle: "You leave together.",
    closing: [
      {
        speaker: "NARRATION",
        text: "You take their hand. The corridor lets go of you both at the same moment.",
      },
      {
        speaker: "#428",
        text: "Don't look at the cameras. They count.",
        variant: "428",
      },
      {
        speaker: "NARRATION",
        text: "You walk out side by side, and the building cannot decide which of you to log.",
      },
    ],
    paragraphs: [
      "You take #428's hand and the scar on their palm matches yours exactly. They were never a coworker. They were the part of you the building could not digest.",
      "Two subjects walk out through a door that was only ever designed for one.",
      "Behind you, the RECALL system logs an error it will spend a very long time trying to explain.",
    ],
    quote: "SUBJECT COUNT MISMATCH.",
  },
];

export function getEnding(endingId: string): Ending | undefined {
  return endings.find((ending) => ending.id === endingId);
}
