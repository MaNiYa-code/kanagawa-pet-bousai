export type FreshnessLevel = "green" | "amber" | "gray";

export interface FreshnessResult {
  level: FreshnessLevel;
  label: string;
}

/**
 * Buckets: 0-30 days = green, 31-90 = amber, 91+ = gray.
 * Returns gray "要調査" for null/invalid input rather than throwing —
 * this runs client-side per office-hours/eng-review decision (see FreshnessBadge).
 */
export function getFreshness(lastConfirmed: string | null): FreshnessResult | null {
  if (!lastConfirmed) {
    return null;
  }

  const confirmedDate = new Date(lastConfirmed);
  if (Number.isNaN(confirmedDate.getTime())) {
    return null;
  }

  const now = new Date();
  const diffMs = now.getTime() - confirmedDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return null;
  }

  if (diffDays <= 30) {
    return { level: "green", label: `確認済み・${diffDays}日前` };
  }
  if (diffDays <= 90) {
    return { level: "amber", label: `確認済み・${diffDays}日前` };
  }
  return { level: "gray", label: "要再確認" };
}
