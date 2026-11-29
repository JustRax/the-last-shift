# THE LAST SHIFT — Complete asset list

Everything the game can display or play, with the exact file name, folder,
display size and what the picture should show. Nothing here needs code: drop
the file in and the placeholder disappears on the next refresh.

**158 files total**

| Group | Files | Folder |
| --- | --- | --- |
| Scene backgrounds | 14 | `public/assets/scenes/` |
| Character portraits | 20 | `public/assets/portraits/` |
| Evidence cards | 19 | `public/assets/evidence/` |
| Decision thumbnails | 58 | `public/assets/decisions/` |
| Investigation thumbnails | 36 | `public/assets/interactions/` |
| Audio | 11 | `public/assets/audio/` |

---

## How the game uses these

- Format: `.png` for every image, `.mp3` for audio. **Names are case
  sensitive on the live host** — copy them exactly as written below
  (lowercase, hyphens, no spaces).
- Every image is cropped to fill its frame (`object-fit: cover`). Put the
  important part in the middle; edges may be cut on a phone.
- `next/image` is used unoptimized, so the source resolution is the
  resolution on screen. Do not ship 4K files; 2× the display size is plenty.
- A dashed frame with `IMG` + the file name is drawn whenever a file is
  missing. That frame is exactly the size the art will occupy, so the
  layout will not move when you add files.
- Missing files never break anything. Missing audio is simply silent, and
  audio only starts after the player's first click/tap (browser rule).
- Visual direction: low-light 16-bit / PSX-era pixel art, near-black
  palette, fluoride-green and sodium-amber highlights, red only where the
  story needs it.

---

## 1. Scene backgrounds — `public/assets/scenes/` (14 files)

Full-screen location art. Design at **1920×1080 (16:9)**; the game covers
the viewport, so a 16:10 or 4:3 screen crops the sides/top without changing
the composition. Keep the middle third readable — the dialogue panel sits
over the lower half on phones, so put the focal point in the upper third.

`normal-*` plays from horror level 0–2. `horror-*` replaces it from horror
level 3 and should be the same composition, degraded: broken lights, wet
walls, wrong shadows, a silhouette that was not there before.

| File | Location | Used in | What it shows |
| --- | --- | --- | --- |
| `normal-main-office.png` | Main office | Chapters 0–2, 5 | Empty open-plan floor at night, one desk lit (yours), every other monitor dark, fluorescent panels, city glow through venetian blinds. |
| `horror-main-office.png` | Main office, corrupted | Chapter 3+ | Same room, lights failing, chairs turned away, monitors showing thin static, a figure at the far desk. |
| `normal-corridor.png` | Corridor | Chapters 0–3 | Long service corridor, flickering tube lights, numbered doors, red fire-door far away, wall clock. |
| `horror-corridor.png` | Corridor, corrupted | Horror level 3+ | Corridor stretched longer, clock hands wrong, doors ajar, floor polished too clean. |
| `normal-archive.png` | Archive | Chapter 3 | Wall of identical black binders, dead terminal, pin-board of security stills, single bulb. |
| `horror-archive.png` | Archive, corrupted | Horror level 3+ | Same shelves, one binder open and empty, photo wall with figures added, bulb swinging. |
| `normal-server-room.png` | Server room | Chapter 4 | Cold aisle of racks, blinking drive lights, cable trays, key override slot glowing. |
| `horror-server-room.png` | Server room, corrupted | Horror level 3+ | Racks sweating, cabling like veins, one drive bay pulsing red. |
| `normal-restricted-floor.png` | Restricted floor | Chapter 4 | Unfinished floor, plastic sheeting, single filing cabinet, stairwell plate bolted to the wall. |
| `horror-restricted-floor.png` | Restricted floor, corrupted | Horror level 3+ | Sheeting pressed inward, cabinet drawers hanging open, handprints in the dust. |
| `normal-red-door.png` | Red door / stairwell | Chapter 3 | Painted red steel door with no handle, brass lock, concrete landing, humming pipe. |
| `horror-red-door.png` | Red door, corrupted | Horror level 3+ | Door paint blistering, lock glowing warm, light leaking under the frame. |
| `normal-outside.png` | Outside (declared, not yet used in a scene) | — | Empty parking lot at night, dawn not yet, the office windows still lit. |
| `horror-outside.png` | Outside, corrupted | — | Same lot, every window lit and full of people. |

---

## 2. Character portraits — `public/assets/portraits/` (20 files)

