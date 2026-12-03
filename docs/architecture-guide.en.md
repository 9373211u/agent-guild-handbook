# AI Collaboration System: Philosophy & 6-Pillar Architecture Guide

> **In plain words**: Stop treating AI like a forgetful temp you re-brief from scratch every session. Organize it into a personal operating system with **headquarters rules (`Admin`)**, a **scoped verification loop (`3A`)**, and **two separated notebooks (`Memory OS` + `BrainOS`)**.

---

## Core Design Philosophy

1. **Portable Skills & Rule Diet**: Think of models as chips, AI apps as the OS, and `SKILL.md` modules as the portable software worth investing in. Keep rules lean (24 KB cap via `check_rule_budget.py`) to avoid over-constraining stronger models.
2. **Spec-Driven (Separate What/Why from How)**: Lock non-negotiable guardrails first, align on acceptance criteria before touching code, and only then choose implementation details.
3. **Deterministic Checks Over Verbal Reminders**: Don't beg AI in prose not to break things. Enforce boundaries with directory structure, automated hooks (`guard_3a.py`, `check_trad_chinese.py`), and independent verification.

---

## System Overview

```mermaid
flowchart LR
    HQ["1. Admin SSOT (Symlinks)\nRules / Skills / MCP / Hooks"] --> Tools["Antigravity / Claude Code\nShared Standards"]
    HQ --> Flow["2. 3A Micro-Workflow + Hooks\nPlan -> Exec -> Verify"]
    Flow --> Memory["3. Dual Memory Engines\nMemory OS + BrainOS"]
    HQ --> Storage["4. Dual-Track Backup\nGitHub (Text) / Drive (Assets)"]
    HQ --> Services["5. On-Demand Service Console\nNo Auto-Start Daemons"]
    Tools --> UX["6. Plain-Language Dual-Track\nConclusion First + One Next Step"]
```

---

## 1. `Admin` Headquarters (SSOT + Symlinks)

- **Plain explanation**: Instead of copying rules to every AI tool, keep all rules, skills, hooks, memory engine scripts, and MCP templates in `~/AgentProjects/Admin` and symlink them to Antigravity and Claude Code. One edit updates every tool; `RESTORE.md` / `README.md` rebuilds everything on a new machine.
- **Structure**: `global/` (`GEMINI.md`, `CLAUDE.md`), `custom/` vs `external/` skills, `projects/`, `mcp/mcp.template.json` (`${ENV_VAR}` placeholders only), `hooks/`, `scripts/`, `services/`.

## 2. Dual-Track Backup (GitHub + Google Drive) & 3-Layer Folder Cap

- **Plain explanation**: GitHub holds pure text, code, and `Admin`; Google Drive holds large media, raw datasets, and deliverables, linked back via `./assets`. **Never put `.git` inside a cloud-synced folder.**
- **Zero-cloud zone**: Real API keys, Python `.venv`, and SQLite indexes stay strictly local so secrets never leak and databases never lock.

## 3. 3A Micro-Workflow + Large-Project 3-Step Rhythm

- **Small tasks**: `Plan` (lock 1–3 files + blast-radius safety premise + Given/When/Then) → `Exec` (TDD Red→Green, 3-strike stop-loss) → `Verify` (clean subagent runs checks + hooks).
- **Optional pre-3A gates for fuzzy or high-stakes tasks**: Run `/grilling` (1 question per turn to clarify What/Why) and/or `skill-arena` (2–3 parallel agents + graft best ideas) before locking `skill-plan`.

```mermaid
flowchart LR
    G{"Requirements clear?"} -- "Fuzzy" --> Grill["/grilling: Clarify What/Why"]
    G -- "Clear" --> A{"Multiple designs?"}
    Grill --> A
    A -- "Competing options" --> Arena["skill-arena: 2-3 agents + graft"]
    A -- "Clear path" --> P1["Plan: Lock 1-3 files + Blast Radius"]
    Arena --> P1
    P1 --> E1["Exec: TDD + 3-strike stop-loss"]
    E1 --> V1["Verify: Clean subagent + Hooks"]
```
- **Large products (Scale Gate: ≥ 2 modules or > 3 tickets)**:
  1. **Blueprint**: Draft a concise `docs/blueprint.md` (or `docs/blueprints/<sub-project>.md`) defining modules and milestones.
  2. **Contract First**: Lock shared inter-module contracts (API / types / schemas) in the first 3A ticket—like standardizing pipe & wire connectors before workers build each floor.
  3. **Split Milestones + `git worktree`**: Break each module into 1–3 file 3A tickets and isolate parallel agents via `git worktree`; `skill-verify` checks for blueprint drift.

## 4. Dual Memory Engines (`Memory OS` × `BrainOS`)

- **Memory OS (`memory-os`)**: Engineering memory (`global/` and `projects/`) queried before debugging and updated after root-cause fixes (`query_memory`, `read_memory`, `save_memory`).
- **BrainOS (`k-graph-os`)**: Long-term Obsidian knowledge graph for research context and insights (`query_brain`, `read_node`, `save_insight`).
- **Shared Hybrid Engine**: Uses BM25 + local Ollama (`nomic-embed-text`). Pure `.md` syncs via iCloud/Drive while SQLite indexes stay local in `~/.local/share/`.

## 5. On-Demand Service Console

- Local servers are never registered as auto-start daemons; register them in `services/services.json` and toggle them from the local console.

## 6. Plain-Language Dual-Track Communication

- First line delivers the conclusion or action; technical details are paired with plain-language explanations; multi-step tasks show progress and end with one clear next step.

---

## Inspirations & References

- **Blast-Radius Check & `skill-arena`**: Inspired by Lauren Tan's (poteto) [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) and the community Claude Code port [`ahmedbenaw/pstack`](https://github.com/ahmedbenaw/pstack), distilling evidence-backed safety premises and parallel candidate grafting into a lightweight workflow.
- **Decision-Tree Interview (`/grilling`)**: One-question-at-a-time interviewing paired cleanly with `skill-arena`—`/grilling` aligns on **What/Why**, `skill-arena` compares **How**, and `3A` executes.
