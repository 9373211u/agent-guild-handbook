const PILLARS = [
  {
    id: "ssot",
    title: "1. 公會總部（SSOT + Symlink）",
    subtitle: "改一次規則，所有 AI 工具同步生效",
    pain: "解決痛點：換個 AI 工具就要重講一次規矩、設定散落各地",
    plain:
      "把所有工作守則、技能卡（Skills）和外掛工具清單（MCP 範本）集中放在同一個總部資料夾，再用「桌面捷徑（Symlink）」連給 Antigravity 與 Claude Code。換新電腦時，只要讓 AI 讀一份還原指南（RESTORE.md）就能自動接回全部捷徑。",
    tech:
      "以 ~/AgentProjects/Admin 作為 Single Source of Truth：global/ 維護 GEMINI.md 與 CLAUDE.md、custom/ 與 external/ 分離自製與第三方 Skills、mcp/mcp.template.json 僅存結構與 ${ENV_VAR} 佔位符，真實憑證透過 getpass 輸入。"
  },
  {
    id: "backup",
    title: "2. 雙軌備份 + 三層目錄上限",
    subtitle: "純文字進 GitHub，大檔案進 Google Drive",
    pain: "解決痛點：影片圖片塞爆版本庫、資料夾越開越深找不到東西",
    plain:
      "GitHub 專心管純文字與程式碼，Google Drive 專心管圖片、錄音、簡報與大型試算表，兩邊透過捷徑（./assets）相連但實體分家，避免雲端同步搞壞 Git。每個專案資料夾最多只開 3 層，依功能命名，不准建 temp/ 或 final/。",
    tech:
      "Git 版控區（~/AgentProjects/<project>/）與 Google Drive 同步區（My Drive/Projects/<project>/{assets,raw-data,deliverables}）實體隔離；.gitignore 鎖死排除 assets 軟連結、.env 與二進位大檔。"
  },
  {
    id: "3a",
    title: "3. 3A 微型開發流 + Hook 防呆",
    subtitle: "先畫靶再射箭，程式把關不靠嘴",
    pain: "解決痛點：AI 一次改太多壞掉、自己寫完又說測試全過",
    plain:
      "每次只接 1～3 個檔案的小任務：先談好目標（Plan）、再隔離實作且卡關 3 次就停損（Exec）、最後換一位檢查員獨立驗收（Verify）。關鍵規則交給自動檢查程式（Hook）把關，不用每次花 Token 提醒 AI。",
    tech:
      "由 skill-plan、skill-exec、skill-verify 搭配 hooks/guard_3a.py 與 hooks/check_trad_chinese.py 執行確定性檢查；多 Agent 並行修改同一倉庫時強制使用 git worktree 隔離。"
  },
  {
    id: "memory",
    title: "4. 雙庫記憶分流（Memory OS × BrainOS）",
    subtitle: "短期工程筆記 vs 長期知識圖譜",
    pain: "解決痛點：每次開新對話都要重新解釋背景與踩過的坑",
    plain:
      "用同一套引擎掛出兩本分開的筆記本：Memory OS 專記程式除錯與架構決定（global/ 與 projects/）；BrainOS 接上 Obsidian 管個人研究與跨領域洞察。純文字 .md 放 iCloud 同步，SQLite 索引留在本機避免多機鎖死；Notion 只負責跨裝置看任務進度。",
    tech:
      "共用 Admin/scripts/memory_engine/mcp_server.py 掛載雙實例：memory-os（--mode memory，query_memory / save_memory）與 k-graph-os（--mode brain，query_brain / save_insight），索引隔離於 ~/.local/share/{memory-os,brain-os}/index，並以 check_rule_budget.py 守住 24 KB 規則上限。"
  },
  {
    id: "services",
    title: "5. 按需服務總控台",
    subtitle: "禁止背景自啟，要用再一鍵開關",
    pain: "解決痛點：本機開了一堆背景服務吃光效能卻不知道誰在跑",
    plain:
      "所有本機小工具或 Server 都禁止設定開機自動啟動，統一登記到一份總清單，透過本機網頁總控台按需一鍵開啟或關閉，電腦乾淨又省電。",
    tech:
      "透過 register-service.py 註冊至 services/services.json，由 control_server.py 與本機面板提供狀態檢查與啟停控制。"
  },
  {
    id: "ux",
    title: "6. 白話雙軌 + ADHD 友善溝通",
    subtitle: "第一行就看懂結果與下一步",
    pain: "解決痛點：AI 回覆落落長、滿篇技術黑話看不出要我做什麼",
    plain:
      "規定 AI 第一行必須直接講結論或動作，不准講客套開場白；多步驟任務要標註進度（第幾步／共幾步），技術名詞旁一定要附白話翻譯，結尾只留一個明確的下一步。",
    tech:
      "將 i-have-adhd 輸出規範與白話雙軌原則寫入全域規則檔，搭配問答收斂（一次只問一個決策問題）降低認知負荷。"
  }
];