Shown to the left of the dialogue text. Displayed **72×96 px on phone,
112×144 px on desktop** — a 3:4 frame. Draw at **384×512** (or 768×1024 for
a crisper look), 3:4, subject centred and cropped by the frame. A plain or
transparent background works; the frame background is dark.

Keep the speaker's face in the upper two thirds — on phone the bottom of
the portrait is closest to the text.

| File | Who | Notes for the art |
| --- | --- | --- |
| `narration.png` | The narrator | Not a person: the building's point of view. A corridor light, a still from the office, or a faceless figure at a desk. Appears for most lines, so it must not be busy or loud. |
| `you.png` | You / `YOU` / `player` / `me` | The player, employee #427 — never clearly lit: back of the head, badge, hands on the desk, face in shadow. |
| `system.png` | The system | Machine voice. An old CRT line, a green status glyph, a corporate logo dissolving into scanlines. |
| `terminal.png` | Desk / archive terminal | Close crop of a monochrome green CRT with a blinking cursor. |
| `keypad.png` | The keypad | Four worn keys and a red LED, seen close. |
| `note.png` | Paper notes | A torn page in the office's own handwriting. |
| `handwriting.png` | Handwriting on the photograph / note | Extreme close-up of ballpoint on photo paper. |
| `log.png` | Server / written logs | Line-printer paper or a page dense with timestamps. |
| `recording.png` | Recording playback | A cassette/phone recording UI, red record light. |
| `memo-06.png` | Memo 06 | Company memo, letterhead, "staff must not leave before 06:00" visible as layout, text not required. |
| `memo-07.png` | Memo 07 | Same letterhead, same date, opposite instruction. Make the similarity the point. |
| `recall-memo.png` | RECALL project memo | Internal research doc: diagrams of a head, subject numbers, "version drift". |
| `caller.png` | The Caller | A phone receiver in the dark, or a face only implied by a lit jawline. Never fully visible. |
| `manager.png` | The Manager | Middle-management silhouette, lanyard, too-still smile. |
| `observer.png` | The Observer | The leftover of previous employees: tall, thin, featureless, edges lost to noise. Must read at 72 px. |
| `corrupt.png` | Corrupted voice | A portrait torn by datamosh/static slices; a voice that is several people. |
| `voices.png` | Voices | Many overlapping faces at low opacity, or a mouth repeated. |
| `employee-427.png` | Employee #427 (`#427`) | Your badge photo — the same face as `you.png` but lit and official. |
| `previous-427.png` | Previous #427 | A different 427: older, worse-lit, the one who wrote the warning log. Scar on the wrong hand. |
| `employee-428.png` | Employee #428 (`#428`, `428` variant) | Your face with one detail wrong: the scar, the eyes, the smile. |

Optional extras that already work if you add them (same folder, same
rules): none — this list is complete for the current dialogue.

---

## 3. Evidence cards — `public/assets/evidence/` (19 files)

Shown in the EVIDENCE panel at **80×80 px**. Draw at **320×320**, square,
subject centred and cropped. These read as items pinned to a board, so a
slight vignette and a hint of the surface behind them helps.

| File | Clue | Found at | Type | What to depict |
| --- | --- | --- | --- | --- |
| `terminal-welcome.png` | Welcome Back | Desk terminal | Document | Green CRT showing `WELCOME BACK, EMPLOYEE #427`. |
| `id-card.png` | Employee Badge | Desk | Object | Scuffed plastic badge, #427, "LAST SHIFT: TODAY". |
| `handwritten-note.png` | Note In The Drawer | Desk drawer | Document | Creased note: "If the phone rings twice, do not answer on the third ring." |
| `previous-shifts.png` | Previous Shift Records | Terminal archive | Document | Three shift rows, all #427, all TERMINATED. |
| `photograph-tomorrow.png` | The Photograph | Desk frame | Visual | Staff group photo, you in the back row, tomorrow's date printed under it. |
| `handwriting-match.png` | Same Hand | Photograph back | Document | Photo back with "It keeps the ones who leave" in ballpoint. |
| `caller-warning.png` | The Caller's Warning | Desk phone | Audio | Phone handset + waveform of the warning. |
| `428-file.png` | Personnel Record: #428 | #428's workstation | Document | HR file: #428, hire date blank, prior record #427. |
| `manager-memo.png` | Contradictory Memo | Break room bulletin | Document | Two memos pinned over each other, same date, opposite orders. |
| `clock-mismatch.png` | The Clock Problem | Corridor clock | Visual | Wall clock and wristwatch showing times that cannot both be true. |
| `brass-key.png` | Unlogged Key | Key rack | Object | Untagged brass key on an empty hook. |
| `recall-memo.png` | RECALL Project Memo | Archive | Document | Research memo: reconstruction, "version drift", subject numbers. |
| `previous-427-log.png` | Previous #427 Log | Archive | Document | Notebook page signed #427 warning the next one. |
| `observer-photo.png` | Figure On The Cameras | Archive photo wall | Visual | Six security stills, same silhouette at the edge of each, facing the lens. |
| `recall-project.png` | RECALL Core Record | Archive terminal | Document | Core status: subjects 428, successful reconstructions 0. |
| `recall-core-key.png` | RECALL Core Key | Server room | Object | Physical override key, label FOR TOTAL PURGE. |
| `428-fragment.png` | Fragment File | Restricted floor | Document | File with memory fragments tagged #427 — your desk, your note. |
| `428-scar.png` | The Same Scar | #428 | Visual | Burn scar on a palm. |
| `server-logs.png` | Server Logs | Server room | Document | Scrolling terminal: shift 428 started 23:47, memory loaded, loop pending. |

