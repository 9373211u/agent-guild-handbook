const PILLARS = [
  {
    id: "ssot",
    title: "1. 設定總部 Admin（SSOT + Symlink）",
    subtitle: "改一次規則，所有 AI 工具同步生效",
    pain: "解決問題：換一個 AI 工具就要重講一次規矩、設定散落各處",
    plain:
      "把所有工作守則、技能規範（Skills）、檢查程式（Hooks）與外掛清單（MCP 範本）集中放在同一個總部資料夾，再用符號連結（Symlink）接給 Antigravity 與 Claude Code。換新電腦時，只要讓 AI 讀取還原指南（RESTORE.md）就能自動接回全部設定。",
    tech:
      "以 ~/AgentProjects/Admin 作為 Single Source of Truth：global/ 維護 GEMINI.md 與 CLAUDE.md、custom/ 與 external/ 分離自製與第三方 Skills、mcp/mcp.template.json 僅存結構與 ${ENV_VAR} 佔位符，真實憑證由使用者透過 getpass 輸入。",
    flow: ["修改 Admin 正本", "Symlink 即時映射", "各工具同步生效", "RESTORE.md 換機還原"]
  },
  {
    id: "backup",
    title: "2. 雙軌備份 + 三層目錄上限",
    subtitle: "純文字進 GitHub，大檔案進 Google Drive",
    pain: "解決問題：影音圖片塞爆版本庫、資料夾層級過深難以維護",
    plain:
      "GitHub 專心管理純文字與程式碼，Google Drive 專心管理圖片、錄音、簡報與大型試算表，兩邊透過捷徑（./assets）相連但實體分家，避免雲端同步破壞 Git 版本庫。專案資料夾最多 3 層，依功能命名，不建 temp/ 或 final/。",
    tech:
      "Git 版控區（~/AgentProjects/<project>/）與 Google Drive 同步區（My Drive/Projects/<project>/{assets,raw-data,deliverables}）實體隔離；.gitignore 鎖死排除 assets 軟連結、.env 與二進位大檔。",
    flow: ["依功能開 3 層目錄", "純文字進 GitHub", "大檔進 Drive + 建 ./assets", "金鑰與快取留本機"]
  },
  {
    id: "3a",
    title: "3. 3A 微型開發流 + Hook 防呆",
    subtitle: "先對齊範圍再實作，程式把關不靠口頭提醒",
    pain: "解決問題：AI 一次改動過多檔案導致破壞、未驗證就回報完工",
    plain:
      "每次只處理 1 至 3 個檔案的小範圍：先對齊目標（Plan）、再隔離實作且同錯卡關 3 次即停損（Exec）、最後由獨立檢查視角驗收（Verify）。關鍵規則交給自動檢查程式（Hook）把關，不消耗對話額度反覆提醒。",
    tech:
      "由 skill-plan、skill-exec、skill-verify 搭配 hooks/guard_3a.py 與 hooks/check_trad_chinese.py 執行確定性檢查；多 Agent 並行修改同一倉庫時強制使用 git worktree 隔離。",
    flow: ["Plan 鎖定 1–3 檔", "Exec 寫測與實作", "3 次未過即停損", "Verify 獨立驗收 + Hook"]
  },
  {
    id: "memory",
    title: "4. 雙庫記憶分流（Memory OS × BrainOS）",
    subtitle: "短期工程筆記 vs 長期知識圖譜",
    pain: "解決問題：每次開新對話都要重新解釋背景與歷史決策",
    plain:
      "用同一套搜尋引擎掛載兩本分開的筆記本：Memory OS 專記程式除錯與架構決定（global/ 與 projects/）；BrainOS 接上 Obsidian 管理個人研究與跨領域洞察。純文字 .md 放 iCloud 同步，SQLite 索引留在本機避免鎖死；Notion 只負責跨裝置看任務進度。",
    tech:
      "共用 Admin/scripts/memory_engine/mcp_server.py 掛載雙實例：memory-os（--mode memory，query_memory / save_memory）與 k-graph-os（--mode brain，query_brain / save_insight），索引隔離於 ~/.local/share/{memory-os,brain-os}/index，並以 check_rule_budget.py 守住 24 KB 規則上限。",
    flow: ["遇到問題先 query 查記憶", "純 .md 走雲端同步", "SQLite 索引留本機", "固定慣例升格回規範檔"]
  },
  {
    id: "services",
    title: "5. 按需服務總控台",
    subtitle: "禁止背景自啟，需要時再一鍵開關",
    pain: "解決問題：本機常駐過多背景服務佔用系統資源",
    plain:
      "所有本機小工具或 Server 都禁止設定開機自動啟動，統一登記到一份總清單，透過本機網頁總控台按需開啟或關閉。",
    tech:
      "透過 register-service.py 註冊至 services/services.json，由 control_server.py 與本機面板提供狀態檢查與啟停控制。",
    flow: ["register-service.py 登記", "寫入 services.json", "進總控台面板", "按需一鍵啟停"]
  },
  {
    id: "ux",
    title: "6. 白話雙軌與低負荷輸出",
    subtitle: "第一行直給結論與唯一明確下一步",
    pain: "解決問題：AI 回覆過長、充滿技術術語卻看不出當下要做的動作",
    plain:
      "規定 AI 第一行必須直接講結論或動作，不寫客套開場白；多步驟任務標註目前進度，技術名詞旁必附白話解釋，結尾只留一個明確的下一步。",
    tech:
      "將低認知負荷輸出規範與白話雙軌原則寫入全域規則檔，搭配單一問題收斂機制降低決策成本。",
    flow: ["第一行直給結論", "保留技術細節 + 白話翻譯", "標註目前步驟進度", "結尾給唯一明確下一步"]
  }
];

