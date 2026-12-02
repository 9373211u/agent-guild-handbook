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

function renderPillars() {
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
      renderPillars();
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
startLiveTicker();
setupParallaxAndScroll();

function renderBlueprint() {
  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  const dialogEl = document.getElementById("bp-dialog");
  if (!tabsEl || !stageEl || !dialogEl) return;

  const BLUEPRINTS = [
    {
      id: "lifecycle",
      label: "1. 完整任務生命週期",
      defaultInfo: "從你下達指令開始：載入 Admin 規範 → 3A 規劃鎖定範圍 → 實作與三振停損 → Hook 自動把關 → 寫回 Memory OS。",
      nodes: {
        user: "你下達任務指令（Prompt）：系統自動注入 Admin/global 全域規範與當前專案 AGENTS.md。",
        plan: "Plan 階段：先寫出 Given/When/Then 驗收條件與驗證指令，禁止直接改碼。",
        scope: "判斷菱形（範圍 ≤ 3 檔？）：若超過 3 個檔案或跨多個行為，必須先拆分任務才准進入 Exec。",
        exec: "Exec 階段：在隔離視角執行 TDD（Red → Green），嚴禁超出 Plan 鎖定範圍。",
        strike: "判斷菱形（連錯 3 次？）：若同一錯誤連修 3 次仍未通過，觸發三振停損，回報假設請人類拍板。",
        verify: "Verify 階段：由乾淨檢查員跑測試，並經 guard_3a.py 與 check_trad_chinese.py 把關。",
        mem: "完成後將踩坑根因與決策寫回 Memory OS，並用「結論＋唯一明確下一步」回報給你。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 110 70 L 180 70 M 300 70 L 365 70 M 455 70 L 520 70 M 640 70 L 690 70 M 780 70 L 820 70 L 820 185 L 680 185" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 110 70 L 180 70 M 300 70 L 365 70 M 455 70 L 520 70 M 640 70 L 690 70" stroke="#38d868" stroke-width="2.5"/>
          <path d="M 410 106 L 410 160 L 240 160 L 240 100" stroke="#f2b632" stroke-width="2" stroke-dasharray="6 6"/>
          <path d="M 735 106 L 735 160 L 580 160" stroke="#d82820" stroke-width="2" stroke-dasharray="6 6"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#4ade80"><animateMotion dur="3.6s" repeatCount="indefinite" path="M 70 70 L 735 70 L 820 70 L 820 185 L 620 185"/></rect>

          <g class="bp-node" data-key="user" transform="translate(18, 44)">
            <rect width="102" height="52" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">1. 下達指令</text>
            <text x="12" y="40" fill="#88f8a8" font-size="10" font-family="monospace">Admin SSOT</text>
          </g>
          <g class="bp-node" data-key="plan" transform="translate(175, 44)">
            <rect width="125" height="52" fill="#1e2436" stroke="#e64833" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">2. Plan 規劃</text>
            <text x="12" y="40" fill="#fca5a5" font-size="10" font-family="monospace">Given/When/Then</text>
          </g>
          <g class="bp-node" data-key="scope" transform="translate(360, 34)">
            <polygon points="50,0 100,36 50,72 0,36" fill="#23293d" stroke="#f2b632" stroke-width="2.5"/>
            <text x="20" y="34" fill="#fce4a0" font-size="11" font-weight="700">≤ 3 檔?</text>
            <text x="24" y="48" fill="#cbd5e1" font-size="9.5">否→重拆</text>
          </g>
          <g class="bp-node" data-key="exec" transform="translate(515, 44)">
            <rect width="125" height="52" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">3. Exec 實作</text>
            <text x="12" y="40" fill="#fde68a" font-size="10" font-family="monospace">Red → Green</text>
          </g>
          <g class="bp-node" data-key="strike" transform="translate(685, 34)">
            <polygon points="50,0 100,36 50,72 0,36" fill="#23293d" stroke="#d82820" stroke-width="2.5"/>
            <text x="17" y="34" fill="#fca5a5" font-size="11" font-weight="700">錯 3 次?</text>
            <text x="22" y="48" fill="#cbd5e1" font-size="9.5">是→停損</text>
          </g>
          <g class="bp-node" data-key="verify" transform="translate(460, 158)">
            <rect width="215" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">4. Verify + Hooks 把關</text>
            <text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">guard_3a · check_trad_chinese</text>
          </g>
          <g class="bp-node" data-key="mem" transform="translate(175, 158)">
            <rect width="220" height="56" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">5. 寫回 Memory OS &amp; 回報</text>
            <text x="12" y="42" fill="#88c8ff" font-size="10" font-family="monospace">save_memory · 唯一明確下一步</text>
          </g>
          <path d="M 460 185 L 395 185" stroke="#2888e8" stroke-width="3"/>
          <text x="260" y="148" fill="#f2b632" font-size="10">否：退回拆分</text>
          <text x="588" y="148" fill="#fca5a5" font-size="10">是：立即停損回報人類</text>
        </svg>
      `
    },
    {
      id: "memoryflow",
      label: "2. 雙庫記憶讀寫與同步流",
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
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 140 138 L 210 72 M 140 138 L 210 205 M 390 72 L 450 138 M 390 205 L 450 138 M 620 138 L 675 72 M 620 138 L 675 205" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 140 138 L 210 72 M 390 72 L 450 138 M 620 138 L 675 72" stroke="#38d868" stroke-width="2.5"/>
          <path class="flow-line" d="M 140 138 L 210 205 M 390 205 L 450 138 M 620 138 L 675 205" stroke="#f2b632" stroke-width="2.5"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#4ade80"><animateMotion dur="3.2s" repeatCount="indefinite" path="M 80 138 L 140 138 L 210 72 L 390 72 L 450 138 L 620 138 L 675 72"/></rect>
          <rect x="-4" y="-4" width="8" height="8" fill="#f2b632"><animateMotion dur="3.6s" repeatCount="indefinite" begin="0.8s" path="M 80 138 L 140 138 L 210 205 L 390 205 L 450 138 L 620 138 L 675 205"/></rect>

          <g class="bp-node" data-key="trigger" transform="translate(20, 112)">
            <rect width="120" height="52" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">1. 觸發查詢</text>
            <text x="12" y="40" fill="#88c8ff" font-size="10">除錯 / 選型 / 研究</text>
          </g>
          <g class="bp-node" data-key="m_mcp" transform="translate(210, 44)">
            <rect width="180" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">Memory OS MCP</text>
            <text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">query_memory / save</text>
          </g>
          <g class="bp-node" data-key="b_mcp" transform="translate(210, 177)">
            <rect width="180" height="56" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">BrainOS MCP</text>
            <text x="12" y="42" fill="#fce4a0" font-size="10" font-family="monospace">query_brain / read_node</text>
          </g>
          <g class="bp-node" data-key="ollama" transform="translate(450, 110)">
            <rect width="170" height="56" fill="#1e2436" stroke="#e64833" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">共用混合搜尋引擎</text>
            <text x="12" y="42" fill="#fca5a5" font-size="10" font-family="monospace">BM25 + nomic-embed-text</text>
          </g>
          <g class="bp-node" data-key="split" transform="translate(675, 44)">
            <rect width="185" height="56" fill="#1e2436" stroke="#38d868" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">iCloud .md × 本機索引</text>
            <text x="12" y="42" fill="#88f8a8" font-size="10" font-family="monospace">防 SQLite 多機鎖死</text>
          </g>
          <g class="bp-node" data-key="promote" transform="translate(675, 177)">
            <rect width="185" height="56" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/>
            <text x="12" y="24" fill="#fffdf7" font-size="12" font-weight="700">升格回規範 + 24 KB</text>
            <text x="12" y="42" fill="#fce4a0" font-size="10" font-family="monospace">check_rule_budget.py</text>
          </g>
        </svg>
      `
    },
    {
      id: "backupflow",
      label: "3. 跨機備份與還原資料流",
      defaultInfo: "GitHub 管純文字與 Admin 總部，Google Drive / iCloud 管大檔與純 .md 筆記，真實金鑰與索引永遠留本機，換機靠 RESTORE.md 秒速重建。",
      nodes: {
        source: "所有專案產出與設定分為三類：純文字程式碼、大型素材筆記、敏感憑證與本機索引。",
        git: "軌道 A（GitHub）：存放 Admin 總部、Skills、Hooks、RESTORE.md 與各專案純文字程式碼。",
        drive: "軌道 B（Google Drive / iCloud）：存放 assets/、raw-data/、deliverables/ 與 Memory/BrainOS 純 .md 筆記。",
        local: "本機隔離區：真實 API Key、Python .venv 與 SQLite 索引絕不進雲端，防止外洩與鎖死。",
        restore: "換新電腦還原：拉下 GitHub + 登入雲端硬碟，讓 AI 讀取 RESTORE.md（或 INSTALL_FOR_AGENT.md）自動接回全部 Symlink 與索引。"
      },
      svg: `
        <svg class="blueprint-svg" viewBox="0 0 880 280" fill="none" shape-rendering="crispEdges">
          <rect width="880" height="280" fill="#0c1020"/>
          <path d="M 150 140 L 240 52 M 150 140 L 240 140 M 150 140 L 240 228 M 470 52 L 580 140 M 470 140 L 580 140 M 470 228 L 580 140" stroke="#2d3c5c" stroke-width="3"/>
          <path class="flow-line" d="M 150 140 L 240 52 M 470 52 L 580 140" stroke="#2888e8" stroke-width="2.5"/>
          <path class="flow-line" d="M 150 140 L 240 140 M 470 140 L 580 140" stroke="#f2b632" stroke-width="2.5"/>
          <rect x="-4" y="-4" width="8" height="8" fill="#88c8ff"><animateMotion dur="2.8s" repeatCount="indefinite" path="M 80 140 L 150 140 L 240 52 L 470 52 L 580 140 L 720 140"/></rect>
          <rect x="-4" y="-4" width="8" height="8" fill="#f2b632"><animateMotion dur="3.1s" repeatCount="indefinite" begin="0.7s" path="M 80 140 L 150 140 L 240 140 L 470 140 L 580 140 L 720 140"/></rect>

          <g class="bp-node" data-key="source" transform="translate(20, 114)">
            <rect width="130" height="52" fill="#1e2436" stroke="#fffdf7" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">專案資產分類</text>
            <text x="12" y="40" fill="#cbd5e1" font-size="10">三軌嚴格分流</text>
          </g>
          <g class="bp-node" data-key="git" transform="translate(240, 26)">
            <rect width="230" height="52" fill="#1e2436" stroke="#2888e8" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">軌道 A：GitHub 版控區</text>
            <text x="12" y="40" fill="#88c8ff" font-size="10" font-family="monospace">Admin · src/ · docs/ · RESTORE.md</text>
          </g>
          <g class="bp-node" data-key="drive" transform="translate(240, 114)">
            <rect width="230" height="52" fill="#1e2436" stroke="#f2b632" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">軌道 B：Google Drive / iCloud</text>
            <text x="12" y="40" fill="#fce4a0" font-size="10" font-family="monospace">assets/ · raw-data/ · 純 .md 筆記</text>
          </g>
          <g class="bp-node" data-key="local" transform="translate(240, 202)">
            <rect width="230" height="52" fill="#1e2436" stroke="#d82820" stroke-width="2.5"/>
            <text x="12" y="23" fill="#fffdf7" font-size="12" font-weight="700">本機隔離（絕不上雲端）</text>
            <text x="12" y="40" fill="#fca5a5" font-size="10" font-family="monospace">.env 金鑰 · .venv · SQLite 索引</text>
          </g>
          <g class="bp-node" data-key="restore" transform="translate(580, 108)">
            <rect width="275" height="64" fill="#1e2436" stroke="#38d868" stroke-width="3"/>
            <text x="14" y="26" fill="#fffdf7" font-size="12.5" font-weight="700">新電腦 5 分鐘還原</text>
            <text x="14" y="46" fill="#88f8a8" font-size="10" font-family="monospace">RESTORE.md + getpass + Symlink</text>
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

    stageEl.querySelectorAll(".bp-node").forEach((node) => {
      node.addEventListener("click", () => {
        const key = node.dataset.key;
        const msg = current.nodes[key] || current.defaultInfo;
        dialogEl.innerHTML = `<span class="bp-dialog-tag">${key.toUpperCase()}</span><p>${msg}</p>`;
      });
    });
  }

  draw();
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
    "CH.1 村莊出發：領取藍圖",
    "CH.2 舉盾擋噴火龍",
    "CH.3 Admin 設定總部",
    "CH.4 雙塔記憶引擎",
    "CH.5 闖過 3A 三關",
    "CH.6 系統全圖解",
    "CH.7 點亮 6 座神殿",
    "CH.8 雙軌貨車備份",
    "CH.9 開啟黃金寶箱"
  ];

  let current = 0;
  let lastSwitchAt = 0;
  const total = Math.max(1, scenes.length);
  const isMobile = () => (window.innerWidth || 1200) <= 900;

  function goToScene(nextIdx) {
    if (isMobile()) {
      const target = scenes[Math.max(0, Math.min(total - 1, nextIdx))];
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    const prevIdx = current;
    current = clamped;
    const ratio = total > 1 ? current / (total - 1) : 0;

    scenes.forEach((sc, i) => {
      sc.classList.remove("is-active", "is-leaving");
      if (i === current) {
        sc.classList.add("is-active");
        sc.scrollTop = 0;
      } else if (i === prevIdx && prevIdx !== current) {
        sc.classList.add("is-leaving");
      }
    });

    navLinks.forEach((a) => {
      a.classList.toggle("is-current", parseInt(a.dataset.goto || "-1", 10) === current);
    });

    if (progressBar) {
      progressBar.style.width = `${(ratio * 100).toFixed(1)}%`;
    }
    if (hudWalker) {
      const bob = current % 2 === 0 ? -2 : 2;
      hudWalker.style.left = `${(3 + ratio * 94).toFixed(1)}%`;
      hudWalker.style.transform = `translate(-50%, ${bob}px)`;
    }
    if (hudChapter) {
      hudChapter.textContent = CHAPTERS[current] || CHAPTERS[0];
    }
    if (counterEl) {
      counterEl.textContent = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;

    if (skyTint) {
      const tint = Math.sin(ratio * Math.PI) * 0.65;
      skyTint.style.opacity = tint.toFixed(2);
    }

    // Parallax shift across scenes (X + Y depth)
    const virtualY = current * 320;
    for (const layer of bgLayers) {
      const speedY = parseFloat(layer.dataset.speed || "0");
      const speedX = parseFloat(layer.dataset.xspeed || "0");
      layer.style.transform = `translate3d(${(virtualY * speedX).toFixed(1)}px, ${(-virtualY * speedY).toFixed(1)}px, 0)`;
    }
  }

  function tryStep(dir) {
    const now = Date.now();
    if (now - lastSwitchAt < 520) return;
    lastSwitchAt = now;
    goToScene(current + dir);
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (isMobile()) return;
      if (Math.abs(e.deltaY) < 12) return;
      const activeScene = scenes[current];
      const codeBox = e.target && e.target.closest ? e.target.closest(".template-code") : null;
      const scrollHost = codeBox || activeScene;
      if (scrollHost && scrollHost.scrollHeight > scrollHost.clientHeight + 4) {
        const atTop = scrollHost.scrollTop <= 2;
        const atBottom = scrollHost.scrollTop + scrollHost.clientHeight >= scrollHost.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }
      e.preventDefault();
      tryStep(e.deltaY > 0 ? 1 : -1);
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (isMobile()) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      tryStep(1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      tryStep(-1);
    }
  });

  if (prevBtn) prevBtn.addEventListener("click", () => goToScene(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToScene(current + 1));

  navLinks.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const idx = parseInt(a.dataset.goto || "0", 10);
      goToScene(idx);
    });
  });

  const heroMore = document.querySelector('.hero-actions a[href="#philosophy"]');
  if (heroMore) {
    heroMore.addEventListener("click", (e) => {
      e.preventDefault();
      goToScene(1);
    });
  }

  goToScene(0);
}

function startLiveTicker() {
  const tickerEl = document.getElementById("live-ticker");
  if (!tickerEl) return;
  const messages = [
    "系統運作中：Admin 正在同步規則與記憶",
    "Memory OS：已檢索專案歷史踩坑紀錄",
    "BrainOS：已連結 Obsidian 長期知識圖譜",
    "3A 檢查閘門：範圍鎖定與繁中檢查綠燈"
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % messages.length;
    tickerEl.textContent = messages[idx];
  }, 3200);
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
