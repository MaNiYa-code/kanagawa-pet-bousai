import type { Municipality } from "../data/municipalities";

export interface ChecklistItem {
  key: string;
  title: string;
  description?: string;
}

const FIXED_ITEMS: ChecklistItem[] = [
  { key: "id-tag", title: "迷子札・鑑札・狂犬病予防注射済票" },
  { key: "cage", title: "ケージ／キャリー" },
];

const SAME_ROOM_NOTICE: ChecklistItem = {
  key: "same-room-notice",
  title: "同伴避難時の注意",
  description:
    "避難スペースはペットと同じ空間になる場合があります。アレルギーが気になる方は他の避難場所もご検討ください。",
};

/**
 * Priority order: any non-"confirmed" status (needs_research OR no_policy) overrides
 * every other rule (design doc §Approach B, confirmed in /plan-eng-review) — only the
 * two fixed items show for both. The page itself renders the distinct "情報未確認" vs
 * "制度なし" notice separately (research-block in [slug].astro), so this function
 * doesn't duplicate that message as a checklist row.
 * Confirmed municipalities show fixed items plus any conditional items their data has.
 */
export function generateChecklist(municipality: Municipality): ChecklistItem[] {
  if (municipality.confirmationStatus !== "confirmed") {
    return [...FIXED_ITEMS];
  }

  const items: ChecklistItem[] = [...FIXED_ITEMS];

  if (municipality.stockpileDays !== null) {
    items.push({
      key: "stockpile",
      title: `フード・水（${municipality.stockpileDays}日分）`,
    });
  }

  if (municipality.excludedAnimals !== null && municipality.excludedAnimals.length > 0) {
    items.push({
      key: "excluded-animals",
      title: "受入できない動物にご注意ください",
      description: municipality.excludedAnimals.join("、"),
    });
  }

  if (municipality.evacuationType === "same_room") {
    items.push(SAME_ROOM_NOTICE);
  }

  return items;
}
