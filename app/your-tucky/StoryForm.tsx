"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "skipped" | "error";

const field =
  "w-full px-3.5 py-3 border-[1.5px] border-[var(--line)] bg-[var(--cream-2)] text-[16px] text-[var(--espresso)] focus:outline-none focus:border-[var(--amber)]";
const label =
  "block text-[12.5px] font-bold uppercase tracking-wide text-[var(--espresso-2)] mb-2";

const MAX_SIDE = 1800;
const MAX_BYTES = 3_000_000;
const STORY_MAX = 3000;

// Redraw the photo as a JPEG no bigger than MAX_SIDE. A phone photo is often
// 5-10 MB, which the server would refuse; redrawing it also drops the hidden
// details a phone saves in a photo, including where it was taken.
async function shrinkPhoto(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("unreadable"));
      el.src = url;
    });
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("unreadable");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.85, 0.7, 0.55]) {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", quality)
      );
      if (blob && blob.size <= MAX_BYTES) return blob;
    }
    throw new Error("too-large");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function StoryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [preview, setPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [reading, setReading] = useState(false);
  const [sentPhoto, setSentPhoto] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function clearPhoto() {
    setPhoto(null);
    setPreview("");
    setPhotoError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setPhotoError("");
    if (!file) return clearPhoto();
    setReading(true);
    try {
      const blob = await shrinkPhoto(file);
      setPhoto(blob);
      setPreview(URL.createObjectURL(blob));
    } catch {
      clearPhoto();
      setPhotoError(
        "We couldn't read that photo. Try a JPG or PNG, or send your story without one."
      );
    } finally {
      setReading(false);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-[var(--line)] bg-[var(--cream-2)] px-6 py-8">
        <div className="eyebrow">Got It</div>
        <p className="text-[var(--espresso-2)] mt-3 leading-relaxed">
          Thanks for telling us yours{sentPhoto ? ", photo and all" : ""}. A real person reads
          every one of these, and we&apos;ll be in touch if we&apos;d like to share it.
        </p>
      </div>
    );
  }

  if (status === "skipped") {
    return (
      <div role="status" className="border border-[var(--line)] bg-[var(--cream-2)] px-6 py-8">
        <div className="eyebrow">Not Connected Yet</div>
        <p className="text-[var(--espresso-2)] mt-3 leading-relaxed">
          This form isn&apos;t hooked up to send yet, so nothing was delivered. Email your story
          and photo to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold">
            {CONTACT_EMAIL}
          </a>{" "}
          and we&apos;ll get it.
        </p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const data = new FormData(e.currentTarget);
    data.delete("photo");
    if (photo) data.append("photo", photo, "tucky-photo.jpg");

    try {
      const res = await fetch("/api/story", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));

      if (json.skipped) return setStatus("skipped");
      if (res.ok && json.sent) {
        setSentPhoto(Boolean(photo));
        return setStatus("sent");
      }

      setStatus("error");
      setError(
        res.status === 429
          ? "Too many stories in a short window. Give it a few minutes and try again."
          : json.error || "Something went wrong sending that."
      );
    } catch {
      setStatus("error");
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={onSubmit}>
      {/* Honeypot — hidden from real visitors, catches scripted submissions. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] w-px h-px opacity-0"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={label} htmlFor="name">
            Your Name
          </label>
          <input id="name" name="name" className={field} type="text" maxLength={100} autoComplete="name" required />
        </div>
        <div>
          <label className={label} htmlFor="town">
            Town or County
          </label>
          <input
            id="town"
            name="town"
            className={field}
            type="text"
            maxLength={100}
            placeholder="Pikeville, Paducah, the West End…"
          />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="email">
          Email
        </label>
        <input id="email" name="email" className={field} type="email" maxLength={200} autoComplete="email" required />
        <p className="text-[12.5px] text-[var(--espresso-2)] mt-1.5">
          Only so we can write back. We never show it.
        </p>
      </div>

      <div>
        <label className={label} htmlFor="story">
          What&apos;s Your Tucky?
        </label>
        <textarea
          id="story"
          name="story"
          className={field}
          rows={7}
          maxLength={STORY_MAX}
          required
          placeholder="The porch, the lake, the shift, the tailgate, the people. A couple of lines is plenty."
        />
      </div>

      <div>
        <label className={label} htmlFor="photo">
          A Photo <span className="font-normal normal-case tracking-normal">(optional)</span>
        </label>
        {preview ? (
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="The photo you chose"
              className="w-32 h-32 object-cover border border-[var(--line)]"
            />
            <button
              type="button"
              onClick={clearPhoto}
              className="text-[13.5px] font-semibold underline text-[var(--espresso-2)] py-2"
            >
              Remove photo
            </button>
          </div>
        ) : null}
        <input
          ref={fileRef}
          id="photo"
          name="photo"
          type="file"
          accept="image/*"
          onChange={onPick}
          className={`${preview ? "sr-only" : "block"} w-full text-sm text-[var(--espresso-2)] file:mr-4 file:px-4 file:py-2.5 file:border-0 file:bg-[var(--espresso)] file:text-[var(--cream)] file:text-[12.5px] file:font-bold file:uppercase file:tracking-wide file:cursor-pointer`}
        />
        <p className="text-[12.5px] text-[var(--espresso-2)] mt-1.5" aria-live="polite">
          {reading
            ? "Getting your photo ready…"
            : "One photo, yours to share. On a phone you can take it right now."}
        </p>
        {photoError && (
          <p className="text-[13.5px] text-[var(--barnred)] mt-1.5" role="alert">
            {photoError}
          </p>
        )}
      </div>

      <label className="flex items-start gap-3 text-[13.5px] text-[var(--espresso-2)] leading-relaxed">
        <input type="checkbox" name="share" value="yes" className="mt-1 w-4 h-4 shrink-0" />
        <span>
          Full&apos;Tucky can share my story and photo on the site and social, with my first name
          and town. Leave this unticked and we&apos;ll ask you first.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending" || reading}
        className="btn self-start mt-1.5 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send My Tucky"}
      </button>

      {status === "error" && (
        <p className="text-[13.5px] text-[var(--barnred)]" role="alert">
          {error} You can also email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