---

## 4. Decision thumbnails — `public/assets/decisions/` (58 files)

Shown inside every decision row at **62×42 px on phone, 80×48 px on
desktop**. Draw at **320×240** (4:3); the frame crops to roughly 1.5:1.
These are tiny, so use one strong shape with high contrast — a door, a
phone, a face, a hand — not a detailed scene.

### Chapter 0 — The Wake Up

| File | Choice text | Suggested image |
| --- | --- | --- |
| `wake-read-terminal.png` | Open the terminal and read the message | Green CRT with a blinking cursor. |
| `wake-look-for-exit.png` | Stand up and look for a way out | Dark doorway across the office. |
| `exit-return-to-desk.png` | Return to your desk | Empty chair pulled out from the lit desk. |
| `terminal-ask-who.png` | Ask who is really there | Cursor on a prompt waiting for input. |
| `terminal-wait.png` | Say nothing and wait for midnight | Clock at 11:5x, phone silent. |

### Chapter 1 — The Shift Begins

| File | Choice text | Suggested image |
| --- | --- | --- |
| `phone-answer.png` | Answer the phone | Handset lifted, cable taut. |
| `phone-ignore.png` | Let it ring out | Phone ringing on the desk, nobody near. |
| `call-trust.png` | Trust the Caller | Receiver held close, face half lit. |
| `call-question.png` | Ask how they know your number | Dial pad / caller ID with no name. |
| `call-hang-up.png` | Hang up without answering | Handset dropping back into the cradle. |
| `records-keep.png` | Keep the printout | Fresh printout in hand. |
| `records-stop.png` | Close the terminal and look away | Monitor switched off, your reflection in it. |
| `photo-put-down.png` | Put the photograph face down | Frame face down on the desk. |
| `photo-ask-who.png` | Count the people in the window reflection again | Window reflection with too many figures. |
| `horror-turn.png` | Turn around | Empty space behind you, one light out. |
| `horror-dont-turn.png` | Do not turn around | Back of a head, eyes forward, shadow behind. |
| `checkpoint-reply.png` | Reply: "Who is this?" | Text cursor in a chat/terminal reply box. |
| `checkpoint-wait.png` | Say nothing. Wait for them to continue | Static holding, three dots that never finish. |

### Chapter 2 — Something Is Wrong

| File | Choice text | Suggested image |
| --- | --- | --- |
| `428-trust.png` | Tell #428 you trust them | Two badges side by side, one cracked. |
| `428-question.png` | Ask why the system calls it "back" | Terminal word `BACK` highlighted. |
| `428-accuse.png` | Tell #428 to get away from your desk | Hand on a desk edge, another desk behind. |
| `caller-answer.png` | Answer it | Second call, receiver mid-lift. |
| `caller-ignore.png` | Unplug the phone | Phone cable pulled from the wall. |
| `call-believe.png` | Believe the Caller | Voice waveform you lean toward. |
| `call-doubt.png` | Tell the Caller you've heard enough | Waveform flattening out. |
| `call-ask-428.png` | Ask #428 what they hear | Two people listening to the same silence. |
| `memo-confront.png` | Call the Manager | Intercom/phone with a manager extension. |
| `memo-leave.png` | Leave the break room | Break-room door swinging shut. |
| `manager-obey.png` | Agree and return to your desk | Lanyard and a handshake that is not returned. |
| `manager-refuse.png` | Refuse | Step back from the corridor light. |
| `corridor-open-red.png` | Unlock the red door | Brass key entering a red door lock. |
| `corridor-archive.png` | Go to the archive instead | Archive door with a small sign, red door behind. |

