const PILLARS = [
  {
    id: "ssot",
    title: "1. Admin Headquarters (SSOT + Symlinks)",
    subtitle: "Edit once, sync across every AI tool",
    pain: "Solves: Re-explaining rules every time you switch tools",
    plain:
      "Keep all rules, skills, hooks, and MCP templates in one headquarters folder, then symlink them to Antigravity and Claude Code. On a new machine, let your AI read README.md to restore everything.",
    tech:
      "~/AgentProjects/Admin acts as the Single Source of Truth: global/ holds GEMINI.md & CLAUDE.md, custom/ & external/ separate skills, and mcp.template.json uses ${ENV_VAR} placeholders.",
    flow: ["Edit Admin Source", "Symlink Maps Live", "All Tools Sync", "README.md Restores"]
  },
  {
    id: "backup",
    title: "2. Dual-Track Backup + 3-Layer Folders",
    subtitle: "Text in GitHub, large assets in Google Drive",
    pain: "Solves: Bloated Git repos and deeply nested messy folders",
    plain:
      "GitHub manages code and markdown; Google Drive holds media, slides, and large spreadsheets via ./assets symlinks without risking cloud sync corrupting .git. Keep folders at most 3 levels deep.",
    tech:
      "Git repo in ~/AgentProjects/<project>/ and Drive assets in My Drive/Projects/<project>/{assets,raw-data,deliverables}; .gitignore excludes assets symlink, .env, and binaries.",
    flow: ["3-Layer Feature Folders", "Text to GitHub", "Assets to Drive + ./assets", "Secrets Stay Local"]
  },
  {
    id: "3a",
    title: "3. 3A Micro-Workflow + Large-Project Rhythm",
    subtitle: "Blueprint & contract first, then 1–3 file tickets",
    pain: "Solves: AI breaking unrelated code or skipping tests",
    plain:
      "Small tasks lock 1–3 files (Plan → Exec with 3-strike stop-loss → clean Verify). Large products draft a blueprint and lock inter-module contracts first, then run parallel 3A tickets via git worktree.",
    tech:
      "skill-plan Scale Gate + skill-exec + skill-verify, guarded by hooks/guard_3a.py and check_trad_chinese.py; parallel writes isolated via git worktree.",
    flow: ["Blueprint & Contract", "Plan 1–3 Files", "Exec + 3-Strike Stop", "Verify + Hooks"]
  },
  {
    id: "memory",
    title: "4. Dual Memory (Memory OS × BrainOS)",
    subtitle: "Engineering memory vs. long-term knowledge graph",
    pain: "Solves: Repeating project history in every new chat",
    plain:
      "Memory OS logs engineering fixes and ADRs; BrainOS connects to Obsidian for long-term research context. Pure .md files sync via iCloud/Drive while SQLite indexes stay local.",
    tech:
      "Shared Admin/scripts/memory_engine/mcp_server.py serves memory-os (--mode memory) and k-graph-os (--mode brain) with BM25 + Ollama nomic-embed-text and 24 KB rule budget checks.",
    flow: ["Query Before Work", "Hybrid BM25 + Ollama", "Pure .md Cloud Sync", "Promote Stable Rules"]
  },
  {
    id: "services",
    title: "5. On-Demand Service Console",
    subtitle: "No auto-start daemons, toggle when needed",
    pain: "Solves: Background servers silently eating RAM",
    plain:
      "Local servers never auto-start at boot. Register every tool in one JSON manifest and start or stop them from a local control panel.",
    tech:
      "register-service.py registers services into services/services.json, managed via control_server.py.",
    flow: ["register-service.py", "services.json", "Open Console UI", "Toggle On Demand"]
  },
  {
    id: "ux",
    title: "6. Plain-Language Dual-Track Output",
    subtitle: "Conclusion first, one clear next step",
    pain: "Solves: Long walls of jargon with no actionable takeaway",
    plain:
      "AI leads with the conclusion or action on line one, pairs technical details with plain-English explanations, tracks step progress, and ends with one clear next step.",
    tech:
      "Low-cognitive-load formatting and single-question convergence enforced in global rules.",
    flow: ["Conclusion Line 1", "Tech + Plain English", "Show Step Progress", "One Next Step"]
  }
];

