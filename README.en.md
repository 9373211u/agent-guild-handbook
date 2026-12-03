# AI Workflow Handbook

> **Language**: [繁體中文](./README.md) | English · **Live Site**: [English](https://agent-guild-handbook.vercel.app/en) | [繁體中文](https://agent-guild-handbook.vercel.app/)

> **Turn scattered AI chats into a portable personal workflow system with shared rules and memory.**
>
> **Unattended Autonomy (~70% estimate):** 70% of routine checks, coding, and memory updates run on their own; 30% stays with you for goal setting, 3-strike stop-loss calls, credential login, and final sign-off.
>
> **Unattended Autonomy (~70% estimate):** 70% of routine checks, coding, and memory updates run on their own; 30% stays with you for goal setting, 3-strike stop-loss calls, credential login, and final sign-off.

A practical AI collaboration setup for creators, PMs, and independent builders. Built around **Admin (SSOT Headquarters) + Memory OS (Engineering Memory) + BrainOS (Knowledge Graph)** so tools like Antigravity and Claude Code follow one shared standard. Download the 24-file Starter Kit straight from your browser, or copy templates from `templates/`.

---

## Quick Links

| Goal | Entry | Description |
| :--- | :--- | :--- |
| **Live Interactive Handbook** | [agent-guild-handbook.vercel.app/en](https://agent-guild-handbook.vercel.app/en) | Explore the system diagrams and download the Starter Kit `.zip` |
| **Local Web Source** | [src/en.html](./src/en.html) | Pure static frontend. Open directly without a build step |
| **Architecture Guide** | [docs/architecture-guide.en.md](./docs/architecture-guide.en.md) | Plain-language + technical walkthrough of all 6 pillars |
| **Copy-Ready Templates** | [templates/](./templates/) | Global rules, project `AGENTS.md`, secret-free MCP template, and 3A checklist |

---

## Problems This Architecture Solves

1. **Rules scattered across AI tools** → **`Admin` SSOT + Symlinks**: Keep global rules, skills, hooks, and shared scripts in one headquarters and symlink them to every tool.
2. **Large binaries bloating Git or messy folders** → **Dual-Track Backup + 3-Layer Folder Cap**: Text and code go to GitHub; media and deliverables go to Google Drive; directories stay within 3 levels.
3. **AI breaking unrelated code or losing alignment on big builds** → **3A Micro-Workflow + Macro Project Rhythm**: Small tasks lock 1–3 files (`Plan → Exec → Verify`); large projects start with a blueprint and shared interface contracts before splitting parallel `git worktree` tickets.
4. **Re-explaining context in every new chat** → **Dual Memory (`Memory OS` × `BrainOS`)**: Engineering lessons live in `Memory OS`, long-term notes live in `BrainOS` (Obsidian), pure `.md` syncs via cloud while SQLite indexes stay local.
5. **Too many background servers eating RAM** → **On-Demand Service Console**: No auto-start daemons; register local tools and toggle them from one console when needed.
6. **Walls of jargon with no clear next action** → **Plain-Language Dual-Track Output**: Lead with the conclusion and one concrete next step, pairing technical terms with plain explanations.

---

## Handling Large Projects (Blueprint + Contract First)

The 3A micro-flow works for 1–3 file tasks. When a project spans **2 or more independent modules** or **more than 3 tickets**, the system switches to a macro rhythm before writing module internals:

1. **Draft a Lightweight Blueprint (`docs/blueprint.md`)**: Define module boundaries and milestones (or `docs/blueprints/<sub-project>.md` up to 2 levels for composite products).
2. **Lock Inter-Module Contracts First**: Ticket #1 defines and verifies shared APIs, schemas, and types so parallel modules connect cleanly later.
3. **Split Milestones with `git worktree`**: Break each module into 1–3 file 3A tickets and run them in isolated `git worktree` branches without file collisions.
4. **Verify Against Blueprint Drift**: Final verification runs deterministic tests and checks that interfaces still match `docs/blueprint.md`.

---

## Repository Structure

```text
agent-guild-handbook/
├── README.md                    # Traditional Chinese overview
├── README.en.md                 # English overview (this file)
├── AGENTS.md                    # Project-level AI collaboration rules
├── .gitignore                   # Excludes OS artifacts and secrets
├── docs/
│   ├── architecture-guide.md    # Traditional Chinese architecture guide
│   └── architecture-guide.en.md # English architecture guide
├── templates/                   # Copy-ready templates
└── src/
    ├── index.html               # Interactive handbook (Traditional Chinese)
    ├── en.html                  # Interactive handbook (English)
    ├── favicon.svg              # SVG site icon
    ├── styles.css               # Shared styles
    ├── app.js                   # Interactive logic & ZIP builder (Traditional Chinese)
    ├── en.js                    # Interactive logic & ZIP builder (English)
    └── starter-bundle.js        # Bundled Admin scripts, skills, and hooks
```

---

## Optional Pre-3A Flow for Ambiguous or High-Stakes Tasks

Routine 1–3 file edits go straight into `3A` (`Plan → Exec → Verify`). When requirements are still fuzzy or multiple architectures compete, add two optional gates before coding:

```mermaid
flowchart LR
    U["Task / Idea"] --> G{"Requirements clear?"}
    G -- "Fuzzy" --> Grill["/grilling\n1 question/turn for What/Why"]
    G -- "Clear" --> A{"Multiple designs?"}
    Grill --> A
    A -- "Competing options" --> Arena["skill-arena\n2-3 parallel agents + graft"]
    A -- "Clear path" --> P["skill-plan (3A)\nLock 1-3 files + Blast Radius"]
    Arena --> P
    P --> E["skill-exec\nTDD + 3-strike stop-loss"] --> V["skill-verify\nClean check + Hooks"]
```

---

## Inspirations & References

Several workflow mechanisms in this system are adapted from open-source engineering practices and streamlined for solo builders:
- **Blast-Radius Check & `skill-arena`**: Inspired by Lauren Tan's (poteto) [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) and the community Claude Code port [`ahmedbenaw/pstack`](https://github.com/ahmedbenaw/pstack), distilling evidence-backed safety checks and parallel candidate grafting into a lightweight 3-step flow.
- **Decision-Tree Interview (`/grilling`)**: Uses one-question-at-a-time structured interviewing to resolve scope and trade-offs before implementation begins.
