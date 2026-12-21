/* eslint-disable @next/next/no-img-element */

type Who = { name: string; avatar_url: string | null };

const TONES = ["#8a4b2a", "#3e5b45", "#6b4f2c", "#7a2f2a", "#4a5a6a", "#7b6431"];

/** A member's profile picture, or their initial on a warm color. */
export default function Avatar({ member, size = 40, ring = false }: { member: Who; size?: number; ring?: boolean }) {
  const style = { width: size, height: size };
  const cls = `rounded-full object-cover shrink-0 ${ring ? "ring-2 ring-[var(--cream)]" : "ring-1 ring-[var(--line)]"}`;
  if (member.avatar_url) return <img src={member.avatar_url} alt="" width={size} height={size} style={style} className={cls} loading="lazy" />;
  const name = member.name || "?";
  const tone = TONES[name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % TONES.length];
  return (
    <span
      aria-hidden
      style={{ ...style, background: tone, fontSize: size * 0.46 }}
      className={`${cls} inline-flex items-center justify-center font-display text-[var(--cream)] leading-none pt-[0.08em]`}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
