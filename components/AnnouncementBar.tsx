"use client";

import { useEffect, useState } from "react";
import { FREE_SHIPPING_LINE } from "@/lib/commerce";
import { SITE_TAGLINE } from "@/lib/site";

// Only claims the store actually honors, read from the same settings checkout uses.
const MESSAGES = [
  "Born in Kentucky",
  SITE_TAGLINE,
  FREE_SHIPPING_LINE,
].filter(Boolean) as string[];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (MESSAGES.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % MESSAGES.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-[var(--espresso)] text-[var(--cream)] text-[11.5px] font-semibold uppercase tracking-[0.2em] text-center h-9 flex items-center justify-center px-4">
      {/* Wide screens show every message at once. Phones and tablets rotate one at a time. */}
      <div className="hidden lg:flex items-center gap-10 whitespace-nowrap">
        {MESSAGES.map((m, n) => (
          <span key={m} className="flex items-center gap-10">
            {n > 0 && <span aria-hidden className="text-[var(--amber)]">&#9670;</span>}
            {m}
          </span>
        ))}
      </div>
      {/* Not announced: a line that changes every few seconds would talk over the page. */}
      <div className="lg:hidden">
        <span key={i} className="inline-block animate-[fadeIn_.5s_ease]">
          {MESSAGES[i]}
        </span>
      </div>
    </div>
  );
}
