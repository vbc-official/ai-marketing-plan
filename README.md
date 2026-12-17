# AI Marketing Plan

> **EN:** Build multi-channel marketing plans by goal | **VI:** Lập kế hoạch tiếp thị theo mục tiêu và kênh
> **Target Users / Đối tượng:** Marketing Teams / Đội marketing | **Group:** Tiềm năng | **Categories:** `Popular, Marketing, Business`

Build multi-channel marketing plans by goal. Lập kế hoạch tiếp thị theo mục tiêu và kênh.

---

## When to Use / Khi nào sử dụng

- Lập kế hoạch marketing cho chiến dịch ra mắt sản phẩm mới, tăng trưởng quý/năm hoặc tái định vị thương hiệu.
- Xác định **ICP (Ideal Customer Profile)**, Buyer Persona và thông điệp chủ đạo cho từng nhóm khách hàng.
- Phân bổ ngân sách và lựa chọn kênh phù hợp tại thị trường Việt Nam/khu vực (Meta Ads, TikTok Ads/Shop, Google Search/PMax, SEO, KOL/KOC, Zalo OA/ZNS).
- Thiết lập bộ chỉ số **KPI** thực tế (CAC/CPA, CPL, ROAS, CTR, CVR) và lịch trình triển khai **90 ngày** theo từng giai đoạn.

## Workflow / Quy trình thực hiện

1. Tham chiếu nhanh chọn kênh theo quy mô ngân sách

## Inside This Skill / Tài liệu bên trong

- [skills/ai-marketing-plan/SKILL.md](./skills/ai-marketing-plan/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-marketing-plan/references/templates.md](./skills/ai-marketing-plan/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-marketing-plan.git
```

### Antigravity (Plugin)
Copy `ai-marketing-plan/` into your plugins directory / Chép thư mục `ai-marketing-plan/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-marketing-plan\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-marketing-plan/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-marketing-plan/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-marketing-plan/SKILL.md` and bilingual templates in `skills/ai-marketing-plan/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Lập kế hoạch marketing cho chiến dịch ra mắt sản phẩm mới, tăng trưởng quý/năm hoặc tái định vị thương hiệu"*
- *"Xác định ICP (Ideal Customer Profile), Buyer Persona và thông điệp chủ đạo cho từng nhóm khách hàng"*
- *"Phân bổ ngân sách và lựa chọn kênh phù hợp tại thị trường Việt Nam/khu vực (Meta Ads, TikTok Ads/Shop, Google Search/PMax, SEO, KOL/KOC, Zalo OA/ZNS)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
