# VOI Desktop App

A cross-platform desktop application for voice-to-text transcription using OpenAI's Whisper API.

---

## Overview

GUI version of the VOI CLI tool. Built with Tauri for lightweight, native binaries.

---

## Tech Stack

| Component | Choice | Reason |
|-----------|--------|--------|
| Framework | Tauri | Lightweight, Rust backend, cross-platform |
| Frontend | HTML/CSS/JS | Simple UI needs |
| Audio | cpal (Rust) | Native audio capture |
| API | OpenAI Whisper | Transcription |

---

## Platform Packaging

| Platform | Format | Notes |
|----------|--------|-------|
| Linux (Debian/Ubuntu) | `.deb` | Primary target |
| Linux (Universal) | `.AppImage` | Portable option |
| Windows | `.msi` | TBD |
| macOS | `.dmg` | TBD |

Tauri compiles to native binaries for all platforms from one codebase.

---

## User Interface

```
┌─────────────────────────────────────┐
│         VOI - Voice to Text         │
├─────────────────────────────────────┤
│                                     │
│            [ 🎙 Record ]            │
│                                     │
│         Status: Ready               │
│                                     │
├─────────────────────────────────────┤
│  ┌───────────────────────────────┐  │
│  │                               │  │
│  │    Transcribed text here     │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│            [ 📋 Copy ]              │
│                                     │
└─────────────────────────────────────┘
```

---

## App States

1. **Ready** — Waiting for user to click Record
2. **Recording** — Capturing audio, button shows Stop
3. **Transcribing** — Sending to Whisper, spinner visible
4. **Complete** — Text displayed, Copy enabled
5. **Error** — Message shown, retry available

---

## MVP Features (v1.0)

- [ ] Record from default microphone
- [ ] Stop recording manually
- [ ] Send audio to Whisper API
- [ ] Display transcribed text
- [ ] Copy to clipboard
- [ ] Settings: API key input/storage

---

## Future Features (v2.0+)

- [ ] Timed recording
- [ ] Recording history
- [ ] Language selection
- [ ] Global hotkey
- [ ] System tray mode
- [ ] Waveform visualization

---

## Configuration

First run prompts for API key. Stored securely:

| Platform | Location |
|----------|----------|
| Linux | `~/.config/voi/config.json` |
| Windows | `%APPDATA%\voi\config.json` |
| macOS | `~/Library/Application Support/voi/config.json` |

---

## Open Questions

- [ ] Windows/macOS build pipeline (GitHub Actions?)
- [ ] Code signing requirements?
- [ ] Auto-update mechanism?

---

## References

- [Tauri Docs](https://tauri.app/)
- [OpenAI Whisper API](https://platform.openai.com/docs/guides/speech-to-text)
- Original CLI: `~/.local/bin/voi`
