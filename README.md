# Go Visual Guide

An interactive, visual field guide to Go's core runtime, memory model, concurrency primitives, and standard library mechanics.

## Features

- **Resizable 3-Zone Desktop Layout**: Drag the vertical dividers between the left index, center visual sheet, and right code rail (with `localStorage` persistence, `ArrowLeft`/`ArrowRight` keyboard resizing on focused dividers, and double-click to reset to default widths).
- **5 Curated Tracks**: Switch between `All`, `Core`, `Advanced` (`ADV`), `Pro Programmers` (`PRO`), `DSA` (`DSA`), and `Projects` (`PROJ`) in the topbar or sidebar with dynamic category filtering and track badges.
- **IDE Package Explorer (Projects Track)**: Multi-file Go projects render a nested folder tree (`cmd/`, `internal/`, `go.mod`, `.go` packages) where clicking any file switches the active source view, Copy target, and line walkthrough.
- **Editorial 3-Zone Layout**: Category-grouped concept index with live search and exploration progress tracking on the left, interactive diagram stage and explanations in the center, and monospace Go source code with line-by-line walkthroughs on the right.
- **Interactive Visual Stepper**: Step-by-step SVG diagrams for each concept with Prev/Next controls, clickable step pills, timeline progress rail, and Play/Pause auto-stepping.
- **Crisp Monospace Code Workbench & Output Console**: `JetBrains Mono` / `IBM Plex Mono` typography, `tab-size: 4`, non-selectable line numbers, subtle Go syntax highlighting, 1-click Copy button, interactive line-walkthrough callouts, and a **`▶ Run`** Verified `go run` Output Console (for Pro & DSA concepts).
- **Light & Dark Theme Toggle**: Warm paper light mode and deep ink dark mode persisted via `localStorage`.
- **Keyboard Shortcuts**:
  - `/` or `Cmd/Ctrl + K`: Focus concept search
  - `Left` / `Right` arrows: Step through diagram states
  - `Space`: Play / Pause diagram auto-step
  - `[` / `]`: Previous / Next concept

## Files

- `index.html` — Semantic 3-zone application shell
- `styles.css` — Warm-paper & dark-ink editorial styles and responsive layout
- `app.js` — Interactive stepper, search/filter, Go tokenizer, walkthrough highlighter, and theme management
- `concepts.js` — Core (`01`–`10`) and Advanced (`11`–`16`) Go concepts dataset (`window.GO_CONCEPTS`)
- `concepts_pro.js` — Pro Programmers (`17`–`21`) idioms & service patterns with verified `expectedOutput`
- `concepts_dsa.js` — Data Structures & Algorithms (`22`–`27`) problem+solution walkthroughs with verified `expectedOutput`
- `concepts_projects.js` — Multi-file Go architecture projects (`28`–`30`) with `projectFiles` trees and `runCommand` / `expectedOutput`

## Local Preview

Serve the folder with any static HTTP server (or open `index.html` directly):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
