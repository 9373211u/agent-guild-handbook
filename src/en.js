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

function renderPillars(scrollActiveTab = false) {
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
      renderPillars(true);
    });
  });

  const activeTab = listEl.querySelector(".pillar-item.is-active");
  if (scrollActiveTab && activeTab && listEl.scrollTo && (window.innerWidth || 1200) <= 900) {
    const targetLeft = activeTab.offsetLeft - (listEl.clientWidth - activeTab.offsetWidth) / 2;
    listEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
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
    renderPillars(true);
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
      id: "overview",
      label: "0. System Overview",
      defaultInfo: "End-to-end architecture: Admin HQ injects rules -> AI Runtime routes to 3A or Large-Project flow -> Hooks enforce gates -> Memory OS & Dual Backup.",
      nodes: {
        admin: "Admin HQ (SSOT): centralizes global rules, skills, hooks, and MCP templates via symlinks to Antigravity and Claude Code.",
        user: "Developer Prompt: describe your goal in plain language; the system routes between 1–3 file 3A tasks and multi-module blueprints.",
        runtime: "AI Runtime: auto-injects global rules and project AGENTS.md while enforcing the 24 KB rule budget.",
        exec3a: "3A Micro-Task Rhythm: lock 1–3 files, then run Plan (Given/When/Then) -> Exec (TDD + 3-strike stop) -> Verify.",
        scale: "Large-Project Rhythm: draft system blueprint and freeze contracts first, then run parallel 3A slices in isolated git worktrees.",
        memory: "Dual Memory Engine: Memory OS tracks engineering lessons; BrainOS links long-term Obsidian knowledge via local Ollama search.",
        backup: "Dual-Track Backup: GitHub stores text & code; Google Drive/iCloud stores binaries & .md notes; secrets & SQLite stay local.",
        hooks: "Automated Hook Gates: guard_3a.py, check_rule_budget.py, and check_trad_chinese.py enforce discipline automatically."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 330" fill="none">
          <defs>
            <marker id="en-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="en-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="en-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="330" rx="8" fill="#020817"/>
          <path d="M 112 106 L 112 134 L 244 134" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#en-arr-blue)"/>
          <path d="M 112 162 L 112 134 L 244 134" stroke="#60a5fa" stroke-width="1.5"/>
          <path d="M 448 118 L 472 118 L 472 69 L 492 69" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-arr-green)"/>
          <path d="M 448 150 L 472 150 L 472 193 L 492 193" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-arr-amber)"/>
          <path d="M 686 69 L 730 69" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-arr-green)"/>
          <path d="M 686 193 L 730 193" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-arr-amber)"/>
          <path d="M 591 154 L 591 112" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#en-arr-amber)"/>
          <path d="M 815 112 L 815 150" stroke="rgba(255,255,255,0.32)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M 591 232 L 591 260" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M 348 264 L 348 180" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#en-arr-blue)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="3.4s" repeatCount="indefinite" path="M 112 106 L 112 134 L 248 134 L 448 118 L 472 118 L 472 69 L 734 69"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.8s" repeatCount="indefinite" begin="1.1s" path="M 112 162 L 112 134 L 248 134 L 448 150 L 472 150 L 472 193 L 734 193"/></circle>

          <g class="bp-node" data-key="admin" transform="translate(24, 30)">
            <rect width="176" height="76" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">Admin HQ (SSOT)</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10.5" font-family="monospace">SSOT · Symlinks</text>
            <text x="14" y="62" fill="#94a3b8" font-size="10">Rules / Skills / Hooks</text>
          </g>
          <g class="bp-node" data-key="user" transform="translate(24, 162)">
            <rect width="176" height="66" rx="6" fill="#071534" stroke="rgba(255,255,255,0.34)" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12.5" font-weight="700">Developer Prompt</text>
            <text x="14" y="46" fill="#cbd5e1" font-size="10.5" font-family="monospace">Plain-Language Task</text>
          </g>
          <g class="bp-node" data-key="runtime" transform="translate(248, 92)">
            <rect width="200" height="84" rx="6" fill="#0b1f4d" stroke="#60a5fa" stroke-width="1.8"/>
            <text x="16" y="28" fill="#f8fafc" font-size="13" font-weight="700">AI Runtime Engine</text>
            <text x="16" y="48" fill="#93c5fd" font-size="10.5" font-family="monospace">Antigravity / Claude</text>
            <text x="16" y="67" fill="#cbd5e1" font-size="10">Auto Rules · 24 KB Cap</text>
          </g>
          <g class="bp-node" data-key="exec3a" transform="translate(496, 30)">
            <rect width="190" height="78" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">3A Micro-Task Flow</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10.5" font-family="monospace">Plan -&gt; Exec -&gt; Verify</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">&lt;= 3 files · 3-Strike</text>
          </g>
          <g class="bp-node" data-key="scale" transform="translate(496, 154)">
            <rect width="190" height="78" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">Large-Project Flow</text>
            <text x="14" y="45" fill="#fde68a" font-size="10.5" font-family="monospace">Blueprint + Contract</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">git worktree isolation</text>
          </g>
          <g class="bp-node" data-key="memory" transform="translate(734, 30)">
            <rect width="162" height="78" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">Dual Memory</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10.5" font-family="monospace">Memory × BrainOS</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">Ollama + Local SQLite</text>
          </g>
          <g class="bp-node" data-key="backup" transform="translate(734, 154)">
            <rect width="162" height="78" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">Dual-Track Backup</text>
            <text x="14" y="45" fill="#fde68a" font-size="10.5" font-family="monospace">GitHub × Drive</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">5-Min Restore</text>
          </g>
          <g class="bp-node" data-key="hooks" transform="translate(24, 264)">
            <rect width="872" height="42" rx="6" fill="#050e24" stroke="rgba(96,165,250,0.45)" stroke-width="1.5"/>
            <text x="18" y="25" fill="#93c5fd" font-size="11.5" font-weight="700">Automated Hook Gates</text>
            <text x="196" y="25" fill="#cbd5e1" font-size="11" font-family="monospace">guard_3a.py · check_rule_budget.py (24 KB) · check_trad_chinese.py · save_memory</text>
          </g>
        </svg>
      `
    },
    {
      id: "lifecycle",
      label: "1. Full Task Lifecycle",
      defaultInfo: "From prompt to completion: optional /grilling -> skill-arena -> Plan (1–3 files + Blast Radius) -> Exec (3-strike stop-loss) -> Verify + Hooks -> Memory OS.",
      nodes: {
        user: "Prompt submitted: Admin global rules and project AGENTS.md are loaded automatically.",
        precheck: "Optional pre-3A gates (/grilling -> skill-arena): run /grilling one question per turn if scope is fuzzy, and/or skill-arena (2–3 parallel agents + graft) when competing designs exist.",
        plan: "Plan phase: define Given/When/Then acceptance criteria, blast-radius safety premise (guessed / cited / tested), and verification commands before editing.",
        scope: "Decision (<= 3 files?): if a task spans more than 3 files or multiple modules, split it or draft a blueprint first.",
        exec: "Exec phase: run isolated TDD (Red -> Green) strictly inside the approved file scope.",
        strike: "Decision (3 failures?): if the same error fails 3 times, stop immediately and report hypotheses to the user.",
        verify: "Verify phase: a clean subagent runs tests, checks blueprint drift, and runs guard_3a.py + check_trad_chinese.py.",
        mem: "Save reusable root causes to Memory OS and reply with the result plus one clear next step."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="en-lc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="en-lc-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
            <marker id="en-lc-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#f87171"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 144 72 L 180 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 320 72 L 358 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 478 72 L 516 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 656 72 L 694 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 814 72 L 872 72 L 872 224 L 728 224" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 484 224 L 428 224" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-lc-blue)"/>
          <path d="M 420 110 L 420 146 L 252 146 L 252 104" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#en-lc-amber)"/>
          <path d="M 756 110 L 756 146 L 672 146" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#en-lc-red)"/>
          <path d="M 84 100 L 84 182" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 4" marker-end="url(#en-lc-blue)"/>
          <path d="M 160 218 L 172 218 L 172 132 L 220 132 L 220 104" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 4" marker-end="url(#en-lc-blue)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="4.2s" repeatCount="indefinite" path="M 84 72 L 872 72 L 872 224 L 304 224"/></circle>

          <g class="bp-node" data-key="user" transform="translate(24, 44)">
            <rect width="120" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">1. Prompt</text>
            <text x="14" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">Admin SSOT</text>
          </g>
          <g class="bp-node" data-key="plan" transform="translate(184, 44)">
            <rect width="136" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">2. Plan</text>
            <text x="14" y="43" fill="#93c5fd" font-size="10" font-family="monospace">Given/When/Then</text>
          </g>
          <g class="bp-node" data-key="scope" transform="translate(362, 34)">
            <polygon points="58,0 116,38 58,76 0,38" fill="#0b1f4d" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="58" y="35" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">&lt;= 3 files?</text>
            <text x="58" y="51" text-anchor="middle" fill="#94a3b8" font-size="9.5">No -&gt; Split</text>
          </g>
          <g class="bp-node" data-key="exec" transform="translate(520, 44)">
            <rect width="136" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">3. Exec</text>
            <text x="14" y="43" fill="#fde68a" font-size="10" font-family="monospace">Red -&gt; Green</text>
          </g>
          <g class="bp-node" data-key="strike" transform="translate(698, 34)">
            <polygon points="58,0 116,38 58,76 0,38" fill="#0b1f4d" stroke="#f87171" stroke-width="1.5"/>
            <text x="58" y="35" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">3 fails?</text>
            <text x="58" y="51" text-anchor="middle" fill="#94a3b8" font-size="9.5">Yes -&gt; Stop</text>
          </g>

          <rect x="282" y="135" width="108" height="22" rx="4" fill="#020817" stroke="rgba(251,191,36,0.45)" stroke-width="1"/>
          <text x="336" y="150" text-anchor="middle" fill="#fde68a" font-size="10">No: Split Task</text>

          <rect x="526" y="135" width="142" height="22" rx="4" fill="#020817" stroke="rgba(248,113,113,0.45)" stroke-width="1"/>
          <text x="597" y="150" text-anchor="middle" fill="#fca5a5" font-size="10">Yes: Stop &amp; Escalate</text>

          <g class="bp-node" data-key="precheck" transform="translate(24, 186)">
            <rect width="136" height="66" rx="6" fill="#071534" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="10" y="22" fill="#f8fafc" font-size="11" font-weight="700">0. Optional Pre-3A</text>
            <text x="10" y="39" fill="#38bdf8" font-size="9.5" font-family="monospace">/grilling (What/Why)</text>
            <text x="10" y="54" fill="#93c5fd" font-size="9.5" font-family="monospace">-&gt; skill-arena (How)</text>
          </g>
          <g class="bp-node" data-key="verify" transform="translate(484, 196)">
            <rect width="240" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">4. Verify + Hooks</text>
            <text x="16" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">guard_3a · blueprint check</text>
          </g>
          <g class="bp-node" data-key="mem" transform="translate(184, 196)">
            <rect width="240" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">5. Save Memory &amp; Report</text>
            <text x="16" y="43" fill="#93c5fd" font-size="10" font-family="monospace">save_memory · 1 next step</text>
          </g>
        </svg>
      `
    },
    {
      id: "macroflow",
      label: "2. Macro Project Workflow",
      defaultInfo: "For projects spanning 2+ modules or > 3 tickets: draft a lightweight blueprint -> lock inter-module contracts in ticket #1 -> split 3A tickets with git worktree -> verify against blueprint drift.",
      nodes: {
        scale: "Scale Gate: triggered when a project spans >= 2 independent modules or > 3 micro-tasks.",
        blueprint: "1. Lightweight Blueprint (docs/blueprint.md): defines module boundaries and milestones (or docs/blueprints/*.md for composite products).",
        contract: "2. Lock Contracts First: ticket #1 defines shared APIs, data schemas, and types before module internals are built.",
        wt1: "3A. Module A Parallel Track: 1-3 file 3A micro-tasks running inside an isolated git worktree.",
        wt2: "3B. Module B Parallel Track: another agent works in its own git worktree without file collisions.",
        verify: "4. Merge & Blueprint Check: skill-verify runs deterministic tests and checks that interfaces did not drift from docs/blueprint.md."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="en-mc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="en-mc-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="en-mc-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 176 148 L 204 148" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-mc-blue)"/>
          <path d="M 376 148 L 404 148" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#en-mc-blue)"/>
          <path d="M 576 148 L 592 148 L 592 76 L 604 76" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-mc-green)"/>
          <path d="M 576 148 L 592 148 L 592 220 L 604 220" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-mc-amber)"/>
          <path d="M 752 76 L 768 76 L 768 134 L 780 134" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-mc-green)"/>
          <path d="M 752 220 L 768 220 L 768 162 L 780 162" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-mc-amber)"/>

          <circle r="3.5" fill="#34d399"><animateMotion dur="3.6s" repeatCount="indefinite" path="M 100 148 L 592 148 L 592 76 L 768 76 L 768 134 L 784 134"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="4.0s" repeatCount="indefinite" begin="1.0s" path="M 100 148 L 592 148 L 592 220 L 768 220 L 768 162 L 784 162"/></circle>

          <g class="bp-node" data-key="scale" transform="translate(24, 118)">
            <rect width="152" height="60" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Scale Gate</text>
            <text x="14" y="45" fill="#fde68a" font-size="10" font-family="monospace">&gt;= 2 mod / &gt; 3 tickets</text>
          </g>
          <g class="bp-node" data-key="blueprint" transform="translate(208, 118)">
            <rect width="168" height="60" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">1. Blueprint</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">docs/blueprint.md</text>
          </g>
          <g class="bp-node" data-key="contract" transform="translate(408, 118)">
            <rect width="168" height="60" rx="6" fill="#0b1f4d" stroke="#60a5fa" stroke-width="1.8"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">2. Lock Contracts</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">API · Types · Schema</text>
          </g>
          <g class="bp-node" data-key="wt1" transform="translate(608, 48)">
            <rect width="144" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="12" y="25" fill="#f8fafc" font-size="11.5" font-weight="700">3A. Module A</text>
            <text x="12" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">git worktree · 3A</text>
          </g>
          <g class="bp-node" data-key="wt2" transform="translate(608, 192)">
            <rect width="144" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="12" y="25" fill="#f8fafc" font-size="11.5" font-weight="700">3B. Module B</text>
            <text x="12" y="43" fill="#fde68a" font-size="10" font-family="monospace">git worktree · 3A</text>
          </g>
          <g class="bp-node" data-key="verify" transform="translate(784, 108)">
            <rect width="112" height="80" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.6"/>
            <text x="12" y="30" fill="#f8fafc" font-size="12" font-weight="700">4. Verify</text>
            <text x="12" y="49" fill="#6ee7b7" font-size="10" font-family="monospace">Blueprint</text>
            <text x="12" y="65" fill="#94a3b8" font-size="9.5">No Drift Check</text>
          </g>
        </svg>
      `
    },
    {
      id: "memoryflow",
      label: "3. Dual Memory Sync Flow",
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
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="en-mm-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="en-mm-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 164 148 L 192 148 L 192 78 L 216 78" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-mm-green)"/>
          <path d="M 164 148 L 192 148 L 192 218 L 216 218" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-mm-amber)"/>
          <path d="M 420 78 L 452 78 L 452 134 L 480 134" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-mm-green)"/>
          <path d="M 420 218 L 452 218 L 452 162 L 480 162" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-mm-amber)"/>
          <path d="M 670 134 L 698 134 L 698 78 L 722 78" stroke="#34d399" stroke-width="1.5" marker-end="url(#en-mm-green)"/>
          <path d="M 670 162 L 698 162 L 698 218 L 722 218" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-mm-amber)"/>

          <circle r="3.5" fill="#34d399"><animateMotion dur="3.4s" repeatCount="indefinite" path="M 94 148 L 192 148 L 192 78 L 452 78 L 452 134 L 698 134 L 698 78 L 726 78"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.8s" repeatCount="indefinite" begin="0.9s" path="M 94 148 L 192 148 L 192 218 L 452 218 L 452 162 L 698 162 L 698 218 L 726 218"/></circle>

          <g class="bp-node" data-key="trigger" transform="translate(24, 120)">
            <rect width="140" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">1. Trigger</text>
            <text x="14" y="43" fill="#93c5fd" font-size="10">Debug / Research</text>
          </g>
          <g class="bp-node" data-key="m_mcp" transform="translate(220, 48)">
            <rect width="200" height="60" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Memory OS MCP</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10" font-family="monospace">query_memory / save</text>
          </g>
          <g class="bp-node" data-key="b_mcp" transform="translate(220, 188)">
            <rect width="200" height="60" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">BrainOS MCP</text>
            <text x="14" y="45" fill="#fde68a" font-size="10" font-family="monospace">query_brain / read_node</text>
          </g>
          <g class="bp-node" data-key="ollama" transform="translate(484, 118)">
            <rect width="186" height="60" rx="6" fill="#0b1f4d" stroke="#60a5fa" stroke-width="1.8"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Hybrid Search</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">BM25 + nomic-embed</text>
          </g>
          <g class="bp-node" data-key="split" transform="translate(726, 48)">
            <rect width="170" height="60" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Cloud .md × Local DB</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10" font-family="monospace">Zero SQLite Lock</text>
          </g>
          <g class="bp-node" data-key="promote" transform="translate(726, 188)">
            <rect width="170" height="60" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Promote + 24 KB Cap</text>
            <text x="14" y="45" fill="#fde68a" font-size="10" font-family="monospace">check_rule_budget.py</text>
          </g>
        </svg>
      `
    },
    {
      id: "backupflow",
      label: "4. Backup & Restore Flow",
      defaultInfo: "GitHub stores text & Admin; Google Drive/iCloud stores binaries & .md notes; secrets and indexes stay local and rebuild via README.md.",
      nodes: {
        source: "Split project outputs into 3 tracks: text/code, media/notes, and local secrets/indexes.",
        git: "Track A (GitHub): Admin HQ, skills, hooks, RESTORE.md, and project source code.",
        drive: "Track B (Google Drive / iCloud): assets/, raw-data/, deliverables/, and pure .md memory vaults.",
        local: "Local-only zone: real API keys, Python .venv, and SQLite indexes never leave your machine.",
        restore: "New machine restore: clone GitHub + sync cloud drive, then let AI read README.md / RESTORE.md to rebuild."
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="en-bk-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="en-bk-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
            <marker id="en-bk-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#f87171"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 164 148 L 194 148 L 194 62 L 220 62" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#en-bk-blue)"/>
          <path d="M 164 148 L 220 148" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-bk-amber)"/>
          <path d="M 164 148 L 194 148 L 194 234 L 220 234" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#en-bk-red)"/>

          <path d="M 504 62 L 542 62 L 542 134 L 576 134" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#en-bk-blue)"/>
          <path d="M 504 148 L 576 148" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#en-bk-amber)"/>
          <path d="M 504 234 L 542 234 L 542 162 L 576 162" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#en-bk-red)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="3.1s" repeatCount="indefinite" path="M 94 148 L 194 148 L 194 62 L 542 62 L 542 134 L 580 134"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.4s" repeatCount="indefinite" begin="0.8s" path="M 94 148 L 580 148"/></circle>

          <g class="bp-node" data-key="source" transform="translate(24, 120)">
            <rect width="140" height="56" rx="6" fill="#071534" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">Asset Routing</text>
            <text x="14" y="43" fill="#cbd5e1" font-size="10">3 Clean Tracks</text>
          </g>
          <g class="bp-node" data-key="git" transform="translate(224, 34)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">Track A: GitHub</text>
            <text x="16" y="43" fill="#93c5fd" font-size="10" font-family="monospace">Admin · src/ · docs/ · RESTORE.md</text>
          </g>
          <g class="bp-node" data-key="drive" transform="translate(224, 120)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">Track B: Drive / iCloud</text>
            <text x="16" y="43" fill="#fde68a" font-size="10" font-family="monospace">assets/ · raw-data/ · .md vaults</text>
          </g>
          <g class="bp-node" data-key="local" transform="translate(224, 206)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#f87171" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">Local Only (No Cloud)</text>
            <text x="16" y="43" fill="#fca5a5" font-size="10" font-family="monospace">.env secrets · .venv · SQLite DB</text>
          </g>
          <g class="bp-node" data-key="restore" transform="translate(580, 112)">
            <rect width="316" height="72" rx="6" fill="#0b1f4d" stroke="#34d399" stroke-width="1.8"/>
            <text x="18" y="30" fill="#f8fafc" font-size="13" font-weight="700">5-Min Machine Restore</text>
            <text x="18" y="50" fill="#6ee7b7" font-size="10.5" font-family="monospace">README.md + getpass + Symlinks</text>
          </g>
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
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const nodeEls = stageEl.querySelectorAll(".bp-node");
    const selectNode = (node) => {
      nodeEls.forEach((n) => n.classList.remove("is-active"));
      node.classList.add("is-active");
      const key = node.dataset.key;
      dialogEl.innerHTML = `<span class="bp-dialog-tag">${key.toUpperCase()}</span><p>${current.nodes[key] || current.defaultInfo}</p>`;
    };

    nodeEls.forEach((node) => {
      if (canHover) {
        node.addEventListener("mouseenter", () => selectNode(node));
      }
      node.addEventListener("click", () => selectNode(node));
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

function setupNavigation() {
  const scenes = Array.from(document.querySelectorAll(".scene[data-scene]"));
  const navLinks = Array.from(document.querySelectorAll(".header-nav a[data-goto]"));
  const triggers = Array.from(document.querySelectorAll("[data-goto]"));
  const navToggle = document.getElementById("nav-toggle");
  const headerNav = document.getElementById("header-nav");

  const setMenuOpen = (open) => {
    if (!navToggle || !headerNav) return;
    headerNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.textContent = open ? "✕" : "☰";
  };

  if (navToggle && headerNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = headerNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    document.addEventListener("click", (e) => {
      if (!headerNav.classList.contains("is-open")) return;
      if (!e.target.closest(".site-header")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && headerNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if ((window.innerWidth || 1200) > 900 && headerNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  triggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setMenuOpen(false);
      const idx = parseInt(el.dataset.goto || "0", 10);
      const target = scenes[idx];
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = entry.target.dataset.scene;
            navLinks.forEach((a) => a.classList.toggle("is-current", a.dataset.goto === idx));
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    scenes.forEach((s) => io.observe(s));
  }
}

document.body.dataset.mode = "dual";
renderPillars();
setupPillarSwipe();
renderBlueprint();
renderTemplates();
setupModeButtons();
setupCopyButton();
setupDownloadButtons();
setupNavigation();
