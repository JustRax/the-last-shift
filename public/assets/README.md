# Game assets

Drop your own files here. Every file is optional: if one is missing the
game falls back to the CSS-drawn scene, hides the portrait, or stays
silent. No code changes are needed for the names below.

All paths are declared in [`data/assets.ts`](../../data/assets.ts).

```
public/assets/
├── scenes/
├── portraits/
├── evidence/
├── decisions/
├── interactions/
└── audio/
    ├── ambient/
    ├── sfx/
    └── jumpscares/
```

Missing files are never invisible: the game draws a dashed placeholder
frame that names the file it is waiting for, on phone and desktop alike.
So the layout you see now is the layout you get once the art lands.

## Scenes

16:9 pixel art, `.png` (the scene covers the viewport, so extra height is
cropped). `normal-*` is used from horror level 0–2; `horror-*` replaces it
from horror level 3 onward.

| Location         | Calm                            | Distorted                            |
| ---------------- | ------------------------------- | ------------------------------------ |
| Main office      | `normal-main-office.png`        | `horror-main-office.png`             |
| Corridor         | `normal-corridor.png`           | `horror-corridor.png`                |
| Archive          | `normal-archive.png`            | `horror-archive.png`                 |
| Server room      | `normal-server-room.png`        | `horror-server-room.png`             |
| Restricted floor | `normal-restricted-floor.png`   | `horror-restricted-floor.png`        |
| Red door         | `normal-red-door.png`           | `horror-red-door.png`                |
| Outside          | `normal-outside.png`            | `horror-outside.png`                 |

## Character portraits

Shown beside the dialogue text. Square-ish art (about 4:5) works best;
the image is cropped to fit.

| Speaker / variant        | File                         |
| ------------------------ | ---------------------------- |
| Narration (the narrator) | `narration.png`              |
| Player (`YOU`)           | `you.png`                    |
| System messages          | `system.png`                 |
| Terminal                 | `terminal.png`               |
| Keypad                   | `keypad.png`                 |
| Note                     | `note.png`                   |
| Handwriting              | `handwriting.png`            |
| Log                      | `log.png`                    |
| Recording                | `recording.png`              |
| Memo 06 / Memo 07        | `memo-06.png`, `memo-07.png` |
| Recall memo              | `recall-memo.png`            |
| Caller                   | `caller.png`                 |
| Manager                  | `manager.png`                |
| Observer                 | `observer.png`               |
| Corrupted voice          | `corrupt.png`                |
| Voices                   | `voices.png`                 |
| Employee #427            | `employee-427.png`           |
| Employee #428            | `employee-428.png`           |
| Previous #427            | `previous-427.png`           |

A dialogue line can also point at its own portrait in scenario data:

```ts
{ speaker: "OBSERVER", text: "...", portrait: "observer" }
// or an explicit path
{ speaker: "OBSERVER", text: "...", portrait: "/assets/portraits/custom.png" }
```

New speakers can be mapped in `portraitFiles` inside `data/assets.ts`.
`you`, `player` and `me` already point at `you.png` and the `428` variant
at `employee-428.png`.

## Evidence, decisions and investigation art

Every evidence card, decision row and investigation chip reserves a
thumbnail. The file name is derived from the id, so no data change is
needed — the placeholder in the slot shows the exact name.

| Slot              | Path                                 | Shown as                |
| ----------------- | ------------------------------------ | ----------------------- |
| Evidence card     | `evidence/<clue id>.png`             | 80×80, `EVIDENCE` + id  |
| Decision row      | `decisions/<choice id>.png`          | 62×42 / 80×48           |
| Investigation     | `interactions/<interaction id>.png`  | 78×38                   |

See [`ASSET-BRIEF.md`](../../ASSET-BRIEF.md) for the full list of every
file the game expects, with art direction for each one.

Ids come from `data/clues.ts` and `data/scenarios/*.ts`, for example
`evidence/id-card.png`, `decisions/chapter-00-exit-desk.png` or
`interactions/chapter-00-terminal`. Any card can also override its file
with an `image` field (`"custom"` → `custom.png`, or a `/assets/...`
path). Square art works best; images are cropped to fill the frame.

## Audio

`.mp3`. Ambient loops are faded in and out between scenes.

| What                | File                                     |
| ------------------- | ---------------------------------------- |
| Ambience, per scene | `audio/ambient/main-office.mp3`          |
|                     | `audio/ambient/corridor.mp3`             |
|                     | `audio/ambient/archive.mp3`              |
|                     | `audio/ambient/server-room.mp3`          |
|                     | `audio/ambient/restricted-floor.mp3`     |
|                     | `audio/ambient/red-door.mp3`             |
|                     | `audio/ambient/outside.mp3`              |
| Click / choice      | `audio/sfx/ui-click.mp3`                 |
| Continue dialogue   | `audio/sfx/ui-advance.mp3`               |
| Jumpscares          | `audio/jumpscares/jumpscare-reflection.mp3` |
|                     | `audio/jumpscares/jumpscare-observer.mp3`   |

Keep loops seamless and files small (roughly under 1 MB each). Audio only
starts after the player interacts with the page, per browser autoplay rules.

## Settings

The **Audio** section in Settings controls a sound on/off switch and a
master volume (shared by ambience and effects). Jumpscare stingers also
play at reduced volume while **Reduce flashing** or **Reduce motion** is
enabled.
