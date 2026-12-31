"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Avatar from "./Avatar";
import { act, uploadPhoto } from "./photo";
import { field, label, errorText } from "./forms";

type Props = {
  name: string;
  town: string;
  bio: string;
  avatar: string | null;
  agreed: boolean;
  next: string;
};

export default function ProfileForm(p: Props) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(p.name);
  const [town, setTown] = useState(p.town);
  const [bio, setBio] = useState(p.bio);
  const [avatar, setAvatar] = useState(p.avatar);
  const [agree, setAgree] = useState(p.agreed);
  const [busy, setBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setPhotoBusy(true);
    setError("");
    try {
      setAvatar(await uploadPhoto(f, true));
    } catch (err) {
      setError((err as Error).message === "unreadable" ? "That photo couldn't be read. Try a JPEG or PNG." : (err as Error).message);
    } finally {
      setPhotoBusy(false);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      await act("profile", { name, town, bio, avatar, agree });
      if (!p.agreed) {
        router.replace(p.next);
        router.refresh();
        return;
      }
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <div className="flex items-center gap-5">
        <button type="button" onClick={() => fileRef.current?.click()} className="relative group" aria-label="Choose a profile picture">
          <Avatar member={{ name: name || "?", avatar_url: avatar }} size={92} />
          <span className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/25 transition-colors" />
          {photoBusy && <span className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center text-[12px] text-white">Saving…</span>}
        </button>
        <div>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-outline !py-2.5 !px-4">
            {avatar ? "Change Photo" : "Add a Photo"}
          </button>
          {avatar && (
            <button type="button" onClick={() => setAvatar(null)} className="block text-[13px] underline text-[var(--espresso-2)] mt-2">
              Remove photo
            </button>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-7">
        <label className={label}>
          Name people see
          <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} className={field} placeholder="Jake, or Jake R." autoComplete="given-name" />
        </label>
        <label className={label}>
          Town or county
          <input value={town} maxLength={50} onChange={(e) => setTown(e.target.value)} className={field} placeholder="Pikeville" />
        </label>
      </div>
      <label className={`${label} mt-4`}>
        About you <span className="normal-case tracking-normal font-normal text-[var(--espresso-2)]">(optional)</span>
        <textarea value={bio} maxLength={300} rows={3} onChange={(e) => setBio(e.target.value)} className={field} placeholder="Bass on Cumberland, camping at Natural Bridge since I was six…" />
      </label>

      {!p.agreed && (
        <label className="flex items-start gap-3 mt-5 text-[14px] leading-snug text-[var(--espresso)]">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--espresso)]" />
          <span>
            I&apos;ll keep it friendly and follow the{" "}
            <Link href="/bluegrass-dispatch/rules" target="_blank" className="underline">house rules</Link>.
          </span>
        </label>
      )}

      <button type="submit" disabled={busy || photoBusy} className="btn w-full justify-center mt-6 disabled:opacity-40">
        {busy ? "Saving…" : p.agreed ? "Save" : "Join the Dispatch"}
      </button>
      {saved && <p className="text-[14px] text-[var(--forest)] mt-3">Saved.</p>}
      {error && <p className={errorText}>{error}</p>}
    </form>
  );
}
