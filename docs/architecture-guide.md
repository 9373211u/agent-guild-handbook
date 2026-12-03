# AI 協作系統：設計哲學與 6 大核心架構指南

> **寫給非技術朋友的一句話**：別把 AI 當成每次都要重頭交代的臨時助手，把它整理成一套有**總部規矩（`Admin`）**、**標準驗收流程（3A）**與**雙層筆記本（`Memory OS` + `BrainOS`）**的個人作業系統。

---

## 核心設計哲學（為什麼這套系統有效）

1. **通用底座 + 可攜帶技能，不做一次性工具**：把底層模型想成晶片、AI 工具想成作業系統，真正值得長期投資的是可跨工具帶走的「技能模組（Skills）」。同時避免規則無限膨脹——過多冗長提示詞反而會綁死模型表現，因此要定期幫規則瘦身。
2. **先定義「做什麼與為什麼」，再決定「怎麼做」**：告別想到哪寫到哪的隨性對話。先用憲法層級的全域規則守住紅線，動手前先鎖定需求與驗收條件（What / Why），再進入技術實作（How）。
3. **確定性檢查優先於口頭叮嚀**：不要在提示詞裡寫十遍「請記得檢查」，而是把能交給程式把關的事（目錄邊界、繁體中文檢查、流程閘門、測試驗證）全部做成確定性腳本（Hook / Lint），把大部分力氣花在驗證而不是盲目生成。

---

## 架構總覽圖

```mermaid
flowchart LR
    HQ["1. 設定總部 Admin (SSOT + Symlink)\n統一管規則 / Skills / MCP / Hooks"] --> Tools["Antigravity / Claude Code\n各工具共用同一份規範"]
    HQ --> Flow["2. 3A 開發流 + Hook 防呆\nPlan -> Exec -> Verify"]
    Flow --> Memory["3. 雙庫記憶分流\n工程記憶 Memory OS + 知識圖譜 BrainOS"]
    HQ --> Storage["4. 雙軌備份 + 三層目錄\n純文字進 GitHub / 大檔進 Drive"]
    HQ --> Services["5. 按需服務總控台\n不背景常駐，要用才開"]
    Tools --> UX["6. 白話雙軌 + 低負荷輸出\n第一行直給重點與下一步"]
```

---

## 1. 設定總部 Admin（SSOT + Symlink）：改一次，全部 AI 工具同步

- **白話解釋**：想像你有兩位助理（Antigravity 和 Claude Code），以前每換一位助理都要重新印一份工作守則給他；現在你把所有守則、技能卡（Skills）、防呆檢查程式（Hooks）、共用記憶引擎、服務總控台與外掛工具清單（MCP 範本）**全部集中在 `~/AgentProjects/Admin` 這個「設定總部」**，再用「桌面捷徑（Symlink）」連給每一位助理。以後只要改總部的檔案，兩位助理立刻同步生效；換新電腦時，只要讓 AI 讀一份 `RESTORE.md` 還原指南，就能自動把所有捷徑接回來。
- **Admin 總部內部地圖**：
  - `global/`：放 `GEMINI.md`、`CLAUDE.md`，透過 Symlink 連到各自系統目錄。
  - `custom/` 與 `external/`：自製技能與第三方技能分開存放，避免混改覆蓋。
  - `projects/`：放特定專案專用的 `AGENTS.md` 與設定。
  - `mcp/mcp.template.json`：只存結構與 `${ENV_VAR}` 佔位符，真實金鑰由使用者透過終端機 `getpass` 輸入，AI 零接觸密碼。
  - `hooks/`：放 `guard_3a.py`、`check_trad_chinese.py` 等確定性防呆程式。
  - `scripts/` 與 `services/`：放共用記憶引擎（`memory_engine/`）、規則容量檢查（`check_rule_budget.py`）、衛生檢查（`check_hygiene.py`）與按需服務總控台（`control_server.py`、`services.json`）。
  - `RESTORE.md`：換機還原指南，記錄所有 Symlink 與帳號清單。

---

## 2. GitHub + Google Drive 雙軌完整備份與三層目錄：零死角換機還原

