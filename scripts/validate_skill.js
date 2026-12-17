#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
