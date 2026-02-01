# GUI PRD: VOI Desktop App

## 1. Vision & Design Philosophy
The VOI app should feel like a premium, native utility. It should be "invisible" when not needed but delightful and efficient when in use. The design will follow a **Modern Minimalist** aesthetic with **Glassmorphism** influences, focusing on clarity, focus, and fluid motion.

### Core Principles:
- **Clarity over Clutter**: Only the most essential elements are visible.
- **Micro-Interactions**: Subtle animations provide feedback for every action.
- **Continuity**: Smooth transitions between app states (Ready, Recording, Transcribing, Complete).
- **Premium Feel**: High-quality typography, curated color palette, and subtle gradients.

---

## 2. Visual Identity (Design System)

### 2.1 Color Palette
We will use a sleek **Dark Mode** as the default (and initial) experience.
- **Surface (Background)**: `#0F172A` (Slate 900) with a 70% opacity glass effect.
- **Primary (Action)**: `linear-gradient(135deg, #6366F1, #A855F7)` (Indigo to Purple).
- **Secondary (Recording State)**: `linear-gradient(135deg, #EF4444, #F97316)` (Red to Orange).
- **Text (Primary)**: `#F8FAFC` (Slate 50).
- **Text (Secondary)**: `#94A3B8` (Slate 400).
- **Accent/Success**: `#10B981` (Emerald 500).

### 2.2 Typography
- **Primary Font**: `Inter` or `Geist` (Modern sans-serif).
- **Header**: 18px, Semi-bold.
- **Body/Transcript**: 16px, Regular, 1.6 line-height.
- **Button Labels**: 14px, Medium, All-caps for hierarchy.

### 2.3 UI Components
- **Buttons**: Rounded (full radius or 12px), subtle drop shadow, scale-up on hover.
- **Containers**: Glassmorphic panels with `backdrop-filter: blur(12px)` and a 1px border of `rgba(255,255,255,0.1)`.
- **Icons**: Lucide or Heroicons (Outline style).

---

## 3. Screen Layout & Architecture

### 3.1 Main Window
- **Size**: Fixed or minimum 400x550px.
- **Header**: App title (VOI) and a "Settings" (gear) icon in the top right.
- **Center Stage**: The "Action Area".
    - Large circular "Record" button.
    - Status text below the button.
    - Pulsing ring animation around the button when recording.
- **Bottom Section**: The "Transcript Shelf".
    - A scrollable area for text.
    - Placeholder: "Your words will appear here..."
    - Transcription progress bar/spinner at the top of the shelf.
- **Footer**: "Copy" button (disabled until text exists) and a "Clear" button.

### 3.2 Settings View (Overlay/Modal)
- Simple vertical list:
    - **OpenAI API Key**: Input field (password type) with a "Show/Hide" toggle.
    - **Model Selection**: (Future) Dropdown.
    - **Auto-Copy**: Toggle switch (Toggle ON to copy to clipboard automatically after transcription).

---

## 4. App States & Transitions

### 4.1 Ready State
- Button: [🎙 Record] (Indigo Gradient).
- Status: "Ready to capture".
- Transcript area is empty or shows last result.

### 4.2 Recording State
- Button: [■ Stop] (Red/Orange Gradient).
- Status: "Listening..." (pulsing opacity).
- **Visual**: A waveform visualization or a pulsing outer ring around the button.

### 4.3 Transcribing State
- Button: Disabled (Ghostly opacity).
- Status: "Converting to text...".
- **Visual**: A sleek, thin loading bar or an indeterminate spinner inside the transcript area.

### 4.4 Complete State
- Button: [🎙 Record] (Ready for next).
- Status: "Transcription complete".
- Transcript Area: Real-time fading in of the text.
- Footer: [📋 Copy] button becomes active with a subtle bounce.

---

## 5. Interactions & Animations

- **Hover Effects**: Buttons slightly brighten and scale (1.05x).
- **State Swaps**: Cross-fade (200ms) between "Record" and "Stop" icons/colors.
- **Transcript Reveal**: Text should "slide up" and fade in when the transcription is complete.
- **Copy Feedback**: When "Copy" is clicked, button text changes to "Copied!" for 1.5s with a green checkmark.

---

## 6. Technical UI Implementation (HTML/CSS)
- Use **CSS Grid/Flexbox** for layout.
- Use **CSS Transitions** for all state changes.
- Implement a **Glassmorphism** utility class:
  ```css
  .glass {
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  }
  ```

---

## 7. Accessibility (v1.0)
- **Contrast**: Ensure text colors meet WCAG AA standards.
- **Keyboard**: Full navigation via Tab and Enter/Space for recording.
- **Screen Readers**: Proper `aria-label` for the record button and status updates.
