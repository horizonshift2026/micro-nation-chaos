# Porting *Micro-Nation Chaos* to Godot 4

Because all core simulation logic in `src/core/GameState.js` has **zero DOM, window, or browser dependencies** and all 141 events compile into a single strictly validated JSON array (`data/events.json`), porting this prototype to **Godot 4 (GDScript)** is a direct 1:1 translation.

---

## 1. Recommended Godot 4 Project Layout

```text
res://
├── data/
│   └── events.json                 # Copied directly from this repo's compiled data/events.json
├── autoload/
│   ├── GameState.gd                # 1:1 port of src/core/GameState.js
│   └── SaveManager.gd              # 1:1 port of src/core/StorageManager.js (writes to user://save.json)
├── scenes/
│   ├── Main.tscn                   # Root 390x844 mobile portrait Control (stretch mode: canvas_items)
│   ├── TitleScreen.tscn
│   ├── FlagDesigner.tscn
│   ├── CabinetSelect.tscn
│   ├── GameHUD.tscn
│   ├── SwipeCard.tscn              # Control with _gui_input() pointer drag + Tween fly-off
│   └── NewspaperEnding.tscn
└── assets/
    └── svg/                        # Export inline SVGs from FlagRenderer.js & AvatarRenderer.js
```

> **Viewport Setting:** In **Project Settings → Display → Window**, set `Viewport Width = 390`, `Viewport Height = 844`, `Stretch Mode = canvas_items`, and `Aspect = keep_width` (or `expand`) for native portrait mobile scaling.

---

## 2. Importing `data/events.json` in Godot 4

Copy the compiled `data/events.json` (generated via `node scripts/buildEvents.js`) into `res://data/events.json`. Load and index it cleanly at startup:

```gdscript
# res://autoload/EventLoader.gd (or inside GameState.gd)
extends Node

var events: Array = []
var event_by_id: Dictionary = {}
var chain_target_ids: Dictionary = {}

func load_events(path: String = "res://data/events.json") -> void:
    assert(FileAccess.file_exists(path), "Missing compiled events file: %s" % path)
    var raw := FileAccess.get_file_as_string(path)
    var parsed = JSON.parse_string(raw)
    assert(parsed is Array and parsed.size() >= 140, "Invalid events.json payload")

    events = parsed
    event_by_id.clear()
    chain_target_ids.clear()

    for ev in events:
        event_by_id[ev["id"]] = ev
        var left_unlock = ev["leftChoice"]["unlockEventId"]
        var right_unlock = ev["rightChoice"]["unlockEventId"]
        if left_unlock != null:
            chain_target_ids[left_unlock] = true
        if right_unlock != null:
            chain_target_ids[right_unlock] = true
```

---

## 3. Porting `src/core/GameState.js` → `GameState.gd`

Register `GameState.gd` as an **Autoload** singleton so every UI scene reacts via signals rather than tight coupling:

```gdscript
extends Node

signal state_changed(snapshot: Dictionary)
signal event_drawn(event_data: Dictionary)
signal rival_banner_triggered(banner: Dictionary)
signal game_ended(ending: Dictionary)

const CORE_METERS := ["treasury", "citizens", "clout", "chaos"]
const RIVAL_IDS := ["petoria", "turnip", "neutralia"]

var nation_name: String = "The Democratic Republic of Snackistan"
var motto: String = "In Vibes We Trust"
var flag_config: Dictionary = {"layout": "horizontal", "primary": "#D62828", "secondary": "#F4A21D", "emblem": "chicken"}
var ministers: Array[String] = []

var meters: Dictionary = {"treasury": 50, "citizens": 50, "clout": 50, "chaos": 50}
var rivals: Dictionary = {"petoria": 50, "turnip": 50, "neutralia": 50}
var rival_cooldowns: Dictionary = {"petoria": 0, "turnip": 0, "neutralia": 0}

var turn: int = 1
var max_turns: int = 40
var endless_mode: bool = false
var seen_event_ids: Dictionary = {}
var flags: Dictionary = {}
var pending_chain_queue: Array[Dictionary] = []
var current_event: Dictionary = {}
var glitched_meter: String = ""

func has_minister(id: String) -> bool:
    return ministers.has(id)

func compute_adjusted_effects(choice: Dictionary) -> Dictionary:
    var effects: Dictionary = choice["effects"].duplicate()
    var rival_effects: Dictionary = choice["rivalEffects"].duplicate()

    if has_minister("vibes") and effects["citizens"] < 0:
        effects["citizens"] = int(round(effects["citizens"] * 0.8))

    if has_minister("crypto"):
        var risky: bool = effects["treasury"] > 0 and (
            effects["chaos"] >= 5 or effects["citizens"] < 0 or effects["clout"] < 0 or effects["treasury"] >= 10
        )
        if risky:
            effects["treasury"] = int(round(effects["treasury"] * 1.5))
        elif effects["treasury"] < 0:
            effects["treasury"] *= 2

    if has_minister("petty"):
        if effects["clout"] > 0:
            effects["clout"] *= 2
        for r in RIVAL_IDS:
            if rival_effects[r] < 0:
                rival_effects[r] *= 2

    if has_minister("ductTape"):
        for m in CORE_METERS:
            if effects[m] < 0:
                effects[m] = min(0, effects[m] + 2)

    var passive_chaos := 2 if has_minister("vibes") else 0
    effects["chaos"] += passive_chaos
    return {"effects": effects, "rivalEffects": rival_effects}
```

### Story-Chain Follow-Ups (2–4 Turn Priority Queue)

When a choice specifies `unlockEventId`:

```gdscript
var unlock_id = choice["unlockEventId"]
if unlock_id != null and not seen_event_ids.has(unlock_id):
    var delay := randi_range(2, 4)
    pending_chain_queue.append({
        "eventId": unlock_id,
        "dueTurn": turn + delay
    })
```

Inside `draw_next_event()`, check `pending_chain_queue` first for any entry with `turn >= entry["dueTurn"]`, pop it, mark `seen_event_ids[id] = true`, and emit `event_drawn`.

---

## 4. Mapping UI, Swipe Physics & Persistence

| Web Prototype Module | Godot 4 Equivalent |
| :--- | :--- |
| `src/ui/CardSwipeController.js` | `Control` node overriding `_gui_input(event)` for `InputEventScreenDrag` / `InputEventMouseMotion`; update `rotation_degrees = clamp(dx * 0.06, -18, 18)` and finish commits with `create_tween()`. |
| `src/ui/FlagRenderer.js` | A reusable `FlagView.tscn` `Control` using `ColorRect` / `Polygon2D` layers for the 4 layouts (`horizontal`, `vertical`, `diagonal`, `nordic`) plus a centered `TextureRect` loading the 6 emblem SVGs (Godot 4 imports `.svg` natively via ThorVG). |
| `src/ui/AvatarRenderer.js` | Export each character SVG to `res://assets/svg/avatars/<avatarType>.svg` and bind `TextureRect.texture = load(...)`. |
| `src/ui/SoundEngine.js` | Replace procedural Web Audio tones with `AudioStreamPlayer` nodes or `AudioStreamGenerator` for retro synth SFX. |
| `src/core/StorageManager.js` | Save the exact same JSON schema (`discoveredEventIds`, `runsPlayed`, `runsSurvived`, `unlockedAchievements`) to `user://micro_nation_save.json` via `FileAccess.open(..., FileAccess.WRITE)`. |

---

## 5. Keeping Decks in Sync

Author new comedic cards in `src/decks/*.js`, run `node scripts/buildEvents.js` to validate schema integrity and regenerate `data/events.json`, then copy `data/events.json` straight into `res://data/events.json`—no Godot scene changes required.
