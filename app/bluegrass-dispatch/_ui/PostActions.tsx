"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { act } from "./photo";

type Props = {
  kind: "topic" | "reply";
  id: string;
  mine: boolean;
  signedIn: boolean;
  mod: boolean;
  pinned?: boolean;
  locked?: boolean;
  status: string;
  canDelete?: boolean;
};

/** The small "···" row under a post: report, remove your own, and moderator tools. */
export default function PostActions(p: Props) {
  const router = useRouter();
  const [open, setOpen] = useState<"" | "report">("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(path: string, body: Record<string, unknown>, done: string, after?: string) {
    setBusy(true);
    setMsg("");
    try {
      await act(path, body);
      setMsg(done);
      setOpen("");
      if (after) router.push(after);
      router.refresh();
    } catch (err) {
      setMsg((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const mod = (action: string, note = "") => run("mod", { action, kind: p.kind, id: p.id, note }, "Done.");
  const btn = "text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--espresso-2)] hover:text-[var(--barnred)] disabled:opacity-40";

  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {p.signedIn && !p.mine && p.status === "live" && (
          <button type="button" className={btn} onClick={() => setOpen(open ? "" : "report")}>
            Report
          </button>
        )}
        {p.mine && p.canDelete !== false && (
          <button
            type="button"
            className={btn}
            disabled={busy}
            onClick={() => confirm("Take this down? It can't be put back.") && run("delete", { kind: p.kind, id: p.id }, "Taken down.", p.kind === "topic" ? "/bluegrass-dispatch" : undefined)}
          >
            Take Down
          </button>
        )}
        {p.mod && p.status !== "live" && (
          <button type="button" className={btn} disabled={busy} onClick={() => mod("approve")}>
            Approve
          </button>
        )}
        {p.mod && !p.mine && p.status !== "removed" && (
          <button type="button" className={btn} disabled={busy} onClick={() => confirm("Remove this post?") && mod("remove")}>
            Remove
          </button>
        )}
        {p.mod && p.kind === "topic" && (
          <>
            <button type="button" className={btn} disabled={busy} onClick={() => mod(p.pinned ? "unpin" : "pin")}>
              {p.pinned ? "Unpin" : "Pin"}
            </button>
            <button type="button" className={btn} disabled={busy} onClick={() => mod(p.locked ? "unlock" : "lock")}>
              {p.locked ? "Reopen" : "Close Replies"}
            </button>
          </>
        )}
      </div>
      {open === "report" && (
        <div className="mt-3 p-3 bg-white/70 border border-[var(--line)]">
          <label className="block text-[13px] text-[var(--espresso)]">
            What&apos;s wrong with it? (optional)
            <input value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} className="w-full mt-1.5 px-3 py-2 text-[15px] border border-[var(--line)] bg-white" placeholder="Mean, spam, not true…" />
          </label>
          <div className="flex gap-3 mt-3">
            <button type="button" disabled={busy} onClick={() => run("report", { kind: p.kind, id: p.id, reason }, "Thanks. Ben or Joe will take a look.")} className="btn !py-2.5 !px-4">
              Send Report
            </button>
            <button type="button" onClick={() => setOpen("")} className="text-[13px] underline">
              Cancel
            </button>
          </div>
        </div>
      )}
      {msg && <p className="text-[13px] text-[var(--espresso-2)] mt-2">{msg}</p>}
    </div>
  );
}
