# AI 工作流架構手冊（AI Workflow Handbook）

> **Language**: 繁體中文 | [English](./README.en.md) · **Live Site**: [繁中版](https://agent-guild-handbook.vercel.app/) | [English](https://agent-guild-handbook.vercel.app/en)

> **把零散的 AI 對話，整理成「有規範、有記憶、可帶著走」的個人工作系統。**
>
> **無須人類守護程度：約 70%（架構設計推估）** — 70% 的日常檢查、寫測試與記憶更新由系統自動完成，另外 30% 留給人類把關（定下目標、三振停損拍板、金鑰授權與最終驗收）。
>
> **無須人類守護程度：約 70%（架構設計推估）** — 70% 的日常檢查、寫測試與記憶更新由系統自動完成，另外 30% 留給人類把關（定下目標、三振停損拍板、金鑰授權與最終驗收）。

這是一套給創作者、PM 與獨立開發者使用的 **AI 協作架構**。核心由 **`Admin`（設定總部）＋ `Memory OS`（工程記憶）＋ `BrainOS`（知識圖譜）** 組成，讓 Antigravity、Claude Code 等工具在同一個標準下協作；你可以直接打開網頁下載 24 檔 Starter Kit，或複製 `templates/` 裡的範本到自己的電腦使用。

---

## 快速瀏覽

| 目的 | 入口 | 說明 |
| :--- | :--- | :--- |
| **線上互動手冊** | [agent-guild-handbook.vercel.app](https://agent-guild-handbook.vercel.app/) | 瀏覽系統全貌、互動流程圖，並直接在瀏覽器打包下載 Starter Kit |
| **本機網頁原始碼** | [src/index.html](./src/index.html) | 純靜態前端實作，免建置工具即可開啟 |
| **完整架構指南** | [docs/architecture-guide.md](./docs/architecture-guide.md) | 用白話與技術雙軌講解 6 大核心設計 |
| **可複製範本庫** | [templates/](./templates/) | 包含總部結構、全域規則、專案規範、MCP 安全範本與 3A 流程 |

---

## 這套架構解決了什麼問題？

1. **換個 AI 工具規則就散掉** → **設定總部 `Admin`（SSOT + Symlink）**：把規則、Skills、Hooks 與共用腳本集中放在總部，再用符號連結同步給所有工具。
2. **大檔案塞爆 Git、資料夾越開越亂** → **雙軌備份 + 三層目錄上限**：純文字與程式碼進 GitHub、圖片影音等大檔進 Google Drive，專案目錄最多三層。
3. **AI 一次改太多壞掉，或大專案各做各的接不起來** → **3A 微型開發流 ＋ 大型專案節奏**：小任務每次鎖定 1–3 個檔案走 `Plan → Exec → Verify`；遇到跨模組大型專案，先畫藍圖、鎖定溝通合約，再用 `git worktree` 隔離並行。
4. **每次開新對話都要重新解釋背景** → **雙庫記憶分流（`Memory OS` × `BrainOS`）**：共用同一套搜尋引擎，工程除錯記在 `Memory OS`、個人研究脈絡記在 `BrainOS`，純 `.md` 走 iCloud、索引留本機避免鎖死。
5. **本機開一堆背景服務吃資源** → **按需服務總控台**：禁止開機自啟，所有工具統一登記在清單裡，需要時再從總控台一鍵開關。
6. **AI 回覆太長、塞滿聽不懂的術語** → **白話雙軌與低負荷輸出**：第一行直給結論與動作，技術名詞旁必附白話說明，結尾只留一個明確的下一步。

---

## 大型專案怎麼處理？（藍圖 ＋ 溝通合約 ＋ 並行開發）

3A 流程適合 1–3 個檔案的小任務；當專案橫跨 **2 個以上獨立模組** 或需要 **超過 3 張小票** 時，系統會先對齊全域結構再拆工：

1. **先畫輕量總藍圖（`docs/blueprint.md`）**：寫清楚模組邊界與里程碑；若是複合型大產品，再細分為 `docs/blueprints/<子專案>.md`（最多兩層）。
2. **第一張票先鎖溝通合約**：就像蓋大樓前先統一各樓層的水電接頭規格，首張 3A 票先定好模組間的 API、資料格式與型別合約，避免各自開發完卻接不起來。
3. **拆小票並用 `git worktree` 並行**：合約鎖定後，各模組再依藍圖拆成 1–3 檔的 3A 小施工單，讓多個代理在各自獨立的工作區同時開發，互不踩線。
4. **驗收時回頭對照藍圖**：最後驗收不只跑測試，還會比對 `docs/blueprint.md` 確認介面與實作沒有偏離原本設計。

---

## 目錄結構

```text
agent-guild-handbook/
├── README.md                    # 繁體中文總覽（本檔）
├── README.en.md                 # English overview
├── AGENTS.md                    # 本專案的 AI 協作規範
├── .gitignore                   # 排除系統檔與敏感設定
├── docs/
│   ├── architecture-guide.md    # 6 大核心架構白話＋技術雙軌指南
│   └── architecture-guide.en.md # English architecture guide
├── templates/
│   ├── admin-structure.md       # Admin 設定總部（SSOT）目錄與 Symlink 範本
│   ├── global-rules.md          # 全域工作規範範本
│   ├── project-agents.md        # 單一專案 AGENTS.md 範本
│   ├── mcp.template.json        # 零金鑰洩漏的 MCP 設定範本
│   └── 3a-workflow.md           # 3A 開發流（Plan / Exec / Verify）速查範本
└── src/
    ├── index.html               # 互動式架構手冊網頁（繁中）
    ├── en.html                  # Interactive handbook (English)
    ├── favicon.svg              # 網站向量圖示
    ├── styles.css               # 網頁樣式
    ├── app.js                   # 互動切換、SVG 流程圖與瀏覽器端 ZIP 打包
    ├── en.js                    # English interactive logic & ZIP builder
    └── starter-bundle.js        # 內建 Starter Kit 資料包
```

---

## 高風險／分歧任務的完整前置順序（選配）

日常 80% 小修改直接走 `3A`（`Plan → Exec → Verify`）；只有遇到「需求還沒想透」或「架構解法不只一種」時，才在開工前加上這兩關：

```mermaid
flowchart LR
    U["模糊想法 / 新任務"] --> G{"需求清楚嗎？"}
    G -- "還不確定" --> Grill["/grilling\n單題拷問對齊 What/Why"]
    G -- "已清楚" --> A{"做法分歧嗎？"}
    Grill --> A
    A -- "多種方案" --> Arena["skill-arena\n2-3 分身對打＋擇優嫁接"]
    A -- "做法明確" --> P["skill-plan (3A)\n鎖 1-3 檔 + Blast Radius 波及檢查"]
    Arena --> P
    P --> E["skill-exec\nTDD 實作 + 三振停損"] --> V["skill-verify\n獨立驗收 + Hook 把關"]
```

---

## 概念來源與啟發（Inspirations & References）

本架構部分工作流設計受到以下開源專案與實踐方法啟發，並針對「單人工作流＋非技術友善」精簡改寫：
- **改動波及檢查（Blast Radius）與多方案對打（`skill-arena`）**：受 Lauren Tan（poteto）的 [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) 與社群 Claude Code 移植版 [`ahmedbenaw/pstack`](https://github.com/ahmedbenaw/pstack) 啟發，將其「先用實測證明安全性」與「平行候選＋擇優嫁接（Arena）」精簡整合進 3A 流程。
- **單題決策樹拷問（`/grilling`）**：採用一次只問一題的結構化訪談法，在動手寫碼前先收斂需求邊界與取捨。