const TEMPLATES = [
  {
    id: "admin",
    label: "Admin 總部結構",
    desc: "建立 ~/AgentProjects/Admin 總部與 Symlink 接線",
    code: `~/AgentProjects/Admin/
├── AGENTS.md              # 總部協作規範
├── RESTORE.md             # 換機還原指南
├── global/                # GEMINI.md / CLAUDE.md（Symlink 連去各工具）
├── custom/                # 自製共用 Skills
├── external/              # 第三方 Skills（保留原樣）
├── projects/              # 特定專案專用規範
├── mcp/mcp.template.json  # 零金鑰 MCP 範本
├── hooks/                 # 自動把關程式（繁中、3A 防呆）
├── scripts/               # 共用記憶引擎、容量檢查、衛生檢查
└── services/              # 按需服務清單與本機總控台`
  },
  {
    id: "global",
    label: "全域工作規範",
    desc: "貼到 GEMINI.md 或 CLAUDE.md，建立核心協作紀律",
    code: `# 全域工作規範（Global Rules）

1. 設定總部（SSOT）：所有共用規則與 Skills 集中於 ~/AgentProjects/Admin，修改正本並同步 Symlink。
2. 安全紅線：嚴禁讀取、索取或寫入任何真實密碼、API Key、Token 或 .env 內容。
3. 事實求證：所有路徑、程式邏輯與指令結果必須先查證再回答；未驗證推論須明確標示。
4. 發問與止損：需要做決定時一次只問一個問題；同一問題連修 3 輪未解即停手確認。
5. 高行動力輸出：第一行直給重點或動作，無開場白；結尾只留一個明確下一步。
6. 白話雙軌：使用繁體中文，技術細節旁必附白話說明（這是什麼、為何動它、有何影響）。
7. 目錄與備份：專案最多 3 層；純文字進 GitHub、大檔進 Google Drive，嚴禁將 .git 放進雲端硬碟。`
  },
  {
    id: "project",
    label: "專案 AGENTS.md",
    desc: "放在每個新專案根目錄，定義邊界與驗證方式",
    code: `# <專案名稱> 專案規範

本專案目標：<用一句白話說明這個專案要解決什麼問題>

1. 目錄邊界：維持 3 層以內結構（src/、docs/、tests/），不建 temp/ 或 final/ 等模糊資料夾。
2. 雙軌備份：純文字與程式碼進 Git；大型素材或成品放 Google Drive，透過 ./assets 連結存取。
3. 任務切分：動手前先鎖定 1 至 3 個檔案的範圍與驗收條件，完成後跑完驗證再回報。
4. 白話回報：說明改了什麼、怎麼驗證，以及下一個建議動作。`
  },
  {
    id: "mcp",
    label: "MCP 安全範本",
    desc: "含 k-graph-os（BrainOS）與 memory-os（Memory OS）雙實例設定，金鑰用 ${ENV_VAR}",
    code: `{
  "_comment": "敏感金鑰一律使用 \${ENV_VAR} 佔位符；Memory OS 與 BrainOS 共用同一套引擎，透過參數隔離。",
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
    label: "3A 任務範本",
    desc: "Plan → Exec → Verify 三步驟檢查表",
    code: `## 1. Plan（鎖定微範圍）
- 只動 1 至 3 個檔案、聚焦 1 個行為
- 寫出 Given / When / Then 驗收條件與驗證指令

## 2. Exec（隔離實作 + 三振停損）
- 先寫測試或驗證條件，再寫實作
- 同一個錯誤修 3 次沒過就停手回報，不硬猜

## 3. Verify（獨立驗收）
- 用乾淨視角跑完所有相關測試
- 用白話回報結果與唯一明確的下一步`
  }
];

let activePillarId = PILLARS[0].id;
let activeTemplateId = TEMPLATES[0].id;

function renderPillars(scrollActiveTab = false) {
  const listEl = document.getElementById("pillar-list");
  const detailEl = document.getElementById("pillar-detail");

  listEl.innerHTML = PILLARS.map(
    (p) => `
      <button class="pillar-item ${p.id === activePillarId ? "is-active" : ""}" data-id="${p.id}" type="button">
        <strong>${p.title}</strong>
        <span>${p.subtitle}</span>
      </button>
    `
  ).join("");

  const currentIdx = Math.max(0, PILLARS.findIndex((p) => p.id === activePillarId));
  const current = PILLARS[currentIdx] || PILLARS[0];
  detailEl.classList.remove("is-pop");
  void detailEl.offsetWidth;
  detailEl.classList.add("is-pop");
  const flowHtml = (current.flow || [])
    .map((step, i) => {
      const arrow = i < current.flow.length - 1 ? '<span class="df-arrow">→</span>' : "";
      return `<span class="df-step">${step}</span>${arrow}`;
    })
    .join("");

  detailEl.innerHTML = `
    <h3>${current.title}</h3>
    <span class="pain-badge">${current.pain}</span>
    <div class="block-plain">
      <span class="block-title">白話說明</span>
      <p>${current.plain}</p>
    </div>
    <div class="block-tech">
      <span class="block-title">技術實作</span>
      <p>${current.tech}</p>
    </div>
    <div class="detail-flow-wrap">
      <span class="detail-flow-title">細部運作流程</span>
      <div class="detail-flow">${flowHtml}</div>
    </div>
    <div class="mobile-swipe-hint">← 手指左右滑動切換（${currentIdx + 1} / ${PILLARS.length}）→</div>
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

  detailEl.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches || !e.touches[0]) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  detailEl.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

      const idx = Math.max(0, PILLARS.findIndex((p) => p.id === activePillarId));
      const nextIdx = dx < 0 ? (idx + 1) % PILLARS.length : (idx - 1 + PILLARS.length) % PILLARS.length;
      activePillarId = PILLARS[nextIdx].id;
      renderPillars(true);
    },
    { passive: true }
  );
}

function renderTemplates() {
  const tabsEl = document.getElementById("template-tabs");
  const descEl = document.getElementById("template-desc");
  const codeEl = document.getElementById("template-code");

  tabsEl.innerHTML = TEMPLATES.map(
    (t) => `
      <button class="tab-btn ${t.id === activeTemplateId ? "is-active" : ""}" data-id="${t.id}" type="button">
        ${t.label}
      </button>
    `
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
    const code = document.getElementById("template-code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      copyBtn.textContent = "已複製";
      setTimeout(() => {
        copyBtn.textContent = "複製範本";
      }, 1500);
    } catch {
      copyBtn.textContent = "請手動選取複製";
    }
  });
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

