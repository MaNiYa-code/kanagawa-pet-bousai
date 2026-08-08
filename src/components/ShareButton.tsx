import { useState } from "react";

interface Props {
  title: string;
  url: string;
}

async function copyToClipboard(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    // clipboard unavailable (permissions, non-HTTPS context) — no further fallback for MVP
    return false;
  }
}

export default function ShareButton({ title, url }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        // AbortError = user closed the native share sheet, not a failure.
        // Any other rejection (e.g. NotAllowedError in restrictive contexts)
        // falls through to the clipboard fallback below instead of going silent.
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }

    if (await copyToClipboard(url)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button type="button" className="action-link" onClick={handleClick} aria-label="このページを共有する">
      {copied ? "コピーしました" : "共有する"}
    </button>
  );
}
