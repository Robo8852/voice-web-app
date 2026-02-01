# VOI Widget Responsive Refactor

## Current Issues
- Fixed pixel values don't scale with card/viewport
- Content doesn't respond proportionally when card size changes

## Current Fixed Values (to change)

### voi-widget.tsx

| Line | Current | Change To |
|------|---------|-----------|
| 92 | `h-[500px] md:h-[360px]` | Use `min-h-` or viewport units |
| 98 | `md:w-72` (288px) | `md:w-1/3` (33%) |
| 98 | `md:mr-8` (32px) | `md:mr-[4%]` or gap |
| 99 | `w-[140px] h-[140px]` | Percentage or container query |
| 113 | `w-[110px] h-[110px]` | Percentage of parent |
| 127 | `mt-5` | Relative margin |

### Mic Button Sizing
```
Current:  w-[110px] h-[110px]
Proposed: w-[clamp(80px,15vw,120px)] h-[clamp(80px,15vw,120px)]
```

### Layout Structure
```
Current:
- Card: fixed height
  - Mic section: fixed 288px width
    - Button: fixed 110px
  - Textarea: flex-1 (grows)

Proposed:
- Card: min-height, grows with content
  - Mic section: 33% width
    - Button: % of section or clamp()
  - Textarea: flex-1 (grows)
```

## Breakpoints to Consider

| Breakpoint | Width | Layout |
|------------|-------|--------|
| sm | 640px | Vertical, compact |
| md | 768px | Horizontal |
| lg | 1024px | Horizontal, more spacing |
| xl | 1280px | Horizontal, max comfort |

## Priority Changes

1. [ ] Mic section: `md:w-72` → `md:w-1/3`
2. [ ] Mic button: fixed px → `clamp()` or container %
3. [ ] Card height: fixed → `min-h-` with flex grow
4. [ ] Margins/padding: fixed → relative or CSS variables

## CSS Variables Option (globals.css)

```css
:root {
  --voi-card-padding: clamp(1rem, 3vw, 2rem);
  --voi-mic-size: clamp(80px, 12vw, 120px);
  --voi-mic-section-width: 33%;
}
```

Then use: `w-[var(--voi-mic-size)]` in Tailwind
