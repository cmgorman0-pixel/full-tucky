"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { act, uploadPhoto } from "./photo";
import { field, label, errorText } from "./forms";

type Cat = { slug: string; name: string; blurb: string };

/** Starts a topic (with categories) or adds a reply (with topicId). */
export default function Composer({
  categories,
  category: startCategory,
  topicId,
  trusted,
}: {
  categories?: readonly Cat[];
  category?: string;
  topicId?: string;
  trusted: boolean;
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const isTopic = !topicId;
  const [category, setCategory] = useState(startCategory || categories?.[0]?.slug || "");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sentPending, setSentPending] = useState(false);
  const max = isTopic ? 5000 : 3000;

  async function addPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []).slice(0, 4 - photos.length);
    e.target.value = "";
    setError("");
    setUploading((n) => n + files.length);
    for (const f of files) {
      try {
        const url = await uploadPhoto(f);
        setPhotos((p) => (p.length < 4 ? [...p, url] : p));
      } catch (err) {
        setError((err as Error).message === "unreadable" ? "One photo couldn't be read. Try a JPEG or PNG." : (err as Error).message);
      } finally {
        setUploading((n) => n - 1);
      }
    }
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isTopic) {
        const r = await act<{ id: string; pending: boolean }>("topic", { category, title, body, photos });
        router.push(`/bluegrass-dispatch/t/${r.id}${r.pending ? "?waiting=1" : ""}`);
        router.refresh();
      } else {
        const r = await act<{ pending: boolean }>("reply", { topicId, body, photos });
        setBody("");
        setPhotos([]);
        setSentPending(r.pending);
        setBusy(false);
        router.refresh();
      }
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const ready = (isTopic ? title.trim().length >= 3 : true) && (body.trim() || photos.length) && !uploading && !busy;

  return (
    <form onSubmit={send} noValidate>
      {isTopic && categories && (
        <fieldset>
          <legend className={label}>Where does it go?</legend>
          <div className="grid sm:grid-cols-2 gap-2 mt-2">
            {categories.map((c) => (
              <label
                key={c.slug}
                className={`flex gap-3 items-start p-3 border cursor-pointer transition-colors ${
                  category === c.slug ? "border-[var(--espresso)] bg-white" : "border-[var(--line)] bg-white/40 hover:bg-white/70"
                }`}
              >
                <input type="radio" name="category" value={c.slug} checked={category === c.slug} onChange={() => setCategory(c.slug)} className="mt-1 accent-[var(--espresso)]" />
                <span>
                  <span className="block font-bold text-[15px] text-[var(--espresso)]">{c.name}</span>
                  <span className="block text-[13px] text-[var(--espresso-2)] leading-snug mt-0.5">{c.blurb}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {isTopic && (
        <label className={`${label} mt-6`}>
          Title
          <input value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} className={field} placeholder="Crappie are biting at Green River Lake" />
        </label>
      )}

      <label className={`${label} ${isTopic ? "mt-5" : ""}`}>
        {isTopic ? "Tell us about it" : "Your reply"}
        <textarea
          value={body}
          maxLength={max}
          rows={isTopic ? 7 : 4}
          onChange={(e) => setBody(e.target.value)}
          className={`${field} leading-relaxed`}
          placeholder={isTopic ? "Where, when, who you were with…" : "Pull up a chair…"}
        />
      </label>
      {body.length > max * 0.8 && <div className="text-right text-[12px] text-[var(--espresso-2)]">{body.length}/{max}</div>}

      {(photos.length > 0 || uploading > 0) && (
        <div className="grid grid-cols-4 gap-2 mt-3">
          {photos.map((u) => (
            <div key={u} className="relative aspect-square">
              <img src={u} alt="" className="w-full h-full object-cover border border-[var(--line)]" />
              <button
                type="button"
                onClick={() => setPhotos((p) => p.filter((x) => x !== u))}
                aria-label="Remove this photo"
                className="absolute top-1 right-1 w-7 h-7 rounded-full bg-black/65 text-white text-[16px] leading-none"
              >
                ×
              </button>
            </div>
          ))}
          {Array.from({ length: uploading }).map((_, i) => (
            <div key={`u${i}`} className="aspect-square bg-[var(--cream-2)] animate-pulse flex items-center justify-center text-[11px] text-[var(--espresso-2)]">
              Adding…
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button type="button" onClick={() => fileRef.current?.click()} disabled={photos.length + uploading >= 4} className="btn btn-outline !py-3 !px-4 disabled:opacity-40">
          Add Photos
        </button>
        <span className="text-[12px] text-[var(--espresso-2)]">Up to 4</span>
        <div className="flex-1" />
        <button type="submit" disabled={!ready} className="btn !py-3 !px-6 disabled:opacity-40">
          {busy ? "Posting…" : isTopic ? "Post It" : "Reply"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple onChange={addPhotos} className="hidden" />
      </div>
      {!trusted && (
        <p className="text-[13px] text-[var(--espresso-2)] mt-3">
          Your first couple of posts get a quick look from Ben or Joe before they show up.
        </p>
      )}
      {sentPending && <p className="text-[14px] text-[var(--forest)] mt-3">Thanks. Your reply will show once Ben or Joe have had a look.</p>}
      {error && <p className={errorText}>{error}</p>}
    </form>
  );
}
