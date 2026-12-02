# AI Workflow Handbook

> **Language**: [繁體中文](./README.md) | English · **Live Site**: [English](https://agent-guild-handbook.vercel.app/en) | [繁體中文](https://agent-guild-handbook.vercel.app/)

> **Turn scattered AI chats into a disciplined, memory-backed, portable personal operating system.**

A practical AI collaboration blueprint for creators, PMs, and independent builders. Built around **Admin (SSOT Headquarters) + Memory OS (Engineering Memory) + BrainOS (Knowledge Graph)** so tools like Antigravity and Claude Code work under one consistent standard—and anyone can copy `templates/` or download the Starter Kit to get running fast.

---

## Quick Links

| Goal | Entry | Description |
| :--- | :--- | :--- |
| **Interactive 8-Bit Web Showcase** | [src/en.html](./src/en.html) | Open locally or on GitHub Pages to explore the system & download the Starter Kit `.zip` |
| **Architecture Guide** | [docs/architecture-guide.en.md](./docs/architecture-guide.en.md) | Plain-language + technical dual-track walkthrough of all 6 pillars |
| **Copy-Ready Templates** | [templates/](./templates/) | Global rules, project `AGENTS.md`, secret-free MCP template, and 3A checklist |

---

## Problems This Architecture Solves

1. **Rules scattered across AI tools?** → **`Admin` SSOT + Symlinks**: Keep global rules, skills, hooks, and shared scripts in one headquarters and symlink them to every tool.
2. **Large binaries bloating Git or messy folders?** → **Dual-Track Backup + 3-Layer Folder Cap**: Text and code go to GitHub; media and deliverables go to Google Drive; directories never exceed 3 levels.
3. **AI breaking unrelated code or claiming done without testing?** → **3A Micro-Workflow + Deterministic Hooks**: Lock 1–3 files with Given/When/Then criteria (`Plan`), isolate execution with a 3-strike stop-loss (`Exec`), and verify independently (`Verify`).
4. **Re-explaining context every new chat?** → **Dual Memory (`Memory OS` × `BrainOS`)**: Engineering pitfalls live in `Memory OS`, long-term insights live in `BrainOS` (Obsidian), pure `.md` syncs via cloud while SQLite indexes stay local.
5. **Too many background servers eating RAM?** → **On-Demand Service Console**: No auto-start daemons; register local tools and toggle them on demand.
6. **Walls of jargon with no clear next action?** → **Plain-Language Dual-Track Output**: Lead with the conclusion and one concrete next step, pairing technical terms with plain explanations.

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
    ├── index.html               # Interactive 8-bit showcase (Traditional Chinese)
    ├── en.html                  # Interactive 8-bit showcase (English)
    ├── styles.css               # Shared NES-inspired pixel-art styles
    ├── app.js                   # Interactive logic & ZIP builder (Traditional Chinese)
    ├── en.js                    # Interactive logic & ZIP builder (English)
    └── starter-bundle.js        # Bundled Admin scripts, skills, and hooks
```