### Chapter 3 — Distortion

| File | Choice text | Suggested image |
| --- | --- | --- |
| `archive-search-recall.png` | Search for the RECALL core files | Binder spines, one pulled out. |
| `archive-take-log.png` | Take the previous log and leave | Notebook in hand, aisle behind. |
| `archive-leave.png` | Get out of the archive | Archive door, light beyond it. |
| `reddoor-climb.png` | Climb to the next landing | Concrete stairs going up into dark. |
| `reddoor-back.png` | Step back into the corridor | Corridor behind you, red door at the frame edge. |
| `recall-download.png` | Take the RECALL files with you | Progress bar / drive being pulled. |
| `recall-back.png` | Back away from the station | Chair pushed back from the terminal. |
| `observer-follow.png` | Follow the Observer | Tall silhouette walking away, edges noisy. |
| `observer-run.png` | Run for the stairs | Stairwell light at the end of a corridor. |

### Chapter 4 — The Nightmare

| File | Choice text | Suggested image |
| --- | --- | --- |
| `restricted-server.png` | Find the server room | Steel door marked with a rack icon. |
| `restricted-428.png` | Find #428 | Figure waiting at the far end of the floor. |
| `server-take-key.png` | Take the core key and leave | Override key in a locked slot. |
| `server-leave.png` | Leave the core running | Rack lights still blinking as you turn away. |
| `428-save.png` | Promise to get #428 out | Two hands, one scarred. |
| `428-ask.png` | Ask #428 what they actually are | Face half-rendered as data. |
| `428-leave.png` | Leave #428 behind | Door closing on a silhouette. |
| `428-truth-save.png` | Tell #428: "Then we both leave." | Two badges / two hands together. |
| `428-truth-silence.png` | Say nothing | Mouth closed, eyes down. |

### Chapter 5 — The Truth

| File | Choice text | Suggested image |
| --- | --- | --- |
| `truth-decide.png` | Decide what to do before six | Clock at 05:5x. |
| `decision-exit.png` | Walk out through the main doors | Glass main doors, empty lot beyond. |
| `decision-stay.png` | Stay at your desk until 6:00 AM | Lit desk, chair waiting. |
| `decision-truth.png` | Broadcast the RECALL files to every monitor | Bank of screens all showing the same file. |
| `decision-observer.png` | Accept the Observer's offer | Hand extended out of the dark. |
| `decision-reset.png` | Destroy the RECALL core | Key turned in a purge slot / core failing. |
| `decision-caller.png` | Take the Caller's escape route | Phone line leading out of the building. |
| `decision-428.png` | Leave with #428 | Two people at a door, dawn behind it. |

---

## 5. Investigation thumbnails — `public/assets/interactions/` (36 files)

Shown inside each INVESTIGATE chip at **78×38 px**. Draw at **320×160**
(2:1) — the frame crops to about 2:1. Treat these as object icons: one
item, high contrast, no text.

### Chapter 0

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `wake-computer.png` | The terminal | A monitor with a blinking cursor. |
| `wake-badge.png` | Your name badge | Badge face down on the desk. |
| `wake-drawer.png` | Desk drawer | Drawer not quite closed. |
| `wake-window.png` | The window | City lights four floors down. |
| `exit-keypad.png` | The keypad | Four digits, no instructions. |
| `exit-corridor-clock.png` | The corridor clock | Wall clock, second hand moving. |
| `terminal-who.png` | Type: WHO IS THIS? | Prompt with `WHO IS THIS?` typed. |

### Chapter 1

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `phone-caller-id.png` | The caller ID | No number, no name. |
| `call-record.png` | The recording light | Phone recording something. |
| `records-read.png` | Read the shift records | Three entries visible on screen. |
| `records-printer.png` | The printer | Running with no paper. |
| `photo-look.png` | Study the photograph | Group photo, date visible. |
| `photo-back.png` | Turn the frame over | Writing on the back. |
| `horror-photo-again.png` | Look at the photograph | The photo again, something changed. |