const TEMPLATES = [
  {
    id: "admin",
    label: "Admin Structure",
    desc: "Set up ~/AgentProjects/Admin as your SSOT headquarters",
    code: `~/AgentProjects/Admin/
├── AGENTS.md              # HQ rules
├── RESTORE.md             # Machine restore guide
├── global/                # GEMINI.md & CLAUDE.md (symlinked)
├── custom/                # Your custom skills
├── external/              # Third-party skills (unmodified)
├── projects/              # Per-project AGENTS.md overrides
├── mcp/mcp.template.json  # Secret-free MCP template
├── hooks/                 # Deterministic guards
├── scripts/               # Memory engine & budget/hygiene checks
└── services/              # On-demand service registry & console`
  },
  {
    id: "global",
    label: "Global Rules",
    desc: "Paste into GEMINI.md or CLAUDE.md for consistent AI discipline",
    code: `# Global Rules

1. SSOT: Keep all shared rules and skills in ~/AgentProjects/Admin and sync via symlinks.
2. Zero Secrets: Never read, ask for, display, or commit real API keys, tokens, or .env contents.
3. Verify Facts: Check files, commands, and docs before stating facts; label unverified inferences clearly.
4. Ask & Stop-Loss: Ask one focused decision at a time; stop after 3 failed attempts on the same issue.
5. High-Action Output: Lead with the conclusion or action on line 1; end with one clear next step.
6. Dual-Track Clarity: Pair technical details with plain-English explanations.
7. Folders & Backup: Max 3 folder levels; text to GitHub, binaries to Google Drive, never put .git in Drive.`
  },
  {
    id: "project",
    label: "Project AGENTS.md",
    desc: "Place in each project root to define scope and boundaries",
    code: `# <Project Name> Rules

Goal: <One plain sentence describing what this project solves>

1. Folder Cap: Max 3 levels (src/, docs/, tests/); no temp/ or final/ folders.
2. Dual-Track Backup: Code & text in Git; large assets in Google Drive via ./assets symlink.
3. Scoped Tasks: Lock 1–3 files and acceptance criteria before editing; run checks before reporting done.
4. Plain Reporting: Summarize what changed, what tests passed, and the next recommended action.`
  },
  {
    id: "mcp",
    label: "MCP Template",
    desc: "Secret-free config with ${ENV_VAR} placeholders for k-graph-os & memory-os",
    code: `{
  "_comment": "Use \${ENV_VAR} placeholders for all secrets. Memory OS and BrainOS share one engine.",
  "mcpServers": {
    "github": {
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "Authorization": "Bearer \${GITHUB_PAT}"
      }
    },
    "k-graph-os": {
      "command": "\${HOME}/.local/share/memory-engine/.venv/bin/python",
      "args": [
        "\${HOME}/AgentProjects/Admin/scripts/memory_engine/mcp_server.py",
        "--mode", "brain",
        "--vault", "\${HOME}/Library/Mobile Documents/iCloud~md~obsidian/Documents/BrainOS",
        "--index-dir", "\${HOME}/.local/share/brain-os/index"
      ]
    },
    "memory-os": {
      "command": "\${HOME}/.local/share/memory-engine/.venv/bin/python",
      "args": [
        "\${HOME}/AgentProjects/Admin/scripts/memory_engine/mcp_server.py",
        "--mode", "memory",
        "--vault", "\${HOME}/Library/Mobile Documents/iCloud~md~obsidian/Documents/Memory OS",
        "--index-dir", "\${HOME}/.local/share/memory-os/index"
      ]
    }
  }
}`
  },
  {
    id: "3a",
    label: "3A Checklist",
    desc: "Plan → Exec → Verify micro-workflow",
    code: `## 1. Plan (Lock Micro-Scope)
- 1–3 files, 1 core behavior (for large products: blueprint + contract first)
- Write Given / When / Then acceptance criteria and verification commands

## 2. Exec (Isolated TDD + 3-Strike Stop-Loss)
- Write failing test first (Red), then minimal implementation (Green)
- Stop and report if the same error fails 3 times

## 3. Verify (Clean Subagent)
- Clean reviewer runs all checks and verifies against blueprint & scope
- Report evidence and one clear next step`
  }
];

let activePillarId = PILLARS[0].id;
let activeTemplateId = TEMPLATES[0].id;