- **白話解釋**：GitHub 就像「精密設計圖檔案櫃」，適合放純文字程式碼、規範、Skills 與 `Admin` 總部；Google Drive 就像「大型倉庫」，適合放圖片、錄音、簡報與大型 Excel。兩邊各自存放、透過捷徑（`./assets`）相連。**絕不把 `.git` 資料夾直接丟進 Google Drive**（雲端同步會鎖住檔案導致版本庫損毀）。
- **完整備份三層分流（換機不漏接）**：
  - **進 GitHub**：`Admin` 總部（規則、Skills、Hooks、MCP 範本、`RESTORE.md`）與各專案純文字程式碼。
  - **進 Google Drive / iCloud**：各專案大型素材與交付物（`assets/`、`raw-data/`、`deliverables/`），以及 `Memory OS` / `BrainOS` 的純 `.md` 筆記。
  - **僅留本機（絕不進雲端）**：真實 API Key / Token、Python `.venv`、SQLite 向量索引（避免外洩與多機鎖死；換機時由 `RESTORE.md` 與 `getpass` 在 2 分鐘內重建）。
- **技術實作**：
  - Git 版控區：`~/AgentProjects/<project>/`（只放 `src/`、`tests/`、`docs/`、`AGENTS.md`、`README.md`，最多 3 層）。
  - Google Drive 資產區：`My Drive/Projects/<project>/`（固定三個抽屜：`assets/`、`raw-data/`、`deliverables/`）。

---

## 3. 3A 微型開發流 + Hook 防呆：先對齊範圍再動手，程式把關不靠口頭提醒

- **白話解釋**：叫 AI 一次寫完大功能通常會改壞別的地方。所以我們規定每次只處理一個小範圍，分成三步：
  1. **Plan（鎖定範圍與波及檢查）**：先講好只動哪 1～3 個檔案、掃描跨檔案暗處波及（Blast Radius）並標註安全前提實證分級，確認成功長什麼樣子；遇重大架構分歧時，可選用 `skill-arena` 派 2–3 個分身平行對打擇優。
  2. **Exec（隔離實作）**：開一個乾淨的執行者專心寫程式與測試；同一問題卡關 3 次立刻停損回報。
  3. **Verify（獨立驗收）**：換另一位沒寫過這段程式的「檢查員」跑測試驗收，防止球員兼裁判。
  - 同時在關鍵節點放 **Hook 自動檢查程式**（例如自動檢查是否使用繁體中文、是否跳過 Plan 直接改碼），用低成本程式取代昂貴的 AI 口頭提醒。
- **技術實作**：
  - 對應 Skills：`skill-plan`（含波及檢查）、`skill-exec`、`skill-verify`、`skill-arena`（選配多方案對打）。
  - 對應 Hooks：`guard_3a.py`、`check_trad_chinese.py`。
  - **大型專案 3 步節奏（Scale Gate：跨 ≥ 2 模組或 > 3 票）**：
    1. **總藍圖**：建立輕量 `docs/blueprint.md`（或複合產品 `docs/blueprints/<sub-project>.md`），切出模組與里程碑。
    2. **先鎖溝通合約**：第一張 3A 票先定義並實作模組間介面（API / 型別 / Schema + 合約檢查），確保各模組接得起來。
    3. **拆 Milestone + `git worktree` 並行**：將各模組拆成 1–3 檔的 3A 小票並行開發；`skill-verify` 驗收時同步檢查實作與介面是否偏離藍圖。

```mermaid
flowchart LR
    G{"需求清楚嗎?"} -- "模糊" --> Grill["/grilling: 單題拷問 What/Why"]
    G -- "清楚" --> A{"做法分歧?"}
    Grill --> A
    A -- "多方案" --> Arena["skill-arena: 2-3 分身對打擇優"]
    A -- "明確" --> P1["Plan: 鎖 1-3 檔 + Blast Radius"]
    Arena --> P1
    P1 --> P2["寫 Given/When/Then"]
    P2 --> E1["Exec: 先測後寫 (Red->Green)"]
    E1 --> E2{"連錯 3 次?"}
    E2 -- "是" --> Stop["停損回報使用者"]
    E2 -- "否" --> V1["Verify: 乾淨視角跑測試 + Hook"]
```

---

## 4. 雙庫記憶分流（Memory OS × BrainOS）：短期工程筆記 vs 長期知識圖譜

