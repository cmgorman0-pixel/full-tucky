"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { act } from "./photo";
import { field, label, errorText } from "./forms";

/** Sign in or join: an email, then the 6-digit code we send to it. */
export default function JoinForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setBusy(true);
    setError("");
    try {
      await act("code", { email });
      setStep("code");
      setCode("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await act<{ needsProfile: boolean }>("verify", { email, code });
      router.replace(r.needsProfile ? `/bluegrass-dispatch/me?welcome=1&next=${encodeURIComponent(next)}` : next);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  if (step === "email")
    return (
      <form onSubmit={sendCode} noValidate>
        <label className={label}>
          Your email
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            placeholder="you@example.com"
          />
        </label>
        <button type="submit" disabled={busy || !email.includes("@")} className="btn w-full justify-center mt-5 disabled:opacity-40">
          {busy ? "Sending…" : "Email Me a Code"}
        </button>
        {error && <p className={errorText}>{error}</p>}
        <p className="text-[13px] text-[var(--espresso-2)] mt-4 leading-relaxed">
          No password to remember. We email you a 6-digit code each time you sign in. Your email is never shown to anyone.
        </p>
      </form>
    );

  return (
    <form onSubmit={verify} noValidate>
      <p className="text-[15px] text-[var(--espresso-2)] mb-4 leading-relaxed">
        We sent a code to <strong className="text-[var(--espresso)]">{email}</strong>. It can take a minute; check spam if it&apos;s not there.
      </p>
      <label className={label}>
        6-digit code
        <input
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ""))}
          className={`${field} text-[26px] tracking-[0.4em] text-center font-bold`}
        />
      </label>
      <button type="submit" disabled={busy || code.replace(/\D/g, "").length !== 6} className="btn w-full justify-center mt-5 disabled:opacity-40">
        {busy ? "Checking…" : "Sign In"}
      </button>
      {error && <p className={errorText}>{error}</p>}
      <div className="flex justify-between mt-4 text-[13px]">
        <button type="button" onClick={() => setStep("email")} className="underline text-[var(--espresso-2)]">
          Use a different email
        </button>
        <button type="button" onClick={() => sendCode()} disabled={busy} className="underline text-[var(--espresso-2)]">
          Send a new code
        </button>
      </div>
    </form>
  );
}
