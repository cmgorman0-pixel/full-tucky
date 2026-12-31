/**
 * Redraws a phone photo as a JPEG no wider than `side`. Phone photos are often
 * 5-10 MB; redrawing also drops the hidden details a phone saves in a photo,
 * including where it was taken.
 */
export async function shrinkPhoto(file: File, side = 1800, maxBytes = 2_400_000, square = false): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("unreadable"));
      el.src = url;
    });
    const w = img.naturalWidth, h = img.naturalHeight;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("unreadable");
    if (square) {
      const s = Math.min(w, h);
      canvas.width = canvas.height = Math.min(side, s);
      ctx.drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, canvas.width, canvas.height);
    } else {
      const scale = Math.min(1, side / Math.max(w, h));
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
    for (const q of [0.85, 0.72, 0.6, 0.5]) {
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", q));
      if (blob && blob.size <= maxBytes) return blob;
    }
    throw new Error("too-large");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Shrinks and uploads; returns the stored photo's address. */
export async function uploadPhoto(file: File, forFace = false): Promise<string> {
  const blob = await shrinkPhoto(file, forFace ? 480 : 1800, 2_400_000, forFace);
  const fd = new FormData();
  fd.append("photo", blob, "photo.jpg");
  if (forFace) fd.append("for", "face");
  const r = await fetch("/api/porch/photo", { method: "POST", body: fd });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "That photo didn't upload.");
  return j.url;
}

/** POSTs JSON to a Porch action and returns its answer, throwing its message on failure. */
export async function act<T = Record<string, unknown>>(path: string, body: unknown): Promise<T> {
  const r = await fetch(`/api/porch/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong. Try again.");
  return j as T;
}