- **白話解釋**：人的大腦不會把「昨天修好某個 Bug 的指令」和「這輩子的核心知識脈絡」混在同一本筆記本裡。AI 也一樣，我們用**同一套搜尋引擎**掛出兩本完全分開的筆記本：
  - **Memory OS（工程執行筆記本）**：專門記「專案怎麼建置、踩過什麼雷、架構怎麼選」，分成 `global/`（跨專案通用）與 `projects/<專案名稱>/`。遇到新問題或除錯前先查一下，解完 Bug 再把精簡結論存回去。
  - **BrainOS（個人知識圖譜 `k-graph-os`）**：存在 Obsidian 裡的個人研究、學習心得與跨領域洞察，讓 AI 在需要背景脈絡時參考，產出長期洞察也能寫回。
  - **資料與索引分離（不打架的關鍵）**：兩本筆記本的「純文字 `.md` 檔」放 iCloud 同步，讓你隨時用 Obsidian 看；但「SQLite／向量索引檔」與 Python 虛擬環境只留在本機電腦，避免兩台電腦同時寫入把資料庫鎖死。
  - **記憶升格與防膨脹**：如果 `Memory OS` 裡某條經驗已經變成固定慣例，就提醒升格寫回 `AGENTS.md` 或 `GEMINI.md`；同時用容量檢查腳本盯緊規則檔上限（24 KB），防止規則越寫越肥。
  - **Notion 分工**：Notion 只作為跨裝置儀表板與任務追蹤層，不搬運整座知識庫。
- **技術實作**：
  - 共用引擎：`~/AgentProjects/Admin/scripts/memory_engine/mcp_server.py`（搭配 `brain_core.py`、`hybrid_search.py` 與本機 Ollama 嵌入）。
  - 雙 MCP 實例掛載：
    - `memory-os`（`--mode memory --vault ".../Memory OS" --index-dir "$HOME/.local/share/memory-os/index"`）→ 提供 `query_memory` / `read_memory` / `save_memory`。
    - `k-graph-os`（`--mode brain --vault ".../BrainOS" --index-dir "$HOME}/.local/share/brain-os/index"`）→ 提供 `query_brain` / `read_node` / `save_insight`。
  - 容量防線：`scripts/check_rule_budget.py` 於 `pre-commit` 檢查 `GEMINI.md`、`CLAUDE.md` 與 `AGENTS.md`（75% 黃燈、90% 紅燈阻擋）。

---

## 5. 按需服務總控台：不設開機自啟，要用再點開

- **白話解釋**：很多本機工具一開機就偷偷在背景跑，久了電腦變慢又不知道誰在佔記憶體。這套流程規定：**禁止設定開機自啟**，所有本機 Server 或腳本統一登記到一份清單（`services.json`），透過一個極簡的本地網頁總控台，需要用哪個服務再一鍵啟動。
- **技術實作**：以 `register-service.py` 註冊服務，透過 `control_server.py` 與 `index.html` 提供本機啟停與狀態監看。

---

## 6. 白話雙軌與 ADHD 友善溝通：第一行就看懂下一步

- **白話解釋**：非技術使用者最怕 AI 一次吐出 500 字技術名詞卻沒講「現在要幹嘛」。因此規定所有回覆：
  - **第一行直給重點或動作**（不講客套開場白）。
  - **白話雙軌**：保留技術名詞供系統查證，但旁邊必附白話解釋（「這是什麼、為什麼動它、有什麼影響」）。
  - **降低記憶負擔**：多步驟任務標註進度（第幾步／共幾步），結尾只留一個明確的下一步。
- **技術實作**：寫進全域規則檔（`GEMINI.md` / `CLAUDE.md`）作為最高優先級互動約束。

---

## 概念來源與啟發（Inspirations & References）

- **改動波及檢查（Blast Radius）與多方案對打（`skill-arena`）**：受 Lauren Tan（poteto）的 [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) 與社群移植版 [`ahmedbenaw/pstack`](https://github.com/ahmedbenaw/pstack) 啟發，取其「安全前提須經實測證明」與「平行候選＋擇優嫁接（Arena）」精神，精簡整合進 `skill-plan` 與選配 `skill-arena`。
- **單題決策樹拷問（`/grilling`）**：採用一次只問一題的決策樹訪談法，與 `skill-arena` 分工明確——`/grilling` 問清楚「要做什麼」，`skill-arena` 比出「怎麼做最好」，再交由 `3A` 執行。
