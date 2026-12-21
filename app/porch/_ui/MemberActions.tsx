"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { act } from "./photo";

/** Moderator tools for one member. */
export default function MemberActions({ id, role, status, admin }: { id: string; role: string; status: string; admin: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const run = async (action: string, ask?: string) => {
    if (ask && !confirm(ask)) return;
    setBusy(true);
    setMsg("");
    try {
      await act("mod", { action, kind: "member", id });
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const btn = "text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--espresso-2)] hover:text-[var(--barnred)] disabled:opacity-40";
  if (role === "admin") return <span className="text-[12px] text-[var(--espresso-2)]">Admin</span>;
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 justify-end">
      {status === "new" && <button className={btn} disabled={busy} onClick={() => run("trust")}>Trust</button>}
      {status !== "banned" ? (
        <button className={btn} disabled={busy} onClick={() => run("ban", "Ban this member? They won't be able to post.")}>Ban</button>
      ) : (
        <button className={btn} disabled={busy} onClick={() => run("unban")}>Unban</button>
      )}
      {admin && status !== "banned" &&
        (role === "moderator" ? (
          <button className={btn} disabled={busy} onClick={() => run("make-member")}>Remove Moderator</button>
        ) : (
          <button className={btn} disabled={busy} onClick={() => run("make-mod", "Make this member a moderator?")}>Make Moderator</button>
        ))}
      {msg && <span className="text-[12px] text-[var(--barnred)] w-full text-right">{msg}</span>}
    </div>
  );
}
