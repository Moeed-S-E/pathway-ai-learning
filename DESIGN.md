# DESIGN.md

> Pathway is a calm, editorial learning workspace that turns dense technical documentation into a clear, time-bounded plan of action.

## 1. Visual Theme & Atmosphere

**Style:** Editorial technical workspace with warm, restrained surfaces.  
**Keywords:** focused, articulate, tactile, measured, scholarly, modern, optimistic, calm.  
**Tone:** Deliberate and encouraging — not loud, gamified, or overly corporate.  
**Feel:** A well-marked study notebook on a walnut desk, with a precise digital planner layered on top.  
**Interaction Tier:** L1 — Refined static.  
**Dependencies:** Existing React, Tailwind, Lucide icons, and CSS transitions only.

## 2. Color Palette & Roles

```css
:root {
  --bg: #f7f6f2;
  --surface: #fffefa;
  --surface-alt: #efeee8;
  --surface-hover: #f5f4ee;
  --border: #deddd3;
  --border-hover: #bbb9ac;
  --text: #17211c;
  --text-secondary: #59635d;
  --text-tertiary: #7d847e;
  --accent: #1d6b52;
  --accent-hover: #155540;
  --accent-soft: #e1f0e8;
  --focus-ring: #2f9b76;
  --success: #1d6b52;
  --warning: #b87518;
  --error: #b3433d;
  --bg-rgb: 247, 246, 242;
  --accent-rgb: 29, 107, 82;
}
```

**Color rules:** The parchment background frames the full application. White is reserved for actionable panels and input areas; the muted stone surface separates navigation and secondary context. Forest green denotes the active route, primary actions, positive progress, and selected study blocks. Amber is reserved for pacing warnings, while red is only for errors and destructive actions.

