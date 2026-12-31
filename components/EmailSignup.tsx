"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "skipped" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.sent) setStatus("done");
      else if (res.ok && data.skipped) setStatus("skipped");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="text-lg text-[var(--cream)]">
        You&rsquo;re on the list. Pull up a chair.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md">
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full h-[50px] px-4 bg-transparent border-[1.5px] border-[oklch(97%_.015_85_/_.45)] text-[var(--cream)] placeholder:text-[oklch(97%_.015_85_/_.6)] focus:outline-none focus:border-[var(--amber)]"
          />
        </label>
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="absolute -left-[9999px]"
          aria-hidden
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn btn-cream justify-center h-[50px] disabled:opacity-60"
        >
          {status === "loading" ? "Joining…" : "Count Me In"}
        </button>
      </div>
      {status === "skipped" && (
        <p className="mt-3 text-[13px] text-[var(--cream-2)]">
          Signups aren&rsquo;t connected yet &mdash; email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-[var(--cream)]">
            {CONTACT_EMAIL}
          </a>{" "}
          and we&rsquo;ll add you.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-[13px] text-[oklch(80%_.12_40)]">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
