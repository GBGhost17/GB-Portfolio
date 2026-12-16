# Phạm Gia Bảo (GBGhost) — Dual-Mode Engineering Portfolio (True CLI + Emerald-Dark GUI)

A modular, scalable developer portfolio engineered with **Vite + React + TypeScript + Tailwind CSS**, strictly separating **Pure CLI Shell** and **Pure GUI Mode** over a single typed data layer.

## Architectural Design
1. **Single Source of Truth (`src/data/profile.ts`):** All identity details, technical domains, project case studies, and academic metrics are strictly typed (`src/types/portfolio.ts`) and consumed identically by both CLI commands and GUI components.
2. **Command Registry Pattern (`src/cli/commandRegistry.ts` & `src/cli/vfs.ts`):**
   - Each CLI command (`/help`, `/whoami`, `/neofetch`, `/skills`, `/projects`, `/education`, `/gpa`, `/contact`, `/ls`, `/cd`, `/cat`, `/lang`, `/gui`, `/clear`) is an isolated, declarative module.
   - Includes a **Virtual File System (VFS)** (`~` and `~/projects`) supporting `ls`, `cd`, `cat`, `Tab` autocompletion, and `ArrowUp`/`ArrowDown` command history.
   - Adding a new command only requires appending a `CliCommand` object to `COMMAND_REGISTRY`.
3. **Strict Mode Separation (`src/components/cli/` vs `src/components/gui/`):**
   - **CLI Mode (Default):** Full-viewport interactive terminal with zero GUI clutter, complete command documentation (`/help`), and clickable quick-command chips.
   - **GUI Mode:** Clean, modern graphical portfolio unified under the **Deep Emerald-Black (`#030706` / `#10b981`)** palette, free of mock terminal widgets.

## Quick Start
```bash
npm install
npm run dev
```
