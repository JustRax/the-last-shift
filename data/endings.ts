import type { Ending } from "@/types/game";

export const endings: Ending[] = [
  {
    id: "ending-exit",
    code: "ENDING 01",
    title: "The Exit",
    subtitle: "You walk out.",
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
