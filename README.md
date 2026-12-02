# AI 工作流架構手冊（AI Workflow Handbook）

> **Language**: 繁體中文 | [English](./README.en.md) · **Live Site**: [繁中版](https://agent-guild-handbook.vercel.app/) | [English](https://agent-guild-handbook.vercel.app/en)

> **把零散的 AI 對話，整理成「有規範、有記憶、可複製」的個人作業系統。**

這是一套給非技術創作者、PM 與獨立工作者使用的 **AI 協作架構藍圖**。核心由 **`Admin`（設定總部）＋ `Memory OS`（工程記憶）＋ `BrainOS`（知識圖譜）** 組成，讓 Antigravity、Claude Code 等工具在同一個標準下協作，並可將 `templates/` 內的範本直接複製到自己的電腦使用。

---

## 快速瀏覽

| 目的 | 入口 | 說明 |
| :--- | :--- | :--- |
| **互動架構展示頁** | [src/index.html](./src/index.html) | 本機開啟即可瀏覽系統全貌、雙軌說明與動態架構圖 |
| **完整架構指南** | [docs/architecture-guide.md](./docs/architecture-guide.md) | 用白話與技術雙軌講解 6 大核心設計 |
| **可複製範本庫** | [templates/](./templates/) | 包含總部結構、全域規則、專案規範、MCP 安全範本與 3A 流程 |

---

## 這套架構解決了什麼問題

1. **換個 AI 工具規則就散掉** → **設定總部 `Admin`（SSOT + Symlink）**：規則、Skills、Hooks 與共用腳本集中放在總部，用符號連結同步給所有工具。
2. **大檔案塞爆 Git、資料夾越開越亂** → **雙軌備份 + 三層目錄上限**：純文字進 GitHub、大檔進 Google Drive，目錄最多 3 層。
3. **AI 一次改太多壞掉又亂報完工** → **3A 微型開發流 + Hook 防呆**：先鎖定 1～3 個檔案寫驗收條件（Plan），再隔離實作（Exec），最後獨立驗收（Verify）。
4. **每次開新對話都要重新解釋背景** → **雙庫記憶分流（`Memory OS` × `BrainOS`）**：同一套搜尋引擎分掛雙實例，工程除錯記在 `Memory OS`、個人研究脈絡記在 `BrainOS`，純 `.md` 走 iCloud、索引留本機避免鎖死。
5. **本機開一堆背景服務吃資源** → **按需服務總控台**：禁止開機自啟，需要時再透過總控台一鍵開關。
6. **AI 回覆落落長、充滿看不懂的術語** → **白話雙軌與低認知負荷輸出**：第一行直給重點與動作，技術名詞旁必附白話解釋。

---

## 目錄結構

```text
agent-guild-handbook/
├── README.md                    # 專案總覽與快速入口
├── AGENTS.md                    # 本專案的 AI 協作規範
├── .gitignore                   # 排除系統檔與敏感設定
├── docs/
│   └── architecture-guide.md    # 6 大核心架構白話＋技術雙軌指南
├── templates/
│   ├── admin-structure.md       # Admin 設定總部（SSOT）目錄與 Symlink 範本
│   ├── global-rules.md          # 全域工作規範範本
│   ├── project-agents.md        # 單一專案 AGENTS.md 範本
│   ├── mcp.template.json        # 零金鑰洩漏的 MCP 設定範本
│   └── 3a-workflow.md           # 3A 開發流（Plan / Exec / Verify）速查範本
└── src/
    ├── index.html               # 互動式流程架構展示網頁
    ├── styles.css               # 網頁樣式（低干擾、建築藍圖風格）
    └── app.js                   # 互動切換、雙軌視角與範本複製
```
