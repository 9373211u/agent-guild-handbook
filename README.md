# 冒險者公會手冊（Agent Guild Handbook）

> **把 AI 從「只會聊天的實習生」，訓練成「有規矩、有記憶、會自檢的冒險者團隊」。**

這是一套給個人創作者、PM 與非技術背景工作者使用的 **AI 流程架構藍圖**。無論你是用 Antigravity、Claude Code 還是其他 AI 開發工具，都能直接參考這套設計，或複製 `templates/` 裡的範本套用到自己的電腦。

---

## 快速瀏覽（你想做什麼？）

| 目的 | 直接點這裡 | 說明 |
| :--- | :--- | :--- |
| **逛互動圖解網站** | [src/index.html](./src/index.html) | 本機雙擊或在瀏覽器開啟，用視覺化卡片逛完整套流程 |
| **看白話架構指南** | [docs/architecture-guide.md](./docs/architecture-guide.md) | 用「公會總部＋任務看板＋雙層筆記本」比喻講透 6 大核心設計 |
| **直接抄作業（範本）** | [templates/](./templates/) | 包含全域規則、專案規範、安全 MCP 範本與 3A 任務流程範本 |

---

## 這套流程解決了什麼痛點？

1. **換個工具規則就散掉？** → **單一真實來源（SSOT + Symlink）**：所有規則集中放在一個總部資料夾，用捷徑同步給所有 AI 工具。
2. **大檔案塞爆 Git、AI 亂開資料夾？** → **雙軌備份 + 三層目錄上限**：純文字進 GitHub、大檔進 Google Drive，目錄最多 3 層。
3. **AI 一次改太多壞掉又愛亂報完工？** → **3A 微型開發流 + Hook 防呆**：先鎖定 1～3 個檔案寫驗收條件（Plan），再隔離實作（Exec），最後獨立驗收（Verify），加上程式自動檢查。
4. **每次開新對話都要重新解釋背景？** → **雙庫記憶分流（Memory OS × BrainOS）**：同一套共用引擎分掛雙實例，工程除錯記在 `Memory OS`、個人研究脈絡記在 `BrainOS`（Obsidian），純 `.md` 走 iCloud、索引留本機避免鎖死。
5. **本機開一堆背景服務吃資源？** → **按需服務總控台**：不設開機自啟，需要時再一鍵開關。
6. **AI 回覆落落長、充滿看不懂的術語？** → **ADHD 友善與白話雙軌**：第一行直給重點與動作，技術名詞旁必附白話解釋。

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
│   ├── global-rules.md          # 全域工作規範範本（可複製給你的 AI）
│   ├── project-agents.md        # 單一專案 AGENTS.md 範本
│   ├── mcp.template.json        # 零金鑰洩漏的 MCP 設定範本
│   └── 3a-workflow.md           # 3A 開發流（Plan / Exec / Verify）速查範本
└── src/
    ├── index.html               # 互動式流程架構展示網頁
    ├── styles.css               # 網頁樣式（深色酒館／手冊風格）
    └── app.js                   # 互動切換、雙軌視角與範本一鍵複製
```

---

## 如何在本機預覽互動網頁？

直接在終端機執行任一指令即可在瀏覽器預覽：

```bash
python3 -m http.server 8080 --directory src
```

接著打開瀏覽器前往 `http://localhost:8080`。