function renderPillars() {
  const listEl = document.getElementById("pillar-list");
  const detailEl = document.getElementById("pillar-detail");
  const currentIdx = Math.max(0, PILLARS.findIndex((p) => p.id === activePillarId));
  const current = PILLARS[currentIdx] || PILLARS[0];

  listEl.innerHTML = PILLARS.map(
    (p) => `
      <button class="pillar-item ${p.id === activePillarId ? "is-active" : ""}" data-id="${p.id}" type="button">
        <strong>${p.title}</strong>
        <span>${p.subtitle}</span>
      </button>
    `
  ).join("");

  detailEl.classList.remove("is-pop");
  void detailEl.offsetWidth;
  detailEl.classList.add("is-pop");

  const flowHtml = (current.flow || [])
    .map((step, i) => `${'<span class="df-step">' + step + "</span>"}${i < current.flow.length - 1 ? '<span class="df-arrow">→</span>' : ""}`)
    .join("");

  detailEl.innerHTML = `
    <h3>${current.title}</h3>
    <span class="pain-badge">${current.pain}</span>
    <div class="block-plain"><span class="block-title">Plain English</span><p>${current.plain}</p></div>
    <div class="block-tech"><span class="block-title">Technical Implementation</span><p>${current.tech}</p></div>
    <div class="detail-flow-wrap"><span class="detail-flow-title">DETAILED SUB-FLOW</span><div class="detail-flow">${flowHtml}</div></div>
    <div class="mobile-swipe-hint">← Swipe left / right (${currentIdx + 1} / ${PILLARS.length}) →</div>
  `;

  listEl.querySelectorAll(".pillar-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePillarId = btn.dataset.id;
      renderPillars();
    });
  });

  const activeTab = listEl.querySelector(".pillar-item.is-active");
  if (activeTab && activeTab.scrollIntoView && (window.innerWidth || 1200) <= 900) {
    activeTab.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }
}

function setupPillarSwipe() {
  const detailEl = document.getElementById("pillar-detail");
  if (!detailEl) return;
  let startX = 0;
  let startY = 0;
  detailEl.addEventListener("touchstart", (e) => {
    if (!e.touches || !e.touches[0]) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  detailEl.addEventListener("touchend", (e) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    const idx = Math.max(0, PILLARS.findIndex((p) => p.id === activePillarId));
    activePillarId = PILLARS[dx < 0 ? (idx + 1) % PILLARS.length : (idx - 1 + PILLARS.length) % PILLARS.length].id;
    renderPillars();
  }, { passive: true });
}

function renderTemplates() {
  const tabsEl = document.getElementById("template-tabs");
  const descEl = document.getElementById("template-desc");
  const codeEl = document.getElementById("template-code");

  tabsEl.innerHTML = TEMPLATES.map(
    (t) => `<button class="tab-btn ${t.id === activeTemplateId ? "is-active" : ""}" data-id="${t.id}" type="button">${t.label}</button>`
  ).join("");

  const current = TEMPLATES.find((t) => t.id === activeTemplateId) || TEMPLATES[0];
  descEl.textContent = current.desc;
  codeEl.textContent = current.code;

  tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTemplateId = btn.dataset.id;
      renderTemplates();
    });
  });
}

function setupModeButtons() {
  const buttons = document.querySelectorAll(".mode-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.body.dataset.mode = btn.dataset.mode;
    });
  });
}

function setupCopyButton() {
  const copyBtn = document.getElementById("copy-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("template-code").textContent);
      copyBtn.textContent = "Copied";
      setTimeout(() => { copyBtn.textContent = "Copy Template"; }, 1500);
    } catch {
      copyBtn.textContent = "Select & Copy Manually";
    }
  });
}