### Chapter 2

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `428-badge.png` | #428's badge | Scratched plastic badge. |
| `428-desk.png` | The empty desk | Twin of your desk, empty. |
| `caller-display.png` | The caller display | Display that changed since the last call. |
| `memo-read.png` | Read the memos | Two memos, same signature. |
| `memo-clock.png` | The corridor clock | Clock next to your watch. |
| `manager-ask.png` | Ask about the memos | Two contradicting pages held up. |
| `corridor-key-rack.png` | The key rack | Board of unlabelled keys. |
| `corridor-red-door.png` | The red door | Handleless door, lock only. |

### Chapter 3

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `archive-files.png` | The RECALL folders | Row of identical black binders. |
| `archive-log.png` | The previous log | Notebook wedged behind a shelf. |
| `archive-photos.png` | The photo wall | Security stills in a grid. |
| `reddoor-hum.png` | Listen at the wall | Ear to a humming stairwell wall. |
| `recall-terminal.png` | Open the core record | Terminal with no password prompt. |
| `recall-drive.png` | The drive bay | One drive flashing, unarchived. |
| `observer-camera.png` | The security camera | Camera with its red light on. |

### Chapter 4

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `restricted-428-file.png` | The file cabinet | Drawer labelled #428. |
| `restricted-plate.png` | The door plate | Bolted plate beside the stairwell. |
| `server-logs.png` | Read the server logs | Wall of scrolling text. |
| `server-key.png` | The override slot | Keyhole under a warning label. |
| `428-scar.png` | #428's hand | Burn scar on the palm. |

### Chapter 5

| File | Chip label | The thing being examined |
| --- | --- | --- |
| `final-terminal.png` | Open the final report | File the system does not want read. |
| `final-window.png` | The window | Sky just before dawn. |

---

## 6. Audio — `public/assets/audio/` (11 files)

`.mp3`, 44.1 kHz, mono is fine for effects (stereo for ambience), normalise
around −16 LUFS. Keep loops seamless and under ~1 MB each.

| File | When it plays | Direction |
| --- | --- | --- |
| `sfx/ui-click.mp3` | Every choice, chip and button press | Dry, quiet UI tick, 60–120 ms. |
| `sfx/ui-advance.mp3` | Continue / next dialogue line | Slightly softer tick with a faint room tail, 100–200 ms. |
| `ambient/main-office.mp3` | Office scenes (chapters 0–2, 5) | Fluorescent hum, distant HVAC, one chair creak, no melody. 60–90 s loop. |
| `ambient/corridor.mp3` | Corridor scenes | Longer reverb, dripping, a door somewhere. |
| `ambient/archive.mp3` | Archive | Paper, settling shelves, a low room tone. |
| `ambient/server-room.mp3` | Server room | Fan wash and drive chatter, rhythmic but not musical. |
| `ambient/restricted-floor.mp3` | Restricted floor | Wind through plastic sheeting, concrete echo. |
| `ambient/red-door.mp3` | Red door / stairwell | Deep pipe hum you can feel more than hear. |
| `ambient/outside.mp3` | Outside (declared, not yet used) | Night lot, distant traffic, one buzzing lamp. |
| `jumpscares/jumpscare-reflection.mp3` | "YOU TURNED AROUND" | Sharp hit + reversed breath, under 2 s, no long tail. |
| `jumpscares/jumpscare-observer.mp3` | "SIGNAL INTERRUPTED" | Digital tearing / signal drop, under 2 s. |

---

## Suggested build order

1. **6 scene backgrounds in use** (`main-office`, `corridor`, `archive`,
   `server-room`, `restricted-floor`, `red-door`) — biggest visible change.
2. **4 voices you hear most**: `narration.png`, `employee-428.png`,
   `observer.png`, `caller.png`.
3. **19 evidence cards** — the EVIDENCE panel is the game's main reward.
4. **2 jumpscare stingers + 2 UI clicks** — cheapest audio impact.
5. **Remaining portraits** (16), then **decision thumbnails** (58), then
   **investigation thumbnails** (36) — smallest on screen, do them last.
6. **Horror scene variants** (7) and the 7 **ambience loops** as polish.

## Not needed

- No logo, title-screen, favicon or OG image is read by the game.
- No ending artwork is wired up — endings are text-only screens.
- No texture, font or icon atlas; the UI is drawn in CSS.
- `outside` scene and ambience exist in the manifest but no current scene
  uses that location; skip them unless you want them ready.

## Checking your work

Open the game and look for the dashed frames: each one prints the exact
file name it wants. When a file lands in the right folder with the right
name, the picture replaces the frame with no layout shift. If a name is
wrong, the frame stays and the browser console shows a 404 for the path —
that 404 is the fastest way to find a typo.
