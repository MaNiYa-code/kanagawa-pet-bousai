import { useEffect, useState } from "react";
import { getFreshness, type FreshnessResult } from "../lib/freshness";

interface Props {
  lastConfirmed: string | null;
}

/**
 * Client-side only: computes elapsed days at render time so the badge never
 * goes stale between rebuilds (see /plan-ceo-review Scope Decision #1).
 * Renders nothing without JS (no-JS = no layout shift, no missing info since
 * the rest of the page already carries confirmation status in plain text).
 * Confirmed-municipality only — the caller renders its own status dot for
 * needs_research / no_policy rows (see src/pages/[slug].astro), since
 * "elapsed days since confirmed" has no meaning for those.
 */
export default function FreshnessBadge({ lastConfirmed }: Props) {
  const [result, setResult] = useState<FreshnessResult | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setResult(getFreshness(lastConfirmed));
  }, [lastConfirmed]);

  if (!mounted || !result) {
    return null;
  }

  return (
    <span className="status-item">
      <span className={`status-dot ${result.level}`} />
      <span className="v">{result.label}</span>
    </span>
  );
}