## 3. Typography Rules

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap');
```

| Role | Font | Size | Weight | Line height | Letter spacing | Use |
|---|---|---:|---:|---:|---:|---|
| Hero H1 | Newsreader | 46–56px | 600 | 0.98 | -0.04em | Roadmap title and welcome heading |
| Section H2 | DM Sans | 20–24px | 700 | 1.15 | -0.025em | View titles and primary cards |
| H3 | DM Sans | 15–17px | 700 | 1.3 | -0.015em | Milestones and planner cards |
| Body | DM Sans | 14–15px | 400 | 1.55 | -0.01em | Explanatory and interactive copy |
| Label | DM Sans | 11–12px | 700 | 1.15 | 0.08em | Uppercase metadata and controls |
| Mono/code | DM Mono | 11–12px | 500 | 1.45 | 0 | Source labels, durations, and URLs |

**Typography rules:** Use DM Sans with system UI fallbacks for all controls and body text, Newsreader with Georgia fallback for only major editorial headings, and DM Mono with monospace fallback for technical metadata. Labels may be uppercase; body text and headings must not be. Use a single small emerald underline or a subtle text color change for links; gradients and text shadows are prohibited.

## 4. Component Stylings

### Buttons

Primary buttons use a solid forest-green fill, white text, a 12px radius, and 42px minimum height. On hover, darken the fill; on active, scale to 0.98. Secondary buttons retain a white background and stone border. Disabled buttons lower contrast and must remain non-interactive. Every button uses a 2px focus ring in `--focus-ring` with a 3px offset.

### Cards and panels

Cards use `--surface`, a 1px `--border`, 18px radius, 20–24px padding, and a short 180ms border/shadow transition. Standard cards have no heavy shadow; only floating planner and chat composer panels receive a diffuse low-opacity shadow. Hoverable cards change border and lift by 1px; static cards do not lift.

### Navigation

Desktop navigation is a 248px left rail with an editorial wordmark, a compact learning-target summary, and clear icon-plus-label routes. The active route has a pale green fill and a 3px green inset indicator. On mobile, navigation becomes a horizontal top strip with a scrollable route list; no route is hidden.

### Links and tags

Links use the forest accent and an underline offset on hover. Tags are pill-shaped with 9px radius, compact padding, and muted surface fills. Status tags use semantic color only with accompanying text, never color alone.

### Inputs and forms

Inputs are 44px minimum height, white, softly bordered, and use a 12px radius. Labels sit above controls and explain intent in plain language. Focus applies the green ring. Validation errors use an adjacent readable sentence and red border. Source URL rows use monospace type for the address and an accessible remove control.

### Page-specific components

The roadmap view uses a vertical milestone rail with one dominant active milestone. The planner uses stacked study-block cards, each with an hour range, task intent, source label, and completion checkbox. The chat view has messages aligned to a narrow readable column and exposes small source chips underneath grounded answers. The tracker presents a ring-free percentage bar, completed-task count, and an honest next-action card.

## 5. Layout Principles

**Container:** The application is full-width under a desktop sidebar; the main content area is capped at 1480px with 28px desktop and 16px mobile gutters. Narrow reading content, such as chat messages, is capped at 720px.  
**Spacing scale:** Use 4, 8, 12, 16, 20, 24, 32, 40, and 56px increments. Standard card padding is 20px; section gaps are 28–32px.  
**Grid:** The home dashboard uses a 12-column grid with a 7/5 primary-secondary split. Detail views use a 2/1 layout for planning content and weekly progress. Planner cards stack vertically without dense tables.  
**Whitespace:** Calm and intentional; use generous page title margins and compact study-block groups.  
**Imagery:** Use no decorative stock imagery. The roadmap itself is the hero artifact, supported by abstract CSS dot-grid texture only.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | Background texture with no shadow | Page canvas and sidebar foundation |
| Subtle | 1px border, no shadow | Roadmap, source, and tracker cards |
| Elevated | 1px border plus `0 16px 36px rgba(23, 33, 28, 0.08)` | Chat composer, mobile overlays, active planning panel |

Depth is created primarily through warm surface steps and precise borders. Shadows are sparse, soft, and only clarify a floating or focused relationship; background blur is not used.

## 7. Animation & Interaction

**Motion philosophy:** Feedback should confirm action without interrupting concentration.  
**Tier:** L1 — Refined static.

### Dependencies

Use CSS transitions only; no animation library is required.

### Entrance

Primary page sections may fade upward by 6px over 220ms using `cubic-bezier(0.23, 1, 0.32, 1)` with a maximum 50ms stagger. Content must render normally without animation if motion is reduced.

### Scroll behavior

Use native scrolling. The sidebar is sticky on desktop; planner content and chat history retain independent scrolling only when their containers exceed viewport height.

### Hover and focus

Buttons, controls, and hoverable cards transition `transform`, `background-color`, `border-color`, and `box-shadow` for 140–180ms. Keyboard focus is immediate and never animated away.

### Special effects

The canvas contains a quiet radial dot-grid texture at low contrast. A current-day marker uses a small pulsing-free green dot rather than animated progress effects.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 8. Do's and Don'ts

### Do

- Use clear time, effort, and completion labels beside every study action.
- Keep the active roadmap and current study day visible in the main workspace.
- Give source-grounded chat answers an explicit documentation label.
- Prefer stacked, readable study blocks over spreadsheet-style density.
- Treat progress as factual completion, with no motivational overstatement.

### Don't

- Do not use bright gradients, glassmorphism, or neon AI imagery.
- Do not crowd the planner with more than one level of nesting.
- Do not use circular progress indicators as the only measure of progress.
- Do not hide source provenance behind tooltips or menus.
- Do not imply that generated advice comes from documentation when it does not.

## 9. Responsive Behavior

| Viewport or condition | Key changes |
|---|---|
| Desktop (≥ 1100px) | Sticky 248px sidebar, 12-column dashboard grid, planner and supporting progress column appear side by side. |
| Tablet (700–1099px) | Sidebar reduces to a compact top header; dashboard becomes a 2-column grid; planner support cards move beneath schedule blocks. |
| Mobile (< 700px) | Horizontal navigation, single-column cards, 16px gutters, 44px controls, source URLs wrap safely, and chat composer remains in normal document flow. |

**Touch targets:** All buttons, checkbox rows, and source actions have a 44px minimum target size.  
**Overflow:** Horizontal overflow is prohibited; source URLs use `overflow-wrap:anywhere`, and planner hour labels never shrink below readable width.  
**Accessibility:** Maintain visible keyboard focus, semantic headings, labeled inputs, 4.5:1 text contrast, native buttons and form controls, source context in screen-reader-readable text, and the reduced-motion fallback above.
