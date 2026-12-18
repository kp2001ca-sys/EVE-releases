<p align="center">
  <img src="../assets/logo.png" alt="EVE logo" width="160" />
</p>

<h1 align="center">EVE User Guide</h1>

<p align="center"><strong>Everything EVE is, everything it can do, and exactly how to use it.</strong></p>

---

## Contents

- [Part 1 — Getting Started](#part-1--getting-started)
- [Part 2 — The Four Display Modes](#part-2--the-four-display-modes)
- [Part 3 — The HUD](#part-3--the-hud)
- [Part 4 — Talking to EVE](#part-4--talking-to-eve)
- [Part 5 — Everything EVE Can Do](#part-5--everything-eve-can-do)
- [Part 6 — Safety & Control](#part-6--safety--control)
- [Part 7 — Advanced](#part-7--advanced)
- [Part 8 — Reference](#part-8--reference)

---

# Part 1 — Getting Started

## 1.1 What is EVE?

EVE is an AI assistant that lives **on your Windows desktop**. You talk to it (or type), and it can answer questions, *and* actually do things on your PC: open apps and websites, find and edit files, read your screen, point at and click buttons with its own on-screen pointer, manage reminders and your calendar, check email, play music, generate images, and more.

It shows up as a futuristic **HUD** (heads-up display) on your desktop, or as a small **notch** at the top of your screen, depending on the mode you pick.

```mermaid
flowchart LR
    You["You speak or type"] --> Ears["EVE listens<br/>(wake word, mic, or text box)"]
    Ears --> Brain["AI brain<br/>(Gemini cloud or local Ollama)"]
    Brain --> Talk["EVE answers out loud"]
    Brain --> Tools["EVE uses tools<br/>(apps, files, screen, pointer, calendar...)"]
    Tools --> Safety{"Risky action?"}
    Safety -- "Yes" --> Ask["Approval popup"]
    Safety -- "No" --> Do["Action happens"]
    Ask --> Do
```

## 1.2 Requirements

- Windows 10 or 11, 64-bit
- A microphone (for voice) and speakers
- Internet for the Gemini AI brain, web search, weather and email. EVE can also run **fully offline** with a local AI (see 1.5).

## 1.3 Install

1. Go to **https://github.com/kp2001ca-sys/EVE-releases/releases/latest**.
2. Download **`EVE-Setup-<version>.exe`**.
3. Run it. If Windows shows **"Windows protected your PC"** (SmartScreen), click **More info → Run anyway**. This appears because the installer isn't code-signed; it's expected.
4. Choose where to install and finish. EVE starts automatically.

## 1.4 First launch

You'll see EVE's HUD and its icon in the **system tray** (bottom-right, near the clock).

To open settings: click **`▼ VISOR` → `⚙ CONFIG`**, or right-click the tray icon → **Settings…**.

## 1.5 First-time setup (do these once)

| Step | Where | What to do |
|---|---|---|
| **1. Give EVE a brain** | Config → AI | **Option A — Gemini (cloud, smartest):** click **GET FREE KEY ↗** (Google AI Studio), paste the key into the **Gemini Neural Core** box and click **SAVE KEY**. The badge changes to **KEY SAVED (ENCRYPTED)**. Pick a model or click a preset (e.g. `gemini-flash-lite-latest`). **Option B — Local (offline, private):** install [Ollama](https://ollama.com), then set **AI Provider** to *Local* and pick a model: `qwen2.5:3b` (recommended), `llama3.2:1b` (fastest) or `qwen2.5:1.5b` (light). |
| **2. Offline voice** | Config → Offline Voice (STT) | Pick **Parakeet V3** (~470 MB, fast) or **Whisper Base EN** (~150 MB, lightweight) and click **⬇ DOWNLOAD**. This enables offline speech recognition and global dictation. |
| **3. Your location** | Config → Location | Search your city and pick it. Choose **°C or °F**. Used for weather and the daily briefing. |
| **4. Name your assistant** | Config → Assistant Name | Default is "EVE". This is also the **wake word** ("Hey EVE"). |

## 1.6 Automatic updates

EVE checks for a new version each time it starts. If one exists, it **downloads quietly in the background**. When ready, the tray menu shows **"Update ready (x.y.z) — Restart to update"**. Click it to install now, or ignore it and the update installs the next time you quit EVE. No nagging; if you're offline, it just tries again next launch.

## 1.7 The tray icon menu

Right-click the EVE tray icon:

| Item | What it does |
|---|---|
| **Settings…** | Opens the Config window |
| **Start with Windows** | Launch EVE automatically when you log in |
| **Test EVE Pointer** | Makes EVE's pointer fly around so you can see it works |
| **Update ready — Restart to update** | Only appears when an update is downloaded |
| **Reload HUD** | Refreshes the HUD if something looks stuck |
| **Open DevTools** | For troubleshooting only |
| **Quit** | Closes EVE completely |

---

# Part 2 — The Four Display Modes

EVE can sit on your desktop in four different ways.

| Mode | Looks like | Click-through? | Best for |
|---|---|---|---|
| **Wallpaper Layer** | HUD drawn *behind* your windows, like a live wallpaper | Windows cover it | Ambient info without distraction |
| **Full HUD Pin** | Whole HUD *on top* of everything | Yes — clicks pass through empty areas | Actively using EVE |
| **Notch Mode** (`PIN ONLY EVE`) | A small hardware-style notch at the top of the screen with expressive eyes | Yes | Always-there companion that stays out of the way |
| **Focus Mode** | Just EVE's orb, nothing else | Yes | Minimal, distraction-free |

**Switching modes**

- **`Ctrl + Alt + H`** — toggle between pinned (HUD/Notch) and Wallpaper Layer.
- **`Ctrl + Alt + G`** — pin EVE and jump to the "Ask" text box.
- Config → **Pin EVE Only** — makes pinning use Notch Mode instead of the full HUD.

EVE never steals focus from the app you're working in when it changes layers.

## 2.1 Notch Mode extras

- **Expressive eyes** react while EVE listens, thinks and talks.
- **Media controls** for whatever is playing.
- **Drag-and-drop file reading:** drop a file onto the notch and ask about it.
- **Cinema Nap** (Config → **CINEMA NAP**): the notch tucks away during video playback (YouTube, Netflix, VLC…) and springs back with a spark burst the moment you move the mouse. Music apps never trigger it.
- **Liquid Portal** animation when the notch opens and closes.

## 2.2 Focus Mode orb styles

Config → **Focus Orb (Fullscreen)** lets you pick both **Style** and **Form** (changes apply instantly while focused):
- **Style:** **Particle Matrix** (flying silver dots, default) or **Obsidian Ferrofluid** (glossy liquid metal)
- **Form:** e.g. **Spiky Ferrofluid Crown** and other orb shapes

---

# Part 3 — The HUD

| Element | What it shows / does |
|---|---|
| **3D particle orb** | EVE's "face". Reacts to listening, thinking and speaking |
| **System telemetry** | Live CPU, RAM and GPU usage |
| **Weather** | Current weather for your saved location |
| **App launcher** | Your pinned apps, one click to open (EVE can also launch these by voice) |
| **Holo shards** | Detachable floating panels (e.g. generated images, answers) |
| **Ask box** | Type to EVE instead of speaking |
| **`▼ VISOR`** | Opens the menu with `⚙ CONFIG` and other options |

**Themes** (Config → theme buttons): **Liquid Glass**, **Overlay**, **Light**, **Dark**.

**Layout editor** (Config → **HUD Layout** → **✥ EDIT LAYOUT**): move and resize every panel and the orb anywhere on the desktop; positions save automatically across restarts. Click **RESET** to restore the default layout.

---

# Part 4 — Talking to EVE

## 4.1 Ways to talk

| Method | How |
|---|---|
| **Wake word** | Turn on Config → **HANDS-FREE WAKE**. Say **"EVE"** or **"Hey EVE"** (or rename EVE using **SET NAME** or the quick chips: Jarvis, Friday, Edith, Nova, Ultron). Runs locally using Windows speech; no audio leaves your PC for the wake word. |
| **Click the orb** | Click EVE's orb to start listening |
| **Type** | Use the Ask box (`Ctrl + Alt + G` jumps there) |
| **Drop a file** | Drop it on the notch/HUD and ask about it |

## 4.2 Live Voice (real-time conversation)

Config → **Live Voice Mode** turns on natural back-and-forth conversation with Gemini (you can interrupt it like a person). Pick a **Live Voice**: Aoede (warm female, default), Kore (crisp, upbeat female), Puck (energetic, playful), Charon (calm, deep male) or Fenrir (bold male).

## 4.3 EVE's speaking voice

When not in Live Voice, EVE speaks with free Microsoft neural voices (no key needed, requires internet; falls back to the built-in Windows voice when offline). Config → **Voice — Neural TTS**: Aria (default), Ava, Jenny, Emma, Andrew, Ryan (British). Drag **Pace** to change speed and click **▶ TEST** to hear it.

## 4.4 Global dictation (type with your voice anywhere)

1. Make sure an offline voice model is downloaded (1.5, step 2) and Config → **Dictation** is on.
2. Click into any app's text field (Word, browser, chat...).
3. Press **`Ctrl + Alt + D`**, speak, press **`Ctrl + Alt + D`** again.
4. Your words are typed/pasted into that field. Fully offline.

## 4.5 Stopping EVE

| Do this | Effect |
|---|---|
| **`Esc`** | Closes settings / denies an approval popup |
| **Double-tap `Esc`** | Stops EVE listening or stops what it's doing |
| **`Ctrl + Alt + Esc`** | **Emergency Abort** — instantly stops the pointer and any automation and releases the mouse/keyboard |

---

# Part 5 — Everything EVE Can Do

For each feature: what it does, things you can say, and whether EVE asks first.
**🔒 = always asks for approval** (even in Full Screen & App Control mode).
**🟡 = asks unless Full Screen & App Control is on.**

## 5.1 Memory & standing instructions

EVE remembers things about you permanently, across restarts.

| Tool | What it does | Try saying |
|---|---|---|
| **save_memory** | Saves facts about you, your work, preferences | "Remember I work at Acme as a designer." |
| **search_memory** | Looks up what it knows | "What do you remember about my projects?" |
| **forget_memory** | Deletes a wrong/outdated fact | "Forget that I live in Boston." |
| **save_instruction** | A rule EVE always follows | "Always open websites in Chrome." · "Call me Boss." |
| **list_instructions** | Shows your rules | "What instructions have I given you?" |
| **remove_instruction** | Deletes a rule | "Stop calling me Boss." |

You can also view and add instructions in Config → **Instructions**.

## 5.2 Files & folders

EVE can work with files on any of your drives (except protected system/credential locations — see 6.5).

| Tool | What it does | Try saying | Approval |
|---|---|---|---|
| **search_files** | Finds files/folders by name across all drives | "Find my resume." | — |
| **list_folder** | Lists a folder's contents | "What's in my Downloads?" | — |
| **open_path** | Opens a file/folder/program | "Open my budget spreadsheet." | 🟡 |
| **reveal_in_explorer** | Shows a file highlighted in Explorer | "Show me where that file is." | — |
| **read_file** | Reads a text file | "Read notes.txt on my desktop." | — |
| **write_file** | Creates a new text file (overwriting needs approval) | "Make a file called todo.txt with milk and eggs." | 🔒 for existing files |
| **edit_file** | Changes text inside a file | "In todo.txt replace milk with oat milk." | 🔒 |
| **copy_path** | Copies a file/folder | "Copy report.pdf to my USB drive." | — |
| **move_path** | Moves or renames | "Rename draft.docx to final.docx." | 🔒 |
| **delete_path** | Sends to Recycle Bin (recoverable) | "Delete old-notes.txt." | 🔒 |
| **create_folder** | Makes a new folder | "Create a folder called Taxes 2026 in Documents." | — |

## 5.3 Apps & the web

| Tool | What it does | Try saying |
|---|---|---|
| **find_and_launch_app** | Opens any installed app (Start Menu & Store apps) | "Open Discord." · "Launch Spotify." |
| **list_apps** / **launch_app** | Your pinned HUD apps | "What apps are pinned?" · "Open my notes app." |
| **open_website** | Opens a site in Chrome, Edge or Firefox | "Open YouTube in Edge." · "Go to GitHub." |
| **web_search** | Searches the live web | "What's the weather in Tokyo?" · "Latest iPhone price?" |
| **play_youtube** | Finds and plays a video/song | "Play lofi beats on YouTube." |

## 5.4 Seeing your screen

EVE can look at your screen, read all the text on it and find buttons.

| Tool | What it does | Try saying |
|---|---|---|
| **capture_screen** | Takes a sharp screenshot with numbered markers on clickable things + reads all text | "What's on my screen?" |
| **inspect_screen** | Deeper look: screenshot + every text line + all controls + open windows | "Read this error message for me." |
| **find_ui_element** | Finds a specific button/box/link inside an app | "Find the search bar in Chrome." |
| **get_screen_info** | Your monitors, scaling, cursor position | "How many monitors do I have?" |

It understands multiple monitors and different scaling (e.g. one at 150%, one at 100%), and can find the Windows Start button and taskbar items.

## 5.5 Live screen annotations (pointing things out)

**annotate_screen** draws a highlight **on top of your desktop without clicking anything**. Great for "show me where..." questions and learning new apps.

| Kind | Looks like |
|---|---|
| **box** | A glowing box around something, with a label |
| **arrow** | A smooth curved arrow pointing at it |
| **box + arrow** | Both together (the default for "show me") |
| **mark** | A small marker dot |
| **clear** | Removes all highlights |

Try saying: *"Highlight the Settings button."* · *"Show me where the Save button is."* · *"Point at the Start button."* · *"Clear the highlights."*

Highlights fade on their own after a few seconds and never block your clicks. EVE prefers real buttons over plain text with the same word.

## 5.6 Controlling your screen — the EVE Pointer

EVE has its **own visible pointer**: a glowing knot on a rope that flies from EVE's orb to the target. **Your real mouse stays yours** — EVE clicks without dragging your cursor around, and puts it back if it ever needs to borrow it.

Turn it on with Config → **EVE Pointer**. Set its speed with **Pointer Pace**: Balanced (~400 ms, default), Fast (~200 ms) or Cinematic (~650 ms).

| Tool | What it does | Try saying |
|---|---|---|
| **pointer** | Move, click, double-click, right-click, drag/select, scroll, or a multi-step sequence | "Click the Start button." · "Click the first album." · "Scroll down." · "Double-click the Recycle Bin." |
| **edit_control** | Copy, cut, paste, select all, undo, redo, save | "Select all and copy." · "Undo that." · "Save." |
| **type_text** | Types text into the focused window | "Type: see you at 5." |
| **press_key** | Presses keys/combos | "Press Enter." · "Press Alt+Tab." |
| **window_control** | List, focus, minimize, maximize, restore, close, move, resize, tile, arrange windows (the rope flies to the real buttons) | "Minimize Chrome." · "Put Word on the left and Chrome on the right." · "Close Notepad." |
| **media_control** | Play/pause, next, previous, stop, mute, volume up/down, set volume | "Pause the music." · "Volume to 30%." · "Next song." |
| **read_clipboard** / **write_clipboard** | Read or set clipboard text | "Summarize what I just copied." · "Copy this address to my clipboard." |

How EVE finds a target: it first uses the numbered markers from a screenshot, then Windows' accessibility info, then on-screen text reading, then position. For native Windows apps it can often press a button **without moving any pointer at all**.

Pointer actions ask for approval according to **Pointer Approval** (see 6.2).

## 5.7 Timers & reminders

| Tool | What it does | Try saying |
|---|---|---|
| **set_timer** | Countdown; EVE chimes and speaks when done | "Set a 10 minute timer for pasta." |
| **list_timers** | Running timers | "How long is left on my timer?" |
| **cancel_timer** | Stop one or all | "Cancel the pasta timer." |
| **set_reminder** | Saved reminder that survives restarts; can repeat | "Remind me tomorrow at 8am to take vitamins." · "Remind me in 30 minutes to call Alex." |
| **list_reminders** | Upcoming & overdue reminders | "What are my reminders?" |
| **complete_reminder** | Mark done | "I called Alex." |
| **snooze_reminder** | Push back (default 10 min) | "Snooze that 15 minutes." |
| **delete_reminder** | Remove | "Delete the vitamins reminder." |

Reminders also appear in Config → **Reminders**.

## 5.8 Calendar & daily briefing

| Tool | What it does | Try saying |
|---|---|---|
| **add_calendar_event** | Adds an event (EVE asks for date/time if you didn't say it, and offers a reminder) | "Add a dentist appointment Friday at 3pm." |
| **get_schedule** | Your schedule (local events + synced Google/Outlook calendar) | "What's on today?" · "What's my week look like?" |
| **remove_calendar_event** | Delete a local event | "Remove the dentist appointment." |
| **get_daily_briefing** | Today's events + reminders + emails in one go | "Give me my daily briefing." |

**Sync your Google/Outlook calendar:** copy your calendar's secret **ICS link** (Google Calendar → Settings → your calendar → "Secret address in iCal format") into the **.ics calendar URL** box in Config and click **SYNC**.

## 5.9 Email (Gmail)

**Setup:** in your Google Account create an **App Password** (Security → 2-Step Verification → App passwords). In Config → **Gmail (IMAP + App Password)** enter your Gmail address and the 16-character app password, click **SAVE**, then **TEST**. It shows **GMAIL READY ✓** when connected. The password is encrypted on your PC.

| Tool | What it does | Try saying |
|---|---|---|
| **check_emails** | Searches/summarizes without marking read | "Any new emails?" · "Emails from Sarah this week?" |
| **read_email** | Reads one email in full | "Read the latest email from Amazon." |
| **mark_email_read** | Marks one/matching/all as read | "Mark all unread as read." |

## 5.10 Routines (one command, many actions)

A routine runs several steps in a row: open websites, play YouTube, launch apps, arrange windows, and more.

**Built-in:** **work mode**, **focus mode**, **chill mode**.

| Tool | Try saying | Approval |
|---|---|---|
| **run_routine** | "Start work mode." | 🟡 |
| **save_routine** | "Create a routine called morning: open Gmail, open my calendar, and play the news on YouTube." | — |
| **list_routines** | "What routines do I have?" | — |
| **delete_routine** | "Delete the morning routine." | — |

## 5.11 AI brain switching

**switch_ai_provider** — "Switch to local mode." · "Use Gemini again." Swaps between cloud Gemini and your offline Ollama model on the fly. You can also change it in Config → **AI Provider**, choose the **Gemini Model**, **Local Model**, and the Ollama address.

## 5.12 Image generation

**generate_image** — "Generate a wallpaper of a neon city at night." · "Draw a cat astronaut, 16:9." The image is created in the background and appears on the HUD when done.

Config options:
| Setting | Choices |
|---|---|
| **Image Provider** | Auto (tries each in order) · Cloudflare AI (FLUX) · AI Horde (free) · HF Space (preset) |
| **Aspect Ratio** | 1:1, 16:9, 9:16, 4:3, 3:4 |
| **HF Space preset / Horde model / Cloudflare model / LoRA** | Fine-tune which model and style is used |
| **Keys** | Hugging Face token, AI Horde key, Cloudflare Account ID + API token (all optional; encrypted) |

---

# Part 6 — Safety & Control

## 6.1 Approval popups

When EVE wants to do something that matters, it shows an approval popup describing exactly what it will do. Click **Allow** or **Deny** (or press `Esc` to deny).

## 6.2 Pointer Approval

Config → **Pointer Approval**:
- **Ask once + Allow 2 Min** *(recommended)* — approve once and EVE can click freely for the next 2 minutes.
- **Confirm Every Action** — asks before every click.

## 6.3 Full Screen & App Control

Config → **Full Screen & App Control** (off by default). When on, EVE **controls your screen and opens apps without asking**: clicks, typing, keys, windows, opening files/apps/websites, routines.

It **still always asks** before anything that **modifies, creates or deletes** something, or touches sensitive data: editing/overwriting files, moving/renaming, deleting, and other sensitive actions (🔒 in Part 5).

## 6.4 Proactive watchdog

Config → **Proactive System Watchdog (Battery / RAM / CPU / Events)** lets EVE speak up on its own when your battery is low, RAM or CPU usage is high, or an event is coming up, instead of only responding when asked.

## 6.5 What EVE can never touch

EVE blocks access to system and credential locations, including `System32`, the Startup folder, `.ssh`, `.aws`, `.env` files, browser password stores and its own config file. Links it can open are limited to safe types.

## 6.6 Privacy

- API keys, tokens and email passwords are **encrypted with Windows DPAPI** (tied to your Windows account). If encryption isn't available, EVE refuses to save them in plain text.
- The wake word and offline dictation run **entirely on your PC**.
- With **Local AI** (Ollama), your conversations never leave your PC.
- No typing is recorded in the background.

## 6.7 Emergency Abort

**`Ctrl + Alt + Esc`** — stops everything immediately and releases the mouse and keyboard. Use it any time EVE does something you didn't expect.

---

# Part 7 — Advanced

## 7.1 Touch Bridge & local MCP server

Config → **Touch Bridge** (off by default) lets **other AI tools on your PC** (like coding assistants that support MCP) use EVE's eyes: observe the screen, locate elements and draw annotations. It only listens on your own PC (loopback), and can't click or type for those tools.

To connect an MCP-capable app, point it at EVE's bundled server: `<EVE install folder>\resources\app.asar.unpacked\src\mcp\server.js`, run with Node.js.

## 7.2 Automation rules

Config → **Automations — Trigger / Action** lets you run an action automatically whenever a specific app opens:
1. Enter the **App** name (e.g. `chrome`, `spotify`).
2. Choose the action (e.g. **THEN OPEN SITE**), enter the **URL** (e.g. `https://youtube.com/`), and pick the **Browser** (or Default).
3. Click **SAVE RULE**.

## 7.3 Launch at login

Config → **Launch at Login** or tray → **Start with Windows**.

---

# Part 8 — Reference

## 8.1 Every Config setting (top to bottom)

Open with **`▼ VISOR` → `⚙ CONFIG`** (or tray → **Settings…**). Close with **CLOSE ×** or `Esc`.

<p align="center">
  <img src="images/config-window.jpg" alt="Config window — part 1" width="32%" />
  <img src="images/config-window-2.jpg" alt="Config window — part 2" width="32%" />
  <img src="images/config-window-3.png" alt="Config window — part 3" width="32%" />
</p>

| Section | Setting / control | What it does |
|---|---|---|
| **Offline Voice (STT) & Global Dictation** | Model + download/delete button | Parakeet V3 (~470 MB) or Whisper Base EN (~150 MB). Badge shows **READY (OFFLINE)** when installed |
| | Global Dictation Hotkey | Enables `Ctrl+Alt+D` speech-to-text into any app |
| **Gemini Neural Core** | API key box · **SAVE KEY** · **CLEAR** | Stores your Gemini key encrypted (badge: **KEY SAVED (ENCRYPTED)**) |
| | Model · **GET FREE KEY ↗** · Presets | Pick the Gemini model, or click a preset (`gemini-3.5-flash-lite` fastest, `gemini-3.1-flash-lite`, `gemini-flash-lite-latest`) |
| **Voice — Neural TTS** | Voice · Pace slider · **▶ TEST** | EVE's speaking voice and speed (default Aria, 1.0×) |
| **Gemini Live Voice** | On/off · Live Voice | Real-time conversation you can interrupt (Aoede, Kore, Puck, Charon, Fenrir) |
| **Permanent Instructions** | Text box · **+ SAVE** · list | Standing rules EVE always follows |
| **Proactive System Watchdog** | On/off | Spoken alerts for battery, RAM, CPU and events |
| | .ics calendar URL · **SYNC** | Sync your Google/Outlook calendar |
| **Gmail (IMAP + App Password)** | Address · App Password · **SAVE** · **TEST** | Email access (shows **GMAIL READY ✓**) |
| **Reminders** | List | Your saved reminders |
| **HUD Layout** | **✥ EDIT LAYOUT** · **RESET** | Move and resize every panel and the orb anywhere; saved automatically. Reset restores the default |
| **Focus Orb (Fullscreen)** | Style · Form | Orb look in Focus Mode (e.g. Particle Matrix + Spiky Ferrofluid Crown). Changes apply instantly |
| **Voice Wake Word & Assistant Name** | Name · **SET NAME** · name chips · **HANDS-FREE WAKE** | Rename EVE (quick picks: Jarvis, Friday, Edith, Nova, Ultron). The name is the wake word. Hands-free wake turns listening for it on/off |
| **Atmospheric Telemetry** | °C / °F · city search · **SEARCH** | Weather units and location |
| **Desktop Integration** | Start EVE automatically with Windows | Launch at login |
| | PIN ONLY EVE | Pinning turns EVE into the top-screen Notch Pet instead of the full HUD |
| | CINEMA NAP | Notch hides during video (YouTube, Netflix, VLC…) and springs back when you move the mouse. Music apps never trigger it |
| | **QUIT HUD** | Closes EVE |
| **HUD Surface Theme** | Overlay · Dark · Light · Liquid Glass | HUD appearance |
| **AI Engine (voice-switchable)** | Provider · Local model | Cloud — Gemini or Local (Ollama: qwen2.5:3b recommended, llama3.2:1b, qwen2.5:1.5b) |
| **Image Generation (background)** | Provider · HF Space preset · Horde model · LoRA · aspect ratio · Cloudflare model | Which service/model creates images (Auto, Cloudflare FLUX, AI Horde, HF Space) and the shape (1:1, 16:9, 9:16, 4:3, 3:4) |
| | HF token **HF** · Horde key **HORDE** · CF Account ID + API token **CF** | Optional keys, saved encrypted (a ✓ shows when set) |
| **EVE Tethered Pointer** | **▶ TEST** | Watch the knot fly around |
| | Show tethered knot pointer | Turns the EVE Pointer on |
| | Full Screen & App Control | Skip approvals for clicks/apps; still asks before modify/delete (**off by default**) |
| | Enable Local MCP Server & Bridge (127.0.0.1:8765) | Touch Bridge for other local AI tools; **restart EVE** after changing (**off by default**) |
| | Pace | Balanced / Fast / Cinematic |
| | Control | Pointer approval: Ask once + Allow 2 Min (recommended) or Confirm Every Action |
| **Automations — Trigger / Action** | App · action · URL · browser · **SAVE RULE** | "When this app opens → open this site" (see 7.2) |
## 8.2 Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + Alt + H` | Toggle pinned (HUD/Notch) ↔ Wallpaper Layer |
| `Ctrl + Alt + G` | Pin EVE and focus the Ask box |
| `Ctrl + Alt + D` | Start/stop global offline dictation |
| `Ctrl + Alt + Esc` | Emergency Abort |
| `Esc` | Close settings / deny approval |
| Double `Esc` | Stop listening / stop current action |

## 8.3 Troubleshooting

| Problem | Fix |
|---|---|
| SmartScreen blocks the installer | **More info → Run anyway** |
| EVE doesn't hear me | Check Windows mic permissions (Settings → Privacy → Microphone) and that the right mic is the Windows default |
| Wake word doesn't trigger | Turn on **Voice Wake**; say the name clearly; check the Assistant Name |
| Dictation does nothing | Download an Offline Voice model and enable **Dictation** |
| "No API key" / AI not answering | Add a Gemini key, or switch to Local and make sure Ollama is running with the chosen model |
| Clicks don't register | Make sure **EVE Pointer** is on; try saying the button's exact visible name; approve the pointer popup; if the app runs as administrator, run EVE as administrator too |
| Highlight lands on the wrong thing | Say a more specific name ("the Settings *button* in the top right") |
| Update not arriving | Restart EVE (it checks on startup). Installs older than 1.2.6 need one manual install of the latest version |
| Email won't connect | Use a Google **App Password**, not your normal password; 2-Step Verification must be on |
| HUD looks frozen | Tray → **Reload HUD** |
| Something unexpected is happening | **`Ctrl + Alt + Esc`** |

## 8.4 FAQ

**Is EVE free?** Yes. Gemini has a free tier; Ollama is free and offline.

**Does EVE record me all the time?** No. The wake word listens locally on your PC; audio is only sent to the AI after you activate EVE (and never, if you use Local AI).

**Can EVE delete my files without asking?** No. Deleting, moving, renaming and editing always ask, even in Full Screen & App Control mode. Deleted files go to the Recycle Bin.

**Will EVE move my mouse while I'm using it?** No. EVE uses its own pointer and leaves yours alone.

**Where is my data stored?** On your PC, in your Windows user profile. Secrets are encrypted.

---

## For developers

- Source: private repo `kp2001ca-sys/EVE`; installers: `kp2001ca-sys/EVE-releases`.
- Main process: `src/main/` (tools in `tools.js`, settings in `config.js`). HUD: `src/renderer/index.html`. Pointer overlay: `src/pointer/`. MCP server: `src/mcp/server.js`.
- Release: bump `version` in `package.json`, push a `v*` tag; GitHub Actions builds and publishes to `EVE-releases`, and installed copies auto-update.
