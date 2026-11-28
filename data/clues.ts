import type { Clue } from "@/types/game";

export const clues: Clue[] = [
  {
    id: "terminal-welcome",
    title: "Welcome Back",
    category: "document",
    source: "Desk terminal",
    summary:
      "WELCOME BACK, EMPLOYEE #427. The system greets you as a returning employee. You have no memory of working here.",
  },
  {
    id: "id-card",
    title: "Employee Badge",
    category: "physical",
    source: "Desk",
    summary:
      "EMPLOYEE: #427 / STATUS: ACTIVE / LAST SHIFT: TODAY. The badge is warm, as if it was worn moments ago.",
  },
  {
    id: "handwritten-note",
    title: "Note In The Drawer",
    category: "document",
    source: "Desk drawer",
    summary:
      "\"If the phone rings twice, do not answer on the third ring.\" The handwriting is uncomfortably familiar.",
  },
  {
    id: "previous-shifts",
    title: "Previous Shift Records",
    category: "document",
    source: "Terminal archive",
    summary:
      "#427 — 03:12 AM — TERMINATED. #427 — 04:48 AM — TERMINATED. #427 — 05:59 AM — TERMINATED. Every one of them is you.",
  },
  {
    id: "photograph-tomorrow",
    title: "The Photograph",
    category: "visual",
    source: "Desk frame",
    summary:
      "A staff photograph. You are standing in the back row. The date printed under the image is tomorrow.",
  },
  {
    id: "handwriting-match",
    title: "Same Hand",
    category: "document",
    source: "Photograph back",
    summary:
      "\"It keeps the ones who leave\" is written on the back in the same handwriting as the note in your drawer.",
  },
  {
    id: "caller-warning",
    title: "The Caller's Warning",
    category: "audio",
    source: "Desk phone",
    summary:
      "\"If they ask whether you remember, say no. And do not trust the one who tells you to stay until six.\"",
  },
  {
    id: "428-file",
    title: "Personnel Record: #428",
    category: "document",
    source: "#428's workstation",
    summary:
      "EMPLOYEE: #428 / HIRE DATE: — / PRIOR RECORD: #427. The file lists your memories as #428's training data.",
  },
  {
    id: "manager-memo",
    title: "Contradictory Memo",
    category: "document",
    source: "Break room bulletin",
    summary:
      "Memo 06: staff must not leave before 06:00. Memo 07, dated the same day: staff must not remain after 05:59. Both are signed by the Manager.",
  },
  {
    id: "clock-mismatch",
    title: "The Clock Problem",
    category: "visual",
    source: "Corridor clock",
    summary:
      "The wall clock reads 2:14 AM. Your terminal reads 2:14 AM. Your watch, which you do not remember putting on, reads 11:47 PM.",
  },
  {
    id: "brass-key",
    title: "Unlogged Key",
    category: "physical",
    source: "Key rack",
    summary:
      "A brass key with no tag and no entry in the key log. It fits a door the building does not admit exists.",
  },
  {
    id: "recall-memo",
    title: "RECALL Project Memo",
    category: "document",
    source: "Archive",
    summary:
      "RECALL reconstructs a person from recorded behavior and memory. Early trials produced 'version drift': reconstructions who remember previous versions.",
  },
  {
    id: "previous-427-log",
    title: "Previous #427 Log",
    category: "document",
    source: "Archive",
    summary:
      "\"I am writing this so the next one knows. You are not the first. You will not be the last. The Observer is what is left of the ones before us.\" Signed #427.",
  },
  {
    id: "observer-photo",
    title: "Figure On The Cameras",
    category: "visual",
    source: "Archive photo wall",
    summary:
      "Security stills from six different nights. The same silhouette stands at the edge of every frame, facing the camera — facing you.",
  },
  {
    id: "recall-project",
    title: "RECALL Core Record",
    category: "document",
    source: "Archive terminal",
    summary:
      "RECALL is active. Subject count: 428. Successful reconstructions: 0. The current subject is a composite built from 427 failed shifts.",
  },
  {
    id: "recall-core-key",
    title: "RECALL Core Key",
    category: "physical",
    source: "Server room",
    summary:
      "A physical override key for the RECALL core. The label reads: FOR TOTAL PURGE. USE ONLY IF SUBJECT PERSISTS.",
  },
  {
    id: "428-fragment",
    title: "Fragment File",
    category: "document",
    source: "Restricted floor",
    summary:
      "#428's file contains memory fragments tagged #427: your desk, your note, your handwriting. #428 is not a coworker. #428 is a piece of you.",
  },
  {
    id: "428-scar",
    title: "The Same Scar",
    category: "visual",
    source: "#428",
    summary:
      "A burn scar on #428's left hand. You have the same scar. You do not remember getting it.",
  },
  {
    id: "server-logs",
    title: "Server Logs",
    category: "document",
    source: "Server room",
    summary:
      "SHIFT 428 START 23:47. SUBJECT MEMORY LOADED. PRIOR SUBJECT VERSION ARCHIVED. LOOP TERMINATION PENDING.",
  },
];

export function getClue(clueId: string): Clue | undefined {
  return clues.find((clue) => clue.id === clueId);
}
