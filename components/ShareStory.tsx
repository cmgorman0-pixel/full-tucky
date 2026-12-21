"use client";

import { useState } from "react";

/** Opens the phone's own share sheet; where there isn't one, copies the link. */
export default function ShareStory({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (navigator.share) {
      // A closed share sheet rejects; that is the reader changing their mind.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  return (
    <button type="button" onClick={share} className="btn btn-outline" aria-live="polite">
      {copied ? "Link copied" : "Share this story"}
    </button>
  );
}
