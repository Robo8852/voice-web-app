# PRD: VOI Web Application

## Overview
VOI is evolving from a native desktop widget into a high-performance, premium web application. The goal is to provide the same seamless voice-to-text experience but accessible via any modern browser, removing the friction of native installation while maintaining a "widget-like" overlay feel through clever CSS and UX.

## Core Features
1. **Voice Input**: High-quality audio recording via browser MediaDevices API.
2. **AI Transcription**: Integration with OpenAI Whisper (or similar) via a secure backend proxy.
3. **Glassmorphic UI**: Premium, translucent design that feels native and lightweight.
4. **Clipboard Integration**: One-click copy for transcribed text.
5. **Persistence**: User settings (API keys, preferences) stored via local/cloud storage.

## Migration Mapping (How "Claude Magic" Works)
I don't need the actual code in this PRD because I can read your existing files while I build the new ones. Here is the conceptual map I'll follow:

| Tauri/Svelte Feature | Web App (Next.js) Equivalent |
| :--- | :--- |
| `src-tauri/src/lib.rs` (Commands) | `src/app/actions.ts` (Server Actions) |
| `App.svelte` (`$state`) | `src/hooks/use-voi-state.ts` (React Hooks) |
| `src-tauri/src/openai.rs` | `src/lib/openai.ts` (Node.js SDK) |
| `tauri.conf.json` (Width/Height) | `src/components/voi-container.tsx` (CSS Layout) |
| `src/app.css` (Glassmorphism) | Tailwind Config + Glassmorphism Utilities |

## Technical Recommendation: Next.js + Tailwind + Shadcn UI
Since you want to move away from the current bugs and aim for a "Premium" web presence, I recommend **Next.js**. 
- **Next.js** gives us built-in "Server Actions" to handle the API keys securely (replacing the Rust backend).
- **Shadcn UI** allows us to build that high-end, glassmorphic look much faster and more reliably than vanilla CSS in Svelte.

## UX/UI Requirements
- **Overlay Aesthetic**: Even as a web app, the central UI should remain compact and centered, using `backdrop-filter: blur()` to create the glassmorphic effect.
- **Micro-animations**: Subtle transitions when recording starts/stops.
- **Responsive**: Full mobile support (which we didn't have with the Tauri app).

## Implementation Strategy
1. **Initialize Next.js**: Create a fresh web project.
2. **Migrate Logic**: Translate the Svelte state management to React/Next.js.
3. **Secure Backend**: Use Next.js API routes to replace the `src-tauri` Rust commands.