function renderBlueprint() {
  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  const dialogEl = document.getElementById("bp-dialog");
  if (!tabsEl || !stageEl || !dialogEl) return;

  const BLUEPRINTS = [
    {
      id: "overview",
      label: "0. 系統全景總圖",
      defaultInfo: "整套系統的端到端架構：Admin 總部注入規範 → AI 引擎依任務大小走 3A 或大型藍圖 → Hooks 自動把關 → 寫回 Memory OS 與雙軌備份。",
      nodes: {
        admin: "Admin 設定總部（SSOT）：統一管理全域規則、Skills、Hooks 與 MCP 範本，透過 Symlink 同步給 Antigravity 與 Claude Code。",
        user: "開發者指令（Prompt）：你只需要用白話描述需求，系統會自動判斷這是 1–3 檔微任務，還是跨模組大型專案。",
        runtime: "AI 執行引擎（Runtime）：自動載入全域規範與專案 AGENTS.md，並檢查規則總量是否低於 24 KB 預算上限。",
        exec3a: "3A 微任務節奏：鎖定 1–3 檔範圍，依序執行 Plan（驗收條件）→ Exec（TDD 與三振停損）→ Verify（獨立檢查）。",
        scale: "大型專案節奏：先畫系統藍圖與凍結介面契約，再拆成 3A 子任務並用 git worktree 隔離並行開發。",
        memory: "雙庫記憶引擎：Memory OS 記住踩坑與決策，BrainOS 連結個人知識圖譜，共用 Ollama 本機向量搜尋。",
        backup: "雙軌備份系統：GitHub 管純文字與程式碼，Google Drive / iCloud 管大檔與純 .md 筆記，憑證與 SQLite 索引留本機。",
        hooks: "Hooks 自動防呆閘門：guard_3a.py、check_rule_budget.py 與 check_trad_chinese.py 在背景把關，不靠 AI 自覺。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 330" fill="none">
          <defs>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="330" rx="8" fill="#020817"/>
          <path d="M 112 106 L 112 134 L 244 134" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#arr-blue)"/>
          <path d="M 112 162 L 112 134 L 244 134" stroke="#60a5fa" stroke-width="1.5"/>
          <path d="M 448 118 L 472 118 L 472 69 L 492 69" stroke="#34d399" stroke-width="1.5" marker-end="url(#arr-green)"/>
          <path d="M 448 150 L 472 150 L 472 193 L 492 193" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arr-amber)"/>
          <path d="M 686 69 L 730 69" stroke="#34d399" stroke-width="1.5" marker-end="url(#arr-green)"/>
          <path d="M 686 193 L 730 193" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arr-amber)"/>
          <path d="M 591 154 L 591 112" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#arr-amber)"/>
          <path d="M 815 112 L 815 150" stroke="rgba(255,255,255,0.32)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M 591 232 L 591 260" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M 348 264 L 348 180" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#arr-blue)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="3.4s" repeatCount="indefinite" path="M 112 106 L 112 134 L 248 134 L 448 118 L 472 118 L 472 69 L 734 69"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.8s" repeatCount="indefinite" begin="1.1s" path="M 112 162 L 112 134 L 248 134 L 448 150 L 472 150 L 472 193 L 734 193"/></circle>

          <g class="bp-node" data-key="admin" transform="translate(24, 30)">
            <rect width="176" height="76" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">Admin 設定總部</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10.5" font-family="monospace">SSOT · Symlink</text>
            <text x="14" y="62" fill="#94a3b8" font-size="10">規範 / Skills / Hooks</text>
          </g>
          <g class="bp-node" data-key="user" transform="translate(24, 162)">
            <rect width="176" height="66" rx="6" fill="#071534" stroke="rgba(255,255,255,0.34)" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12.5" font-weight="700">開發者指令</text>
            <text x="14" y="46" fill="#cbd5e1" font-size="10.5" font-family="monospace">Prompt · 白話需求</text>
          </g>
          <g class="bp-node" data-key="runtime" transform="translate(248, 92)">
            <rect width="200" height="84" rx="6" fill="#0b1f4d" stroke="#60a5fa" stroke-width="1.8"/>
            <text x="16" y="28" fill="#f8fafc" font-size="13" font-weight="700">AI 執行引擎</text>
            <text x="16" y="48" fill="#93c5fd" font-size="10.5" font-family="monospace">Antigravity / Claude</text>
            <text x="16" y="67" fill="#cbd5e1" font-size="10">自動注入規範 · 24 KB 預算</text>
          </g>
          <g class="bp-node" data-key="exec3a" transform="translate(496, 30)">
            <rect width="190" height="78" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">3A 微任務節奏</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10.5" font-family="monospace">Plan → Exec → Verify</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">≤ 3 檔 · 三振停損</text>
          </g>
          <g class="bp-node" data-key="scale" transform="translate(496, 154)">
            <rect width="190" height="78" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">大型專案節奏</text>
            <text x="14" y="45" fill="#fde68a" font-size="10.5" font-family="monospace">Blueprint + Contract</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">git worktree 隔離並行</text>
          </g>
          <g class="bp-node" data-key="memory" transform="translate(734, 30)">
            <rect width="162" height="78" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">雙庫記憶引擎</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10.5" font-family="monospace">Memory × BrainOS</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">Ollama + SQLite 索引</text>
          </g>
          <g class="bp-node" data-key="backup" transform="translate(734, 154)">
            <rect width="162" height="78" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12.5" font-weight="700">雙軌備份系統</text>
            <text x="14" y="45" fill="#fde68a" font-size="10.5" font-family="monospace">GitHub × Drive</text>
            <text x="14" y="63" fill="#94a3b8" font-size="10">RESTORE 5 分鐘還原</text>
          </g>
          <g class="bp-node" data-key="hooks" transform="translate(24, 264)">
            <rect width="872" height="42" rx="6" fill="#050e24" stroke="rgba(96,165,250,0.45)" stroke-width="1.5"/>
            <text x="18" y="25" fill="#93c5fd" font-size="11.5" font-weight="700">Hooks 自動防呆閘門</text>
            <text x="180" y="25" fill="#cbd5e1" font-size="11" font-family="monospace">guard_3a.py · check_rule_budget.py (24 KB) · check_trad_chinese.py · save_memory 回寫閉環</text>
          </g>
        </svg>
      `
    },
    {
      id: "lifecycle",
      label: "1. 完整任務生命週期",
      defaultInfo: "從你下達指令開始：遇模糊需求或高風險設計可先選配 /grilling → skill-arena → 再進 3A 規劃（含波及檢查）→ 實作與三振停損 → Hook 把關 → Memory OS。",
      nodes: {
        user: "你下達任務指令（Prompt）：系統自動注入 Admin/global 全域規範與當前專案 AGENTS.md。",
        precheck: "選配前置（/grilling → skill-arena）：需求模糊時用 /grilling 一次一題問透 What/Why；做法分歧時用 skill-arena 派 2–3 個分身平行對打、擇優嫁接後再進 Plan。",
        plan: "Plan 階段：先寫出 Given/When/Then 驗收條件、跨檔案波及檢查（Blast Radius）與安全前提分級（僅推測／已指認／已實測），禁止直接改碼。",
        scope: "判斷菱形（範圍 ≤ 3 檔？）：若超過 3 個檔案或跨多個行為，必須先拆分任務才准進入 Exec。",
        exec: "Exec 階段：在隔離視角執行 TDD（Red → Green），嚴禁超出 Plan 鎖定範圍。",
        strike: "判斷菱形（連錯 3 次？）：若同一錯誤連修 3 次仍未通過，觸發三振停損，回報假設請人類拍板。",
        verify: "Verify 階段：由乾淨檢查員跑測試，並經 guard_3a.py 與 check_trad_chinese.py 把關。",
        mem: "完成後將踩坑根因與決策寫回 Memory OS，並用「結論＋唯一明確下一步」回報給你。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="lc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="lc-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
            <marker id="lc-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#f87171"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 144 72 L 180 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 320 72 L 358 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 478 72 L 516 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 656 72 L 694 72" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 814 72 L 872 72 L 872 224 L 728 224" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 484 224 L 428 224" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#lc-blue)"/>
          <path d="M 420 110 L 420 146 L 252 146 L 252 104" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#lc-amber)"/>
          <path d="M 756 110 L 756 146 L 672 146" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#lc-red)"/>
          <path d="M 84 100 L 84 182" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 4" marker-end="url(#lc-blue)"/>
          <path d="M 160 218 L 172 218 L 172 132 L 220 132 L 220 104" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 4" marker-end="url(#lc-blue)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="4.2s" repeatCount="indefinite" path="M 84 72 L 872 72 L 872 224 L 304 224"/></circle>

          <g class="bp-node" data-key="user" transform="translate(24, 44)">
            <rect width="120" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">1. 下達指令</text>
            <text x="14" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">Admin SSOT</text>
          </g>
          <g class="bp-node" data-key="plan" transform="translate(184, 44)">
            <rect width="136" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">2. Plan 規劃</text>
            <text x="14" y="43" fill="#93c5fd" font-size="10" font-family="monospace">Given/When/Then</text>
          </g>
          <g class="bp-node" data-key="scope" transform="translate(362, 34)">
            <polygon points="58,0 116,38 58,76 0,38" fill="#0b1f4d" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="58" y="35" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">≤ 3 檔?</text>
            <text x="58" y="51" text-anchor="middle" fill="#94a3b8" font-size="9.5">否 → 拆分</text>
          </g>
          <g class="bp-node" data-key="exec" transform="translate(520, 44)">
            <rect width="136" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">3. Exec 實作</text>
            <text x="14" y="43" fill="#fde68a" font-size="10" font-family="monospace">Red → Green</text>
          </g>
          <g class="bp-node" data-key="strike" transform="translate(698, 34)">
            <polygon points="58,0 116,38 58,76 0,38" fill="#0b1f4d" stroke="#f87171" stroke-width="1.5"/>
            <text x="58" y="35" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">錯 3 次?</text>
            <text x="58" y="51" text-anchor="middle" fill="#94a3b8" font-size="9.5">是 → 停損</text>
          </g>

          <rect x="282" y="135" width="108" height="22" rx="4" fill="#020817" stroke="rgba(251,191,36,0.45)" stroke-width="1"/>
          <text x="336" y="150" text-anchor="middle" fill="#fde68a" font-size="10">否：退回拆分</text>

          <rect x="526" y="135" width="142" height="22" rx="4" fill="#020817" stroke="rgba(248,113,113,0.45)" stroke-width="1"/>
          <text x="597" y="150" text-anchor="middle" fill="#fca5a5" font-size="10">是：停損回報人類</text>

          <g class="bp-node" data-key="precheck" transform="translate(24, 186)">
            <rect width="136" height="66" rx="6" fill="#071534" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3"/>
            <text x="10" y="22" fill="#f8fafc" font-size="11" font-weight="700">0. 選配前置</text>
            <text x="10" y="39" fill="#38bdf8" font-size="9.5" font-family="monospace">/grilling (定題)</text>
            <text x="10" y="54" fill="#93c5fd" font-size="9.5" font-family="monospace">→ skill-arena (比稿)</text>
          </g>
          <g class="bp-node" data-key="verify" transform="translate(484, 196)">
            <rect width="240" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">4. Verify + Hooks 把關</text>
            <text x="16" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">guard_3a · check_trad_chinese</text>
          </g>
          <g class="bp-node" data-key="mem" transform="translate(184, 196)">
            <rect width="240" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">5. 寫回 Memory OS &amp; 回報</text>
            <text x="16" y="43" fill="#93c5fd" font-size="10" font-family="monospace">save_memory · 唯一明確下一步</text>
          </g>
        </svg>
      `
    },
    {
      id: "macroflow",
      label: "2. 大型專案開發流程",
      defaultInfo: "遇到橫跨 2 個以上模組或超過 3 張票的大型專案：先畫總藍圖 → 首票鎖定溝通合約 → 拆 3A 小票並以 git worktree 並行 → 驗收比對藍圖無漂移。",
      nodes: {
        scale: "Scale Gate 判斷：當專案橫跨 ≥ 2 個獨立模組或超過 3 張微任務票時，啟動大型專案節奏。",
        blueprint: "1. 輕量總藍圖（docs/blueprint.md）：定義模組邊界與里程碑；複合產品拆為 docs/blueprints/*.md（最多兩層）。",
        contract: "2. 首票先鎖溝通合約：第一張 3A 票先定好模組之間的 API、資料格式與型別合約，避免各自開發完卻接不起來。",
        wt1: "3A. 模組 A 並行開發：依藍圖拆出 1–3 檔小施工單，在獨立的 git worktree 工作區走 Plan → Exec → Verify。",
        wt2: "3B. 模組 B 並行開發：另一位代理在獨立 git worktree 同步開發，因溝通合約已鎖定，彼此不會互踩檔案。",
        verify: "4. 合併與藍圖驗收：合併 worktree 後，由獨立 Verify 代理跑測試並比對 docs/blueprint.md，確認實作沒有偏離設計。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="mc-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="mc-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="mc-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 176 148 L 204 148" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#mc-blue)"/>
          <path d="M 376 148 L 404 148" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#mc-blue)"/>
          <path d="M 576 148 L 592 148 L 592 76 L 604 76" stroke="#34d399" stroke-width="1.5" marker-end="url(#mc-green)"/>
          <path d="M 576 148 L 592 148 L 592 220 L 604 220" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#mc-amber)"/>
          <path d="M 752 76 L 768 76 L 768 134 L 780 134" stroke="#34d399" stroke-width="1.5" marker-end="url(#mc-green)"/>
          <path d="M 752 220 L 768 220 L 768 162 L 780 162" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#mc-amber)"/>

          <circle r="3.5" fill="#34d399"><animateMotion dur="3.6s" repeatCount="indefinite" path="M 100 148 L 592 148 L 592 76 L 768 76 L 768 134 L 784 134"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="4.0s" repeatCount="indefinite" begin="1.0s" path="M 100 148 L 592 148 L 592 220 L 768 220 L 768 162 L 784 162"/></circle>

          <g class="bp-node" data-key="scale" transform="translate(24, 118)">
            <rect width="152" height="60" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">Scale Gate</text>
            <text x="14" y="45" fill="#fde68a" font-size="10" font-family="monospace">≥ 2 模組 / &gt; 3 票</text>
          </g>
          <g class="bp-node" data-key="blueprint" transform="translate(208, 118)">
            <rect width="168" height="60" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">1. 輕量總藍圖</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">docs/blueprint.md</text>
          </g>
          <g class="bp-node" data-key="contract" transform="translate(408, 118)">
            <rect width="168" height="60" rx="6" fill="#0b1f4d" stroke="#60a5fa" stroke-width="1.8"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">2. 首票鎖溝通合約</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">API · 型別 · Schema</text>
          </g>
          <g class="bp-node" data-key="wt1" transform="translate(608, 48)">
            <rect width="144" height="56" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="12" y="25" fill="#f8fafc" font-size="11.5" font-weight="700">3A. 模組 A 並行</text>
            <text x="12" y="43" fill="#6ee7b7" font-size="10" font-family="monospace">git worktree · 3A</text>
          </g>
          <g class="bp-node" data-key="wt2" transform="translate(608, 192)">
            <rect width="144" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="12" y="25" fill="#f8fafc" font-size="11.5" font-weight="700">3B. 模組 B 並行</text>
            <text x="12" y="43" fill="#fde68a" font-size="10" font-family="monospace">git worktree · 3A</text>
          </g>
          <g class="bp-node" data-key="verify" transform="translate(784, 108)">
            <rect width="112" height="80" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.6"/>
            <text x="12" y="30" fill="#f8fafc" font-size="12" font-weight="700">4. 合併驗收</text>
            <text x="12" y="49" fill="#6ee7b7" font-size="10" font-family="monospace">對照藍圖</text>
            <text x="12" y="65" fill="#94a3b8" font-size="9.5">無偏離才過關</text>
          </g>
        </svg>
      `
    },
    {
      id: "memoryflow",
      label: "3. 雙庫記憶讀寫與同步流",
      defaultInfo: "Memory OS 與 BrainOS 共用引擎但徹底隔離：純 .md 放 iCloud 同步，SQLite 索引留本機，穩定慣例再升格回規範檔。",
      nodes: {
        trigger: "遇到新問題、除錯、技術選型或研究查詢時，主動觸發記憶檢索。",
        m_mcp: "Memory OS（--mode memory）：透過 query_memory 檢索 global/ 與 projects/ 歷史踩坑紀錄。",
        b_mcp: "BrainOS（--mode brain）：透過 query_brain 與 read_node 讀取 Obsidian 長期知識圖譜（僅作脈絡參考）。",
        ollama: "共用混合搜尋引擎：結合 BM25 關鍵字與 Ollama（nomic-embed-text）本機向量語意搜尋。",
        split: "資料與索引分離：純文字 .md 放 iCloud 跨機同步；SQLite 索引留在本機 ~/.local/share/ 避免鎖死。",
        promote: "記憶升格閘門：若某條動態記憶成為固定慣例，升格寫回 AGENTS.md 或 GEMINI.md，並由 check_rule_budget.py 守住 24 KB 上限。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="mm-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#34d399"/>
            </marker>
            <marker id="mm-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 164 148 L 192 148 L 192 78 L 216 78" stroke="#34d399" stroke-width="1.5" marker-end="url(#mm-green)"/>
          <path d="M 164 148 L 192 148 L 192 218 L 216 218" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#mm-amber)"/>
          <path d="M 420 78 L 452 78 L 452 134 L 480 134" stroke="#34d399" stroke-width="1.5" marker-end="url(#mm-green)"/>
          <path d="M 420 218 L 452 218 L 452 162 L 480 162" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#mm-amber)"/>
          <path d="M 670 134 L 698 134 L 698 78 L 722 78" stroke="#34d399" stroke-width="1.5" marker-end="url(#mm-green)"/>
          <path d="M 670 162 L 698 162 L 698 218 L 722 218" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#mm-amber)"/>

          <circle r="3.5" fill="#34d399"><animateMotion dur="3.4s" repeatCount="indefinite" path="M 94 148 L 192 148 L 192 78 L 452 78 L 452 134 L 698 134 L 698 78 L 726 78"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.8s" repeatCount="indefinite" begin="0.9s" path="M 94 148 L 192 148 L 192 218 L 452 218 L 452 162 L 698 162 L 698 218 L 726 218"/></circle>

          <g class="bp-node" data-key="trigger" transform="translate(24, 120)">
            <rect width="140" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">1. 觸發查詢</text>
            <text x="14" y="43" fill="#93c5fd" font-size="10">除錯 / 選型 / 研究</text>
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
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">共用混合搜尋引擎</text>
            <text x="14" y="45" fill="#93c5fd" font-size="10" font-family="monospace">BM25 + nomic-embed</text>
          </g>
          <g class="bp-node" data-key="split" transform="translate(726, 48)">
            <rect width="170" height="60" rx="6" fill="#071534" stroke="#34d399" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">iCloud .md × 本機索引</text>
            <text x="14" y="45" fill="#6ee7b7" font-size="10" font-family="monospace">防 SQLite 多機鎖死</text>
          </g>
          <g class="bp-node" data-key="promote" transform="translate(726, 188)">
            <rect width="170" height="60" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="14" y="26" fill="#f8fafc" font-size="12" font-weight="700">升格回規範 + 24 KB</text>
            <text x="14" y="45" fill="#fde68a" font-size="10" font-family="monospace">check_rule_budget.py</text>
          </g>
        </svg>
      `
    },
    {
      id: "backupflow",
      label: "4. 跨機備份與還原資料流",
      defaultInfo: "GitHub 管純文字與 Admin 總部，Google Drive / iCloud 管大檔與純 .md 筆記，真實金鑰與索引永遠留本機，換機靠 RESTORE.md 秒速重建。",
      nodes: {
        source: "所有專案產出與設定分為三類：純文字程式碼、大型素材筆記、敏感憑證與本機索引。",
        git: "軌道 A（GitHub）：存放 Admin 總部、Skills、Hooks、RESTORE.md 與各專案純文字程式碼。",
        drive: "軌道 B（Google Drive / iCloud）：存放 assets/、raw-data/、deliverables/ 與 Memory/BrainOS 純 .md 筆記。",
        local: "本機隔離區：真實 API Key、Python .venv 與 SQLite 索引絕不進雲端，防止外洩與鎖死。",
        restore: "換新電腦還原：拉下 GitHub + 登入雲端硬碟，讓 AI 讀取 RESTORE.md（或 README.md）自動接回全部 Symlink 與索引。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 920 296" fill="none">
          <defs>
            <marker id="bk-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#60a5fa"/>
            </marker>
            <marker id="bk-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#fbbf24"/>
            </marker>
            <marker id="bk-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#f87171"/>
            </marker>
          </defs>
          <rect width="920" height="296" rx="8" fill="#020817"/>
          <path d="M 164 148 L 194 148 L 194 62 L 220 62" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#bk-blue)"/>
          <path d="M 164 148 L 220 148" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#bk-amber)"/>
          <path d="M 164 148 L 194 148 L 194 234 L 220 234" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#bk-red)"/>

          <path d="M 504 62 L 542 62 L 542 134 L 576 134" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#bk-blue)"/>
          <path d="M 504 148 L 576 148" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#bk-amber)"/>
          <path d="M 504 234 L 542 234 L 542 162 L 576 162" stroke="#f87171" stroke-width="1.5" stroke-dasharray="5 5" marker-end="url(#bk-red)"/>

          <circle r="3.5" fill="#60a5fa"><animateMotion dur="3.1s" repeatCount="indefinite" path="M 94 148 L 194 148 L 194 62 L 542 62 L 542 134 L 580 134"/></circle>
          <circle r="3.5" fill="#fbbf24"><animateMotion dur="3.4s" repeatCount="indefinite" begin="0.8s" path="M 94 148 L 580 148"/></circle>

          <g class="bp-node" data-key="source" transform="translate(24, 120)">
            <rect width="140" height="56" rx="6" fill="#071534" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
            <text x="14" y="25" fill="#f8fafc" font-size="12" font-weight="700">專案資產分類</text>
            <text x="14" y="43" fill="#cbd5e1" font-size="10">三軌嚴格分流</text>
          </g>
          <g class="bp-node" data-key="git" transform="translate(224, 34)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">軌道 A：GitHub 版控區</text>
            <text x="16" y="43" fill="#93c5fd" font-size="10" font-family="monospace">Admin · src/ · docs/ · RESTORE.md</text>
          </g>
          <g class="bp-node" data-key="drive" transform="translate(224, 120)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">軌道 B：Google Drive / iCloud</text>
            <text x="16" y="43" fill="#fde68a" font-size="10" font-family="monospace">assets/ · raw-data/ · 純 .md 筆記</text>
          </g>
          <g class="bp-node" data-key="local" transform="translate(224, 206)">
            <rect width="280" height="56" rx="6" fill="#071534" stroke="#f87171" stroke-width="1.5"/>
            <text x="16" y="25" fill="#f8fafc" font-size="12" font-weight="700">本機隔離（絕不上雲端）</text>
            <text x="16" y="43" fill="#fca5a5" font-size="10" font-family="monospace">.env 金鑰 · .venv · SQLite 索引</text>
          </g>
          <g class="bp-node" data-key="restore" transform="translate(580, 112)">
            <rect width="316" height="72" rx="6" fill="#0b1f4d" stroke="#34d399" stroke-width="1.8"/>
            <text x="18" y="30" fill="#f8fafc" font-size="13" font-weight="700">新電腦 5 分鐘還原</text>
            <text x="18" y="50" fill="#6ee7b7" font-size="10.5" font-family="monospace">RESTORE.md + getpass + Symlink</text>
          </g>
        </svg>
      `
    }
  ];

  let activeBpId = BLUEPRINTS[0].id;

  function draw() {
    const current = BLUEPRINTS.find((b) => b.id === activeBpId) || BLUEPRINTS[0];
    tabsEl.innerHTML = BLUEPRINTS.map(
      (b) => `<button class="bp-tab ${b.id === activeBpId ? "is-active" : ""}" data-bp="${b.id}" type="button">${b.label}</button>`
    ).join("");
    stageEl.innerHTML = current.svg;
    dialogEl.innerHTML = `<span class="bp-dialog-tag">FLOW INFO</span><p>${current.defaultInfo}</p>`;

    tabsEl.querySelectorAll(".bp-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBpId = btn.dataset.bp;
        draw();
      });
    });

    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const nodeEls = stageEl.querySelectorAll(".bp-node");
    const selectNode = (node) => {
      nodeEls.forEach((n) => n.classList.remove("is-active"));
      node.classList.add("is-active");
      const key = node.dataset.key;
      const msg = current.nodes[key] || current.defaultInfo;
      dialogEl.innerHTML = `<span class="bp-dialog-tag">${key.toUpperCase()}</span><p>${msg}</p>`;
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

function getStarterKitFiles() {
  const extraFiles =
    typeof window !== "undefined" && Array.isArray(window.STARTER_BUNDLE)
      ? window.STARTER_BUNDLE
      : [];

  return [
    {
      path: "ai-workflow-starter-kit/README.md",
      content: `# AI Workflow Starter Kit — 給 AI Agent 的完整安裝指南

> **使用者操作方式**：解壓縮後，直接對你的 AI 工具（Antigravity 或 Claude Code）說：
> **「請讀取這個資料夾的 \`README.md\`，幫我把這套系統安裝到我的電腦。」**

---

## 給 AI Agent 的執行指令（請嚴格遵守）

你正在協助使用者部署 **Admin（設定總部）+ Memory OS（工程記憶）+ BrainOS（個人知識圖譜）** 完整系統。
**原則：能自己偵測的環境資訊（作業系統、資料夾是否存在、brew/ollama/npm 是否已安裝）絕不發問；嚴禁讀取、索取或寫入任何真實 API Key / Token。**

### 第 0 步：先靜默偵測環境（不要問使用者）
請先用唯讀指令檢查：
1. 作業系統（macOS / Linux / Windows）。
2. \`~/AgentProjects/Admin\` 是否已存在。
3. 雲端硬碟路徑是否存在：
   - iCloud Obsidian：\`$HOME/Library/Mobile Documents/iCloud~md~obsidian/Documents\`
   - Google Drive：\`$HOME/Library/CloudStorage/GoogleDrive-*\`
4. 本機是否已安裝 \`ollama\`、\`brew\`、\`npm\`、\`python3\`（3.9～3.13）。

### 第 1 步：只問使用者這一個問題（選擇安裝模式）
向使用者簡報你偵測到的環境，並請他二選一：
- **A. 推薦模式（全自動，選這個後不再發問，直接裝到好）**
- **B. 手動模式（先回答以下 3 個客製化問題再開始安裝）**
  1. \`Admin\` 總部要放在哪個路徑？（預設 \`~/AgentProjects/Admin\`）
  2. \`Memory OS\` 與 \`BrainOS\` 純 \`.md\` 筆記要放哪裡？（iCloud Obsidian / Google Drive / 本機 \`~/AgentProjects/\`）
  3. 需要順便安裝哪些外部工具？（\`agent-browser\`、\`systematic-debugging\`、\`unslop\`、\`GitHub MCP\`、\`Notion\`）

---

### 第 2 步：決定路徑（推薦模式自動決策規則）
- **Admin 總部路徑**：\`~/AgentProjects/Admin\`（若已存在則先比對差異，不盲目覆蓋使用者既有設定）。
- **Memory OS & BrainOS 筆記路徑（Vault）**：
  1. 若偵測到 iCloud Obsidian 目錄 → 預設放 \`$HOME/Library/Mobile Documents/iCloud~md~obsidian/Documents/Memory OS\` 與 \`.../BrainOS\`。
  2. 否則若偵測到 Google Drive → 放進 \`GoogleDrive-.../My Drive/AI-Memory/{Memory OS,BrainOS}\`。
  3. 若兩者皆無 → 放進 \`~/AgentProjects/Memory OS\` 與 \`~/AgentProjects/BrainOS\`。
- **本機索引與虛擬環境（絕不放進雲端同步，防止 SQLite 鎖死）**：固定放 \`~/.local/share/{memory-engine,memory-os,brain-os}\`。

---

### 第 3 步：搬移總部並建立全部 Symlink
1. 將本壓縮包的 \`Admin/\` 移至或複製至目標 \`~/AgentProjects/Admin/\`。
2. 建立全域規則、全部 6 個自訂 Skills 與 Hooks 的 Symlink：
\`\`\`bash
mkdir -p "$HOME/.gemini/config/skills" "$HOME/.claude"
ln -sfn "$HOME/AgentProjects/Admin/global/GEMINI.md" "$HOME/.gemini/GEMINI.md"
ln -sfn "$HOME/AgentProjects/Admin/global/CLAUDE.md" "$HOME/.claude/CLAUDE.md"
ln -sfn "$HOME/AgentProjects/Admin/hooks" "$HOME/.gemini/hooks"

for s in skill-plan skill-exec skill-verify skill-handover folder-tidy github-board; do
  ln -sfn "$HOME/AgentProjects/Admin/custom/$s" "$HOME/.gemini/config/skills/$s"
done
\`\`\`

---

### 第 4 步：安裝 Ollama、Memory OS 與 BrainOS 雙庫引擎
1. 若本機無 \`ollama\` 且有 \`brew\`，執行 \`brew install ollama\`；若無 \`brew\`，提示使用者至 https://ollama.com/download 安裝。
2. 確認 Ollama 服務啟動後拉取向量嵌入模型：
   \`\`\`bash
   ollama pull nomic-embed-text
   \`\`\`
3. 帶入第 2 步決定的 Vault 路徑，執行引擎初始化腳本（會自動建立 \`.venv\`、\`Memory OS/global\`、\`Memory OS/projects\`、\`BrainOS\` 與寫入 \`~/.gemini/config/mcp_config.json\`）：
   \`\`\`bash
   BRAIN_VAULT_DIR="<BrainOS路徑>" MEMORY_VAULT_DIR="<Memory OS路徑>" \\
     bash "$HOME/AgentProjects/Admin/scripts/setup-memory-engine.sh"
   \`\`\`

---

### 第 5 步：安裝外部 Skills、MCP 與 Plugins（推薦模式預設全裝或引導）
| 類型 | 名稱 | 安裝指令／方式 | 官方來源連結 |
| :--- | :--- | :--- | :--- |
| **Skill** | \`agent-browser\` | \`npm install -g agent-browser && agent-browser install\`<br>\`npx vskill@latest install vercel-labs/agent-browser/agent-browser\` | https://github.com/vercel-labs/agent-browser |
| **Skill** | \`systematic-debugging\` | \`npx skills add obra/superpowers --skill systematic-debugging\` | https://github.com/obra/superpowers |
| **Skill** | \`unslop\` | 下載放入 \`Admin/external/unslop\` 並建 Symlink 至 \`~/.gemini/config/skills/unslop\` | https://github.com/heydamir/unslop |
| **MCP** | \`github\` | 依 \`Admin/mcp/mcp.template.json\` 設定，**提供 \`getpass\` 終端機指令由使用者自行輸入 \`GITHUB_PAT\`** | https://github.com/github/github-mcp-server |
| **Plugin** | \`Notion\` | 引導使用者於 Antigravity Plugins Manager 登入授權 | Antigravity Marketplace |

---

### 第 6 步：驗證與交付回報
執行以下兩個確定性檢查腳本確認全部正常：
\`\`\`bash
python3 "$HOME/AgentProjects/Admin/scripts/check_rule_budget.py"
python3 "$HOME/AgentProjects/Admin/scripts/check_hygiene.py"
\`\`\`
最後用白話條列回報使用者：已安裝的路徑、已接好的 Symlink、Memory OS / BrainOS 位置，以及需要使用者手動輸入金鑰或登入的項目（如 \`ollama serve\`、GitHub PAT、Notion 登入）。
`
    },
    {
      path: "ai-workflow-starter-kit/install.sh",
      content: `#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_ADMIN="$HOME/AgentProjects/Admin"

mkdir -p "$HOME/AgentProjects"
if [ "$ROOT_DIR/Admin" != "$TARGET_ADMIN" ]; then
  if [ -d "$TARGET_ADMIN" ]; then
    echo "[install] 偵測到已存在 $TARGET_ADMIN，將保留現有檔案。"
  else
    cp -R "$ROOT_DIR/Admin" "$TARGET_ADMIN"
    echo "[install] 已複製 Admin 總部至 $TARGET_ADMIN"
  fi
fi

if ! command -v ollama >/dev/null 2>&1; then
  if command -v brew >/dev/null 2>&1; then
    echo "[install] 正在透過 Homebrew 安裝 Ollama..."
    brew install ollama
  else
    echo "[install] 請先安裝 Ollama：https://ollama.com/download"
  fi
fi

if command -v ollama >/dev/null 2>&1; then
  if pgrep -x ollama >/dev/null 2>&1; then
    ollama pull nomic-embed-text || true
  else
    echo "[install] 提示：請啟動 'ollama serve' 後執行 'ollama pull nomic-embed-text'"
  fi
fi

chmod +x "$TARGET_ADMIN/scripts/setup-memory-engine.sh"
bash "$TARGET_ADMIN/scripts/setup-memory-engine.sh"

mkdir -p "$HOME/.gemini/config/skills" "$HOME/.claude"
ln -sfn "$TARGET_ADMIN/global/GEMINI.md" "$HOME/.gemini/GEMINI.md"
ln -sfn "$TARGET_ADMIN/global/CLAUDE.md" "$HOME/.claude/CLAUDE.md"
ln -sfn "$TARGET_ADMIN/hooks" "$HOME/.gemini/hooks"
for s in skill-plan skill-exec skill-verify skill-handover folder-tidy github-board; do
  if [ -d "$TARGET_ADMIN/custom/$s" ]; then
    ln -sfn "$TARGET_ADMIN/custom/$s" "$HOME/.gemini/config/skills/$s"
  fi
done

python3 "$TARGET_ADMIN/scripts/check_rule_budget.py" || true
python3 "$TARGET_ADMIN/scripts/check_hygiene.py" || true

echo "[install] 全部設定完成！詳細說明請參閱 README.md。"
`
    },
    {
      path: "ai-workflow-starter-kit/Admin/RESTORE.md",
      content: `# 新電腦／同事環境還原指南

請直接參閱並執行根目錄的 \`README.md\`，或執行 \`bash install.sh\`。
`
    },
    {
      path: "ai-workflow-starter-kit/templates/project-agents.md",
      content: TEMPLATES.find((t) => t.id === "project").code + "\n"
    },
    ...extraFiles
  ];
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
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

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  let centralSize = 0;
  for (const part of centralParts) {
    centralSize += part.length;
  }

  const endRecord = new Uint8Array(22);
  const ev = new DataView(endRecord.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, endRecord], { type: "application/zip" });
}

function downloadStarterKit(buttonEl) {
  const blob = buildZipBlob(getStarterKitFiles());
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ai-workflow-starter-kit.zip";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  if (buttonEl) {
    const prev = buttonEl.textContent;
    buttonEl.textContent = "已開始下載 Starter Kit";
    setTimeout(() => {
      buttonEl.textContent = prev;
    }, 1800);
  }
}

function setupDownloadButtons() {
  const heroBtn = document.getElementById("hero-download-btn");
  const packBtn = document.getElementById("pack-download-btn");
  if (heroBtn) {
    heroBtn.addEventListener("click", () => downloadStarterKit(heroBtn));
  }
  if (packBtn) {
    packBtn.addEventListener("click", () => downloadStarterKit(packBtn));
  }
}