function renderBlueprint() {
  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  const dialogEl = document.getElementById("bp-dialog");
  if (!tabsEl || !stageEl || !dialogEl) return;

  const BLUEPRINTS = [
    {
      id: "lifecycle",
      label: "1. Full Task Lifecycle",
      defaultInfo: "From prompt to completion: load Admin rules -> Plan (1–3 files) -> Exec (3-strike stop-loss) -> Verify + Hooks -> save to Memory OS.",
      nodes: {
        user: "Prompt submitted: Admin global rules and project AGENTS.md are loaded automatically.",
        plan: "Plan phase: define Given/When/Then acceptance criteria and verification commands before editing.",
        scope: "Decision (<= 3 files?): if a task spans more than 3 files or multiple modules, split it or draft a blueprint first.",
        exec: "Exec phase: run isolated TDD (Red -> Green) strictly inside the approved file scope.",
        strike: "Decision (3 failures?): if the same error fails 3 times, stop immediately and report hypotheses to the user.",
        verify: "Verify phase: a clean subagent runs tests, checks blueprint drift, and runs guard_3a.py + check_trad_chinese.py.",
        mem: "Save reusable root causes to Memory OS and reply with the result plus one clear next step."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 110 70 L 180 70 M 300 70 L 365 70 M 455 70 L 520 70 M 640 70 L 690 70 M 780 70 L 820 70 L 820 185 L 680 185" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 110 70 L 180 70 M 300 70 L 365 70 M 455 70 L 520 70 M 640 70 L 690 70" stroke="#38d868" stroke-width="2.5"/>
          <path d="M 410 106 L 410 160 L 240 160 L 240 100" stroke="#f2b632" stroke-width="2" stroke-dasharray="6 6"/>
          <path d="M 735 106 L 735 160 L 580 160" stroke="#d82820" stroke-width="2" stroke-dasharray="6 6"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#4ade80"><animateMotion dur="3.6s" repeatCount="indefinite" path="M 70 70 L 735 70 L 820 70 L 820 185 L 620 185"/></rect>
          <g class="bp-node" data-key="user" transform="translate(18, 44)"><rect width="102" height="52" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/><text x="10" y="23" fill="#fffdf7" font-size="12" font-weight="700">1. Prompt</text><text x="10" y="40" fill="#88f8a8" font-size="10" font-family="monospace">Admin SSOT</text></g>
          <g class="bp-node" data-key="plan" transform="translate(175, 44)"><rect width="125" height="52" fill="#1e2436" stroke="#e64833" stroke-width="2.5"/><text x="10" y="23" fill="#fffdf7" font-size="12" font-weight="700">2. Plan</text><text x="10" y="40" fill="#fca5a5" font-size="10" font-family="monospace">Given/When/Then</text></g>
          <g class="bp-node" data-key="scope" transform="translate(360, 34)"><polygon points="50,0 100,36 50,72 0,36" fill="#23293d" stroke="#f2b632" stroke-width="2.5"/><text x="20" y="34" fill="#fce4a0" font-size="11" font-weight="700">&lt;= 3 files?</text><text x="24" y="48" fill="#cbd5e1" font-size="9.5">No -&gt; Split</text></g>
          <g class="bp-node" data-key="exec" transform="translate(515, 44)"><rect width="125" height="52" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/><text x="10" y="23" fill="#fffdf7" font-size="12" font-weight="700">3. Exec</text><text x="10" y="40" fill="#fde68a" font-size="10" font-family="monospace">Red -&gt; Green</text></g>
          <g class="bp-node" data-key="strike" transform="translate(685, 34)"><polygon points="50,0 100,36 50,72 0,36" fill="#23293d" stroke="#d82820" stroke-width="2.5"/><text x="18" y="34" fill="#fca5a5" font-size="11" font-weight="700">3 fails?</text><text x="22" y="48" fill="#cbd5e1" font-size="9.5">Yes -&gt; Stop</text></g>
          <g class="bp-node" data-key="verify" transform="translate(460, 158)"><rect width="215" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">4. Verify + Hooks</text><text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">guard_3a · blueprint check</text></g>
          <g class="bp-node" data-key="mem" transform="translate(175, 158)"><rect width="220" height="56" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">5. Save Memory &amp; Report</text><text x="12" y="42" fill="#88c8ff" font-size="10" font-family="monospace">save_memory · 1 next step</text></g>
          <path d="M 460 185 L 395 185" stroke="#2888e8" stroke-width="3"/>
        </svg>
      `
    },
    {
      id: "memoryflow",
      label: "2. Dual Memory Sync Flow",
      defaultInfo: "Memory OS and BrainOS share one hybrid engine while isolating cloud markdown notes from local SQLite indexes.",
      nodes: {
        trigger: "Triggered when debugging, making architecture decisions, or researching past context.",
        m_mcp: "Memory OS (--mode memory): query_memory searches global/ and projects/ engineering notes.",
        b_mcp: "BrainOS (--mode brain): query_brain and read_node read Obsidian long-term knowledge.",
        ollama: "Shared hybrid search engine combining BM25 keywords with Ollama nomic-embed-text vectors.",
        split: "Data vs. index split: pure .md notes sync via iCloud/Drive; SQLite indexes stay local in ~/.local/share/.",
        promote: "Promotion gate: recurring lessons graduate into AGENTS.md / GEMINI.md within the 24 KB budget."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 140 138 L 210 72 M 140 138 L 210 205 M 390 72 L 450 138 M 390 205 L 450 138 M 620 138 L 675 72 M 620 138 L 675 205" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 140 138 L 210 72 M 390 72 L 450 138 M 620 138 L 675 72" stroke="#38d868" stroke-width="2.5"/>
          <path class="flow-line" d="M 140 138 L 210 205 M 390 205 L 450 138 M 620 138 L 675 205" stroke="#f2b632" stroke-width="2.5"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#4ade80"><animateMotion dur="3.2s" repeatCount="indefinite" path="M 80 138 L 140 138 L 210 72 L 390 72 L 450 138 L 620 138 L 675 72"/></rect>
          <rect x="-4" y="-4" width="8" height="8" fill="#f2b632"><animateMotion dur="3.6s" repeatCount="indefinite" begin="0.8s" path="M 80 138 L 140 138 L 210 205 L 390 205 L 450 138 L 620 138 L 675 205"/></rect>
          <g class="bp-node" data-key="trigger" transform="translate(20, 112)"><rect width="120" height="52" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/><text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">1. Trigger</text><text x="12" y="40" fill="#88c8ff" font-size="10">Debug / Research</text></g>
          <g class="bp-node" data-key="m_mcp" transform="translate(210, 44)"><rect width="180" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">Memory OS MCP</text><text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">query_memory / save</text></g>
          <g class="bp-node" data-key="b_mcp" transform="translate(210, 177)"><rect width="180" height="56" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">BrainOS MCP</text><text x="12" y="42" fill="#fce4a0" font-size="10" font-family="monospace">query_brain / read_node</text></g>
          <g class="bp-node" data-key="ollama" transform="translate(450, 110)"><rect width="170" height="56" fill="#1e2436" stroke="#e64833" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">Hybrid Search</text><text x="12" y="42" fill="#fca5a5" font-size="10" font-family="monospace">BM25 + nomic-embed</text></g>
          <g class="bp-node" data-key="split" transform="translate(675, 44)"><rect width="185" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">Cloud .md × Local DB</text><text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">Zero SQLite Lock</text></g>
          <g class="bp-node" data-key="promote" transform="translate(675, 177)"><rect width="185" height="56" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/><text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">Promote + 24 KB Cap</text><text x="12" y="42" fill="#fce4a0" font-size="10" font-family="monospace">check_rule_budget.py</text></g>
        </svg>
      `
    },
    {
      id: "backupflow",
      label: "3. Backup & Restore Flow",
      defaultInfo: "GitHub stores text & Admin; Google Drive/iCloud stores binaries & .md notes; secrets and indexes stay local and rebuild via README.md.",
      nodes: {
        source: "Split project outputs into 3 tracks: text/code, media/notes, and local secrets/indexes.",
        git: "Track A (GitHub): Admin HQ, skills, hooks, RESTORE.md, and project source code.",
        drive: "Track B (Google Drive / iCloud): assets/, raw-data/, deliverables/, and pure .md memory vaults.",
        local: "Local-only zone: real API keys, Python .venv, and SQLite indexes never leave your machine.",
        restore: "New machine restore: clone GitHub + sync cloud drive, then let AI read README.md / RESTORE.md to rebuild."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 150 140 L 240 52 M 150 140 L 240 140 M 150 140 L 240 228 M 470 52 L 580 140 M 470 140 L 580 140 M 470 228 L 580 140" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 150 140 L 240 52 M 470 52 L 580 140" stroke="#2888e8" stroke-width="2.5"/>
          <path class="flow-line" d="M 150 140 L 240 140 M 470 140 L 580 140" stroke="#f2b632" stroke-width="2.5"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#88c8ff"><animateMotion dur="2.8s" repeatCount="indefinite" path="M 80 140 L 150 140 L 240 52 L 470 52 L 580 140 L 720 140"/></rect>
          <rect x="-4" y="-4" width="8" height="8" fill="#f2b632"><animateMotion dur="3.1s" repeatCount="indefinite" begin="0.7s" path="M 80 140 L 150 140 L 240 140 L 470 140 L 580 140 L 720 140"/></rect>
          <g class="bp-node" data-key="source" transform="translate(20, 114)"><rect width="130" height="52" fill="#1e2436" stroke="#fffdf7" stroke-width="2.5"/><text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">Asset Routing</text><text x="12" y="40" fill="#cbd5e1" font-size="10">3 Clean Tracks</text></g>
          <g class="bp-node" data-key="git" transform="translate(240, 26)"><rect width="230" height="52" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/><text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">Track A: GitHub</text><text x="12" y="40" fill="#88c8ff" font-size="10" font-family="monospace">Admin · src/ · docs/ · RESTORE.md</text></g>
          <g class="bp-node" data-key="drive" transform="translate(240, 114)"><rect width="230" height="52" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/><text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">Track B: Drive / iCloud</text><text x="12" y="40" fill="#fce4a0" font-size="10" font-family="monospace">assets/ · raw-data/ · .md vaults</text></g>
          <g class="bp-node" data-key="local" transform="translate(240, 202)"><rect width="230" height="52" fill="#1e2436" stroke="#d82820" stroke-width="2.5"/><text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">Local Only (No Cloud)</text><text x="12" y="40" fill="#fca5a5" font-size="10" font-family="monospace">.env secrets · .venv · SQLite DB</text></g>
          <g class="bp-node" data-key="restore" transform="translate(580, 108)"><rect width="275" height="64" fill="#1e2436" stroke="#38d868" stroke-width="3"/><text x="14" y="26" fill="#fffdf7" font-size="12.5" font-weight="700">5-Min Machine Restore</text><text x="14" y="46" fill="#88f8a8" font-size="10" font-family="monospace">README.md + getpass + Symlinks</text></g>
        </svg>
      `
    }
  ];

  let activeBpId = BLUEPRINTS[0].id;
  function draw() {
    const current = BLUEPRINTS.find((b) => b.id === activeBpId) || BLUEPRINTS[0];
    tabsEl.innerHTML = BLUEPRINTS.map((b) => `<button class="bp-tab ${b.id === activeBpId ? "is-active" : ""}" data-bp="${b.id}" type="button">${b.label}</button>`).join("");
    stageEl.innerHTML = current.svg;
    dialogEl.innerHTML = `<span class="bp-dialog-tag">FLOW INFO</span><p>${current.defaultInfo}</p>`;
    tabsEl.querySelectorAll(".bp-tab").forEach((btn) => {
      btn.addEventListener("click", () => { activeBpId = btn.dataset.bp; draw(); });
    });
    stageEl.querySelectorAll(".bp-node").forEach((node) => {
      node.addEventListener("click", () => {
        const key = node.dataset.key;
        dialogEl.innerHTML = `<span class="bp-dialog-tag">${key.toUpperCase()}</span><p>${current.nodes[key] || current.defaultInfo}</p>`;
      });
    });
  }
  draw();
}

function getStarterKitFiles() {
  const extraFiles = typeof window !== "undefined" && Array.isArray(window.STARTER_BUNDLE) ? window.STARTER_BUNDLE : [];
  return [
    {
      path: "ai-workflow-starter-kit/README.md",
      content: `# AI Workflow Starter Kit — Agent Installation Guide

> **How to use**: Unzip and tell your AI tool (Antigravity or Claude Code):
> **"Please read \`README.md\` in this folder and set up the entire system on my machine."**

## Agent Execution Protocol (Detect first, minimize questions)
1. **Silent Environment Check**: Detect OS, existing \`~/AgentProjects/Admin\`, iCloud Obsidian (\`$HOME/Library/Mobile Documents/iCloud~md~obsidian/Documents\`), Google Drive (\`$HOME/Library/CloudStorage/GoogleDrive-*\`), \`ollama\`, \`brew\`, \`npm\`, and \`python3\` (3.9–3.13). Never read or ask for real API keys.
2. **Ask ONE Mode Question**:
   - **A. Recommended Mode (Auto)**: Place \`Admin\` at \`~/AgentProjects/Admin\`, place \`Memory OS\` & \`BrainOS\` in iCloud Obsidian (fallback to Google Drive or \`~/AgentProjects/\`), keep SQLite indexes in \`~/.local/share/\`, symlink all rules/skills/hooks, install Ollama \`nomic-embed-text\` + \`setup-memory-engine.sh\`, install external skills, and run verification checks.
   - **B. Manual Mode**: Ask 3 questions first (Admin path, Memory/Brain vault path, which external tools to install) before executing.
3. **External Tools**:
   - \`agent-browser\`: \`npm install -g agent-browser && agent-browser install\` / \`npx vskill@latest install vercel-labs/agent-browser/agent-browser\` (https://github.com/vercel-labs/agent-browser)
   - \`systematic-debugging\`: \`npx skills add obra/superpowers --skill systematic-debugging\` (https://github.com/obra/superpowers)
   - \`unslop\`: https://github.com/heydamir/unslop
   - \`GitHub MCP\`: provide \`getpass\` terminal command for \`GITHUB_PAT\` (https://github.com/github/github-mcp-server)
   - \`Notion Plugin\`: guide user to sign in via Plugins Manager.
4. **Verify**: Run \`python3 "$HOME/AgentProjects/Admin/scripts/check_rule_budget.py"\` and \`python3 "$HOME/AgentProjects/Admin/scripts/check_hygiene.py"\`.
`
    },
    {
      path: "ai-workflow-starter-kit/install.sh",
      content: `#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_ADMIN="$HOME/AgentProjects/Admin"
mkdir -p "$HOME/AgentProjects"
[ -d "$TARGET_ADMIN" ] || cp -R "$ROOT_DIR/Admin" "$TARGET_ADMIN"
if command -v ollama >/dev/null 2>&1 && pgrep -x ollama >/dev/null 2>&1; then ollama pull nomic-embed-text || true; fi
chmod +x "$TARGET_ADMIN/scripts/setup-memory-engine.sh"
bash "$TARGET_ADMIN/scripts/setup-memory-engine.sh"
mkdir -p "$HOME/.gemini/config/skills" "$HOME/.claude"
ln -sfn "$TARGET_ADMIN/global/GEMINI.md" "$HOME/.gemini/GEMINI.md"
ln -sfn "$TARGET_ADMIN/global/CLAUDE.md" "$HOME/.claude/CLAUDE.md"
ln -sfn "$TARGET_ADMIN/hooks" "$HOME/.gemini/hooks"
for s in skill-plan skill-exec skill-verify skill-handover folder-tidy github-board; do
  [ -d "$TARGET_ADMIN/custom/$s" ] && ln -sfn "$TARGET_ADMIN/custom/$s" "$HOME/.gemini/config/skills/$s"
done
python3 "$TARGET_ADMIN/scripts/check_rule_budget.py" || true
python3 "$TARGET_ADMIN/scripts/check_hygiene.py" || true
echo "[install] Done! See README.md for external tools."
`
    },
    { path: "ai-workflow-starter-kit/Admin/RESTORE.md", content: "# Restore Guide\n\nSee root `README.md` or run `bash install.sh`.\n" },
    { path: "ai-workflow-starter-kit/templates/project-agents.md", content: TEMPLATES.find((t) => t.id === "project").code + "\n" },
    ...extraFiles
  ];
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBlob(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const file of files) {
    const nameBytes = encoder.encode(file.path);
    const dataBytes = encoder.encode(file.content);
    const crc = crc32(dataBytes);
    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
    lv.setUint32(14, crc, true); lv.setUint32(18, dataBytes.length, true); lv.setUint32(22, dataBytes.length, true); lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, dataBytes);
    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true);
    cv.setUint32(16, crc, true); cv.setUint32(20, dataBytes.length, true); cv.setUint32(24, dataBytes.length, true); cv.setUint16(28, nameBytes.length, true); cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);
    offset += lh.length + dataBytes.length;
  }
  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const er = new Uint8Array(22);
  const ev = new DataView(er.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
  return new Blob([...localParts, ...centralParts, er], { type: "application/zip" });
}

