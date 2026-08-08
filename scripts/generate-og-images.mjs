// Generates OGP images (1200x630) for every municipality + a default image.
// Single template + municipality name composited via SVG -> PNG (sharp).
// Per /plan-ceo-review Scope Decision #2b: fails the whole build (non-zero exit)
// if any single image fails, rather than silently shipping a broken/generic
// fallback — this app leads with "verified official info", so a broken OGP
// asset undermines that trust signal (Outside Voice #2, /plan-eng-review).

import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const outDir = path.join(projectRoot, "public", "og");

// Brand tokens reused from maniya-sticker's src/brand.js (per Outside Voice #10).
const COLORS = {
  bg: "#faf8f4",
  ink: "#211f1c",
  sub: "#8a8378",
  gold: "#b8862f",
};

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSvg({ heading, subheading }) {
  const safeHeading = escapeXml(heading);
  const safeSubheading = escapeXml(subheading);

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${COLORS.bg}" />
  <circle cx="120" cy="120" r="6" fill="${COLORS.gold}" />
  <text x="150" y="130" font-family="Noto Sans JP, sans-serif" font-size="24" font-weight="900" fill="${COLORS.ink}">いっしょにかえるパス</text>
  <text x="120" y="330" font-family="Noto Sans JP, sans-serif" font-size="72" font-weight="900" fill="${COLORS.ink}">${safeHeading}</text>
  <text x="120" y="390" font-family="Noto Sans JP, sans-serif" font-size="28" fill="${COLORS.sub}">${safeSubheading}</text>
  <line x1="120" y1="470" x2="1080" y2="470" stroke="#e4dfd3" stroke-width="1" />
  <text x="120" y="520" font-family="Noto Sans JP, sans-serif" font-size="20" fill="${COLORS.sub}">神奈川県33市町村のペット同伴避難情報を自治体公式一次情報から検証</text>
</svg>`;
}

async function renderPng(svg, outPath) {
  await sharp(Buffer.from(svg)).png().toFile(outPath);
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const { municipalities } = await import(
    path.join(projectRoot, "src", "data", "municipalities.ts")
  );

  const failures = [];

  await renderPng(
    buildSvg({ heading: "神奈川県ペット防災", subheading: "33市町村のペット同伴避難情報" }),
    path.join(outDir, "default.png")
  ).catch((err) => failures.push({ slug: "default", err }));

  const subheadingByStatus = {
    confirmed: "自治体公式情報を検証済み",
    needs_research: "情報未確認（要調査）",
    no_policy: "同伴避難の制度なし（確認済み）",
  };

  for (const m of municipalities) {
    const subheading = subheadingByStatus[m.confirmationStatus];
    try {
      await renderPng(buildSvg({ heading: m.name, subheading }), path.join(outDir, `${m.slug}.png`));
    } catch (err) {
      failures.push({ slug: m.slug, err });
    }
  }

  if (failures.length > 0) {
    console.error(`OGP image generation failed for ${failures.length} municipalities:`);
    for (const f of failures) {
      console.error(`  - ${f.slug}: ${f.err.message}`);
    }
    process.exit(1);
  }

  console.log(`OGP images generated: ${municipalities.length + 1} files in ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
