<p align="center">
  <img src="assets/logo.png" alt="EVE Desktop HUD Logo" width="180" />
</p>

<h1 align="center">EVE Desktop HUD Overlay</h1>

<p align="center">
  <strong>AI-Powered Windows Desktop HUD, Top-Screen Notch Pet, Offline Voice &amp; Global Dictation Companion</strong>
</p>

<p align="center">
  <a href="https://github.com/kp2001ca-sys/EVE-releases/releases/latest">
    <img src="https://img.shields.io/badge/Download_for_Windows-EVE_Installer-00d8ff?style=for-the-badge&logo=windows&logoColor=white" alt="Download EVE for Windows" />
  </a>
</p>

---

> 🌐 **Website:** **[kp2001ca-sys.github.io/EVE-releases](https://kp2001ca-sys.github.io/EVE-releases/)** — interactive 3D showcase, 57-tool explorer & direct download.

> 📖 **New to EVE?** Read the full **[User Guide](docs/USER_GUIDE.md)** — every feature explained with examples.

## Quick Install (Windows 10 / 11 x64)

1. Click **[Download for Windows](https://github.com/kp2001ca-sys/EVE-releases/releases/latest)** and download **`EVE-Setup-*.exe`**.
2. Double-click the installer *(for unsigned community releases, if Windows SmartScreen appears, click **More info → Run anyway**)*.
3. Launch **EVE**, click **`▼ VISOR` → `⚙ CONFIG`**, and:
   - Click **⬇ DOWNLOAD** under **Offline Voice (STT)** for instant offline speech & **`Ctrl+Alt+D`** global dictation.
   - Add your **Gemini API key** (encrypted locally with Windows DPAPI) or switch to **Local Ollama** (`qwen2.5:3b`) for 100% offline AI.

---

## Key Features

### 1. Four Spatial Desktop Modes
- **Wallpaper Layer (Unpinned):** Sits behind your open windows like a live interactive desktop widget (`Ctrl+Alt+H` to toggle).
- **Full HUD Overlay (Pinned):** Click-through always-on-top overlay with a 3D particle orb, live CPU/RAM/GPU telemetry, weather, app launcher, detachable holo shards, and 3 themes (**Liquid Glass**, **Overlay**, **Light**).
- **Top-Screen Notch Pet (`PIN ONLY EVE`):** Compact hardware-style top notch with expressive eyes, media controls, drag-and-drop file reading, **Cinema Nap** (auto-hides during video playback), and **Liquid Portal Dissolve** (Three.js particle seam + Anime.js spring) animations.
- **Fullscreen Focus Mode:** Voice-reactive 3D **Particle** or **Ferrofluid** orb (Spiky Crown / Liquid Jelly) for distraction-free conversations (*"Let's talk"* → *"Goodbye"*).

### 2. Built-In Offline Voice (STT) & Global Dictation (`Ctrl+Alt+D`)
- Powered by **`sherpa-onnx-node`** (**Silero VAD** + **Parakeet V3** / **Whisper Base EN**) running fully in-process — zero `ffmpeg`, zero cloud dependency, and zero temp files.
- **One-Click Model Manager:** Download or switch models directly inside **`⚙ CONFIG`** (`%APPDATA%\eve\models\`).
- **Global Dictation Anywhere:** Press **`Ctrl+Alt+D`** in any app (VS Code, Chrome, Discord, Word, Notepad), speak, and press **`Ctrl+Alt+D`** again to transcribe offline and paste directly at your cursor (automatically saving and restoring your prior clipboard).

### 3. Hybrid AI Assistant (Cloud + 100% Local)
- **Google Gemini & Gemini Live Voice (`<1s`):** Real-time voice conversation with barge-in, screen vision, web search, and tool calling.
- **Local Offline Ollama (`qwen2.5:3b`):** Private offline chat plus `<10ms` local fast-actions (volume, mute, media, timers, window tiling, app launch).
- **Wake Word & Neural TTS:** Hands-free *"Hey EVE"* wake word, opt-in double-clap wake, and free Microsoft Edge Neural TTS voices with offline fallback.

### 4. Safe Desktop Automation & Tethered Visual Pointer
- Physics-driven **"knot-on-a-string" visual pointer** that previews and executes clicks, drags, and window management using a 3-stage **Windows UI Automation (UIA) → WinRT OCR → Set-of-Marks** resolver.
- **Operator Approval Gates:** File writes/edits/copies/deletes, path launches, clipboard reads, routines, typing, hotkeys, and closing windows require explicit approval.
- **Emergency Abort:** Press **`Ctrl+Alt+Esc`** anytime to immediately abort automation and release all mouse/keyboard inputs.

### 5. Everyday Productivity & Image Generation
- **Gmail (Native TLS IMAP):** Search by sender, date, or keyword, read emails, and mark as read by voice.
- **Smart Calendar & Persistent Reminders:** 8 event types with guided follow-up questions, HTTPS `.ics` feed support, and disk-persisted reminders that survive laptop shutdowns.
- **Background Image Generation:** Non-blocking top-right progress pill & preview card supporting **Cloudflare Workers AI** (`flux-2-klein-9b`), **Hugging Face Spaces**, **AI Horde** (safe defaults), and **Gemini**.

> For a complete walkthrough of every voice command and setting, see **[EVE-FEATURES-GUIDE.md](EVE-FEATURES-GUIDE.md)**.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| **`Ctrl + Alt + H`** | Toggle Pinned HUD / Notch Mode ↔ Wallpaper Layer |
| **`Ctrl + Alt + G`** | Pin EVE and focus Ask input |
| **`Ctrl + Alt + D`** | Start / Stop **Global Offline Dictation** (paste into any app) |
| **`Ctrl + Alt + Esc`** | **Emergency Abort** (stops pointer/automation & releases inputs) |
| **`Esc`** / **Double-`Esc`** | Close Settings / Deny Approval / Stop voice listening |

---

## Security & Privacy

EVE is hardened for safe desktop use:
- **Electron Security Fuses:** Packaged builds flip `RunAsNode=false`, `EnableNodeOptionsEnvironmentVariable=false`, `EnableNodeCliInspectArguments=false`, `EnableCookieEncryption=true`, `EnableEmbeddedAsarIntegrityValidation=true`, and `OnlyLoadAppFromAsar=true`.
- **Fail-Closed Credential Encryption:** API keys and Gmail App Passwords are encrypted via Windows DPAPI (`safeStorage`); plaintext fallback is refused.
- **Sandboxed File & URI Access:** System/credential paths (`System32`, `Startup`, `.ssh`, `.aws`, `.env`, `hud-config.json`, browser secret stores) are blocked, external URIs are allowlisted, and `touch-bridge` is disabled by default.
- **Zero Background Keylogging:** Cross-app typing cadence telemetry is opt-in (`false` by default).

See **[SECURITY.md](SECURITY.md)** and **[PRIVACY.md](PRIVACY.md)** for full details.

---

## Updates

EVE updates itself. When a new version is published here, it downloads in the background and the tray menu shows **Update ready — Restart to update**.

## Support

This repository hosts official installers only. The source code is private.

© Krupesh. All rights reserved.