const TEMPLATES = [
  {
    id: "admin",
    label: "Admin 總部結構",
    desc: "建立你自己的 ~/AgentProjects/Admin 總部與 Symlink 接線",
    code: `~/AgentProjects/Admin/
├── AGENTS.md              # 總部自己的協作規範
├── RESTORE.md             # 換新電腦時給 AI 讀的還原指南
├── global/                # GEMINI.md / CLAUDE.md（Symlink 連去各工具）
├── custom/                # 自製共用 Skills
├── external/              # 第三方 Skills（保留原樣）
├── projects/              # 特定專案專用規範
├── mcp/mcp.template.json  # 零金鑰的 MCP 範本
├── hooks/                 # 自動把關程式（繁中、3A 防呆）
├── scripts/               # 共用記憶引擎、容量檢查、衛生檢查
└── services/              # 按需服務清單與本機總控台`
  },
  {
    id: "global",
    label: "全域工作規範",
    desc: "貼到 GEMINI.md 或 CLAUDE.md，替你的 AI 建立核心紀律",
    code: `# 全域工作規範（Global Rules）

1. 設定總部（SSOT）：所有共用規則與 Skills 集中於 ~/AgentProjects/Admin，修改正本並同步 Symlink。
2. 安全紅線：嚴禁讀取、索取或寫入任何真實密碼、API Key、Token 或 .env 內容。
3. 事實求證：所有路徑、程式邏輯與指令結果必須先查證再回答；未驗證推論須明確標示。
4. 發問與止損：需要做決定時一次只問一個問題；同一問題連修 3 輪未解即停手確認。
5. 高行動力輸出（ADHD 友善）：第一行直給重點或動作，無開場白；結尾只留一個明確下一步。
6. 白話雙軌：使用繁體中文，技術細節旁必附白話說明（這是什麼、為何動它、有何影響）。
7. 目錄與備份：專案最多 3 層；純文字進 GitHub、大檔進 Google Drive，嚴禁將 .git 放進雲端硬碟。`
  },
  {
    id: "project",
    label: "專案 AGENTS.md",
    desc: "放在每個新專案根目錄，讓 AI 一進來就知道邊界",
    code: `# <專案名稱> 專案規範

本專案目標：<用一句白話說明這個專案要解決什麼問題>

1. 目錄邊界：維持 3 層以內結構（src/、docs/、tests/），不建 temp/ 或 final/ 等模糊資料夾。
2. 雙軌備份：純文字與程式碼進 Git；大型素材或成品放 Google Drive，透過 ./assets 連結存取。
3. 任務切分：動手前先鎖定 1～3 個檔案的範圍與驗收條件，完成後跑完驗證再回報。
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
- 只動 1～3 個檔案、聚焦 1 個行為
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
      <button class="pillar-item ${p.id === activePillarId ? "is-active" : ""}" data-id="${p.id}">
        <strong>${p.title}</strong>
        <span>${p.subtitle}</span>
      </button>
    `
  ).join("");

  const current = PILLARS.find((p) => p.id === activePillarId) || PILLARS[0];
  detailEl.innerHTML = `
    <h3>${current.title}</h3>
    <span class="pain-badge">${current.pain}</span>
    <div class="block-plain">
      <span class="block-title">白話怎麼理解</span>
      <p>${current.plain}</p>
    </div>
    <div class="block-tech">
      <span class="block-title">技術怎麼實作</span>
      <p>${current.tech}</p>
    </div>
  `;

  listEl.querySelectorAll(".pillar-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePillarId = btn.dataset.id;
      renderPillars();
    });
  });
}

function renderTemplates() {
  const tabsEl = document.getElementById("template-tabs");
  const descEl = document.getElementById("template-desc");
  const codeEl = document.getElementById("template-code");

  tabsEl.innerHTML = TEMPLATES.map(
    (t) => `
      <button class="tab-btn ${t.id === activeTemplateId ? "is-active" : ""}" data-id="${t.id}">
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
      copyBtn.textContent = "已複製！";
      setTimeout(() => {
        copyBtn.textContent = "複製範本內容";
      }, 1500);
    } catch {
      copyBtn.textContent = "請手動選取複製";
    }
  });
}

document.body.dataset.mode = "dual";
renderPillars();
renderTemplates();
setupModeButtons();
setupCopyButton();
