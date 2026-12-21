"use client";

import { useState } from "react";

export default function CopyCaption({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this caption:", text);
    }
  }

  return (
    <button type="button" onClick={copy} className="btn btn-outline w-full justify-center mt-3" aria-live="polite">
      {copied ? "Copied" : "Copy the Caption"}
    </button>
  );
}
