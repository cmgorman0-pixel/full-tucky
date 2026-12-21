import { randomBytes } from "crypto";
import { put } from "@vercel/blob";
import { LIMITS } from "./rules";

/**
 * Saves one photo. The browser has already redrawn it as a JPEG (which also
 * drops where it was taken); this checks the real bytes before keeping it.
 * Vercel Blob in production; public/porch-dev on a development machine.
 */
export async function savePhoto(file: File, folder: "posts" | "faces"): Promise<string> {
  if (file.size > LIMITS.photoBytes) throw new PhotoError("That photo is too large.");
  const bytes = Buffer.from(await file.arrayBuffer());
  const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isJpeg) throw new PhotoError("That photo couldn't be read.");
  const name = `${folder}/${Date.now().toString(36)}-${randomBytes(8).toString("hex")}.jpg`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`porch/${name}`, bytes, {
      access: "public",
      contentType: "image/jpeg",
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
    return blob.url;
  }
  if (process.env.NODE_ENV !== "production") {
    const { mkdir, writeFile } = await import("fs/promises");
    const path = await import("path");
    const dir = path.join(process.cwd(), "public", "porch-dev", folder);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(process.cwd(), "public", "porch-dev", name), bytes);
    return `/porch-dev/${name}`;
  }
  throw new PhotoError("Photos aren't switched on yet.");
}

export class PhotoError extends Error {}

/** Only photos this site stored may be attached to a post. */
export function ownPhotoUrl(u: unknown): u is string {
  if (typeof u !== "string" || u.length > 400) return false;
  if (u.startsWith("/porch-dev/") && process.env.NODE_ENV !== "production") return /^\/porch-dev\/[a-z]+\/[a-z0-9-]+\.jpg$/.test(u);
  return /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/porch\/[a-z]+\/[a-z0-9-]+\.jpg$/i.test(u);
}
