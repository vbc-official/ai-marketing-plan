import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-marketing-plan",
  "title": "AI Marketing Plan - Build multi-channel marketing plans by goal | Lập kế hoạch tiếp thị theo mục tiêu và kênh",
  "description": "Build multi-channel marketing plans by goal. Lập kế hoạch tiếp thị theo mục tiêu và kênh. Target: Marketing Teams / Đội marketing.",
  "prompts": [
    "Lập kế hoạch marketing cho chiến dịch ra mắt sản phẩm mới, tăng trưởng quý/năm hoặc tái định vị thương hiệu",
    "Xác định ICP (Ideal Customer Profile), Buyer Persona và thông điệp chủ đạo cho từng nhóm khách hàng",
    "Phân bổ ngân sách và lựa chọn kênh phù hợp tại thị trường Việt Nam/khu vực (Meta Ads, TikTok Ads/Shop, Google Search/PMax, SEO, KOL/KOC, Zalo OA/ZNS)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