function downloadStarterKit(buttonEl) {
  const blob = buildZipBlob(getStarterKitFiles());
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "ai-workflow-starter-kit.zip";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  if (buttonEl) {
    const prev = buttonEl.textContent;
    buttonEl.textContent = "Downloading Starter Kit...";
    setTimeout(() => { buttonEl.textContent = prev; }, 1800);
  }
}

function setupDownloadButtons() {
  const heroBtn = document.getElementById("hero-download-btn");
  const packBtn = document.getElementById("pack-download-btn");
  if (heroBtn) heroBtn.addEventListener("click", () => downloadStarterKit(heroBtn));
  if (packBtn) packBtn.addEventListener("click", () => downloadStarterKit(packBtn));
}

function startLiveTicker() {
  const tickerEl = document.getElementById("live-ticker");
  if (!tickerEl) return;
  const messages = [
    "SYS.READY :: Admin syncing rules & memory",
    "Memory OS :: Retrieved past project pitfalls",
    "BrainOS :: Linked to Obsidian knowledge graph",
    "3A Guard :: Scope & budget checks green"
  ];
  let idx = 0;
  setInterval(() => { idx = (idx + 1) % messages.length; tickerEl.textContent = messages[idx]; }, 3200);
}

function setupParallaxAndScroll() {
  const scenes = Array.from(document.querySelectorAll(".scene[data-scene]"));
  const bgLayers = Array.from(document.querySelectorAll(".px-layer[data-speed]"));
  const progressBar = document.getElementById("scroll-progress");
  const hudWalker = document.getElementById("hud-walker");
  const hudChapter = document.getElementById("hud-chapter");
  const skyTint = document.getElementById("sky-tint");
  const counterEl = document.getElementById("scene-counter");
  const prevBtn = document.getElementById("prev-scene-btn");
  const nextBtn = document.getElementById("next-scene-btn");
  const navLinks = Array.from(document.querySelectorAll(".hud-nav a[data-goto]"));

  const CHAPTERS = [
    "CH.1 Start",
    "CH.2 Principles",
    "CH.3 Admin HQ",
    "CH.4 Dual Memory",
    "CH.5 3A Flow",
    "CH.6 Blueprints",
    "CH.7 6 Pillars",
    "CH.8 Backup",
    "CH.9 Starter Kit"
  ];

  let current = 0;
  let lastSwitchAt = 0;
  const total = Math.max(1, scenes.length);
  const isMobile = () => (window.innerWidth || 1200) <= 900;

  function goToScene(nextIdx) {
    if (isMobile()) {
      const target = scenes[Math.max(0, Math.min(total - 1, nextIdx))];
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    const prevIdx = current;
    current = clamped;
    const ratio = total > 1 ? current / (total - 1) : 0;

    scenes.forEach((sc, i) => {
      sc.classList.remove("is-active", "is-leaving");
      if (i === current) { sc.classList.add("is-active"); sc.scrollTop = 0; }
      else if (i === prevIdx && prevIdx !== current) { sc.classList.add("is-leaving"); }
    });

    navLinks.forEach((a) => a.classList.toggle("is-current", parseInt(a.dataset.goto || "-1", 10) === current));
    if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(1)}%`;
    if (hudWalker) {
      hudWalker.style.left = `${(3 + ratio * 94).toFixed(1)}%`;
      hudWalker.style.transform = `translate(-50%, ${current % 2 === 0 ? -2 : 2}px)`;
    }
    if (hudChapter) hudChapter.textContent = CHAPTERS[current] || CHAPTERS[0];
    if (counterEl) counterEl.textContent = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;
    if (skyTint) skyTint.style.opacity = (Math.sin(ratio * Math.PI) * 0.65).toFixed(2);

    const virtualY = current * 320;
    for (const layer of bgLayers) {
      const sy = parseFloat(layer.dataset.speed || "0");
      const sx = parseFloat(layer.dataset.xspeed || "0");
      layer.style.transform = `translate3d(${(virtualY * sx).toFixed(1)}px, ${(-virtualY * sy).toFixed(1)}px, 0)`;
    }
  }

  function tryStep(dir) {
    const now = Date.now();
    if (now - lastSwitchAt < 520) return;
    lastSwitchAt = now;
    goToScene(current + dir);
  }

  window.addEventListener("wheel", (e) => {
    if (isMobile() || Math.abs(e.deltaY) < 12) return;
    const scrollHost = (e.target && e.target.closest ? e.target.closest(".template-code") : null) || scenes[current];
    if (scrollHost && scrollHost.scrollHeight > scrollHost.clientHeight + 4) {
      const atTop = scrollHost.scrollTop <= 2;
      const atBottom = scrollHost.scrollTop + scrollHost.clientHeight >= scrollHost.scrollHeight - 2;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) return;
    }
    e.preventDefault();
    tryStep(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  window.addEventListener("keydown", (e) => {
    if (isMobile()) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); tryStep(1); }
    else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); tryStep(-1); }
  });

  if (prevBtn) prevBtn.addEventListener("click", () => goToScene(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToScene(current + 1));
  navLinks.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goToScene(parseInt(a.dataset.goto || "0", 10)); }));
  const heroMore = document.querySelector('.hero-actions a[href="#philosophy"]');
  if (heroMore) heroMore.addEventListener("click", (e) => { e.preventDefault(); goToScene(1); });

  goToScene(0);
}

document.body.dataset.mode = "dual";
renderPillars();
setupPillarSwipe();
renderBlueprint();
renderTemplates();
setupModeButtons();
setupCopyButton();
setupDownloadButtons();
startLiveTicker();
setupParallaxAndScroll();
