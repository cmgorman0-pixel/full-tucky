/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Avatar from "./Avatar";
import { ago } from "@/lib/porch-forum/rules";
import type { Author } from "@/lib/porch-forum/store";

export function Byline({ author, at, big = false }: { author: Author; at: Date; big?: boolean }) {
  const team = author.handle === "fulltucky";
  return (
    <div className="flex items-center gap-3">
      <Link href={`/bluegrass-dispatch/u/${author.handle}`} className="shrink-0">
        <Avatar member={author} size={big ? 48 : 40} />
      </Link>
      <div className="min-w-0 leading-tight">
        <Link href={`/bluegrass-dispatch/u/${author.handle}`} className="font-bold text-[15px] text-[var(--espresso)] hover:underline">
          {author.name}
        </Link>
        {!team && author.role !== "member" && (
          <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-[0.12em] px-1.5 py-0.5 bg-[var(--bluegrass)] text-[var(--cream)]">
            {author.role === "admin" ? "Full ’Tucky" : "Moderator"}
          </span>
        )}
        <div className="text-[13px] text-[var(--espresso-2)] mt-0.5">
          {author.town}
          {author.town && " · "}
          {ago(at)}
        </div>
      </div>
    </div>
  );
}

export function Body({ text, big = false }: { text: string; big?: boolean }) {
  if (!text) return null;
  return (
    <div className={`whitespace-pre-line break-words text-[var(--espresso)] ${big ? "text-[17px] leading-[1.7]" : "text-[16px] leading-[1.65]"}`}>
      {text}
    </div>
  );
}

export function Photos({ photos }: { photos: string[] }) {
  if (!photos.length) return null;
  const one = photos.length === 1;
  return (
    <div className={`grid gap-1.5 mt-4 ${one ? "grid-cols-1" : "grid-cols-2"}`}>
      {photos.map((u, i) => (
        <a key={u} href={u} target="_blank" rel="noopener" className={`block bg-[var(--cream-2)] overflow-hidden ${one ? "max-h-[560px]" : "aspect-square"} ${photos.length === 3 && i === 0 ? "col-span-2 aspect-[2/1]" : ""}`}>
          <img src={u} alt="" loading="lazy" className={`w-full h-full ${one ? "object-contain max-h-[560px] mx-auto" : "object-cover"} hover:opacity-95`} />
        </a>
      ))}
    </div>
  );
}

export function Waiting({ reason, mod }: { reason: string | null; mod: boolean }) {
  return (
    <div className="text-[13px] px-3 py-2 bg-[var(--amber)]/15 border-l-2 border-[var(--amber)] text-[var(--espresso)] mb-3">
      {mod ? `Waiting for a look${reason ? `: ${reason}` : ""}.` : "Only you can see this until Ben or Joe have had a quick look."}
    </div>
  );
}
