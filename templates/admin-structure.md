# Admin 設定總部（SSOT）目錄與捷徑範本

> 使用方式：在你的 `~/AgentProjects/Admin`（或自訂總部資料夾）照以下結構建立，再用軟連結（Symlink）接到各 AI 工具，以後改一次全部同步。

```text
~/AgentProjects/Admin/
├── AGENTS.md                # 總部自己的協作規範（含身分、安全與測試要求）
├── RESTORE.md               # 換新電腦還原指南：下載後交給 AI 讀完自動接回所有連結
├── global/                  # 各 AI 工具的全域規則（分開維護，Symlink 連去系統目錄）
│   ├── GEMINI.md            # 連結至 Antigravity 全域設定
│   └── CLAUDE.md            # 連結至 Claude Code 全域設定
├── custom/                  # 自己寫或客製化的共用 Skills
├── external/                # 社群引入的第三方 Skills（保留原樣，不混改）
├── projects/                # 特定專案專用的 AGENTS.md 與專屬設定
├── mcp/
│   └── mcp.template.json    # 乾淨的 MCP 範本（金鑰一律寫 ${ENV_VAR}）
├── hooks/                   # 自動防呆檢查程式（如繁中檢查、3A 開發流把關）
├── scripts/                 # 共用工具（記憶引擎、規則容量檢查、服務註冊）
└── services/                # 按需服務清單（services.json）與本機總控台
```

## 常用 Symlink 接線指令（macOS 範例）

```bash
# 連結全域規則（以 Antigravity 與 Claude Code 為例）
ln -sfn ~/AgentProjects/Admin/global/GEMINI.md ~/.gemini/GEMINI.md
ln -sfn ~/AgentProjects/Admin/global/CLAUDE.md ~/.claude/CLAUDE.md

# 連結自製 Skill
ln -sfn ~/AgentProjects/Admin/custom/skill-plan ~/.gemini/config/skills/skill-plan
```
