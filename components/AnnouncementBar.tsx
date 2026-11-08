"use client";

import { useEffect, useState } from "react";
import { SHIPPING_FLAT_CENTS, FREE_EXCHANGE_SHIPPING, RETURN_WINDOW_DAYS } from "@/lib/commerce";
import { SITE_LOCATION } from "@/lib/site";

// Only claims the store actually honors, read from the same settings checkout uses.
const MESSAGES = [
  SHIPPING_FLAT_CENTS === 0 ? "Free shipping on every order" : null,
  FREE_EXCHANGE_SHIPPING ? `Free exchanges within ${RETURN_WINDOW_DAYS} days` : null,
  `Born in ${SITE_LOCATION}`,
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
      {/* Desktop: show every message at once. Mobile: rotate one at a time. */}
      <div className="hidden md:flex items-center gap-10">
        {MESSAGES.map((m, n) => (
          <span key={m} className="flex items-center gap-10">
            {n > 0 && <span aria-hidden className="text-[var(--amber)]">&#9670;</span>}
            {m}
          </span>
        ))}
      </div>
      <div className="md:hidden" aria-live="polite">
        <span key={i} className="inline-block animate-[fadeIn_.5s_ease]">
          {MESSAGES[i]}
        </span>
      </div>
    </div>
  );
}
