"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Friday's picture: one real answer someone sent, as an Instagram Story.
 * Drawn on the phone; nothing typed here is sent anywhere or shown on the site.
 */

const W = 1080;
const H = 1920;
const CREAM = "#f6efe2";
const AMBER = "#d39243";
const MAX = 280;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Splits text into lines that fit `width` in the context's current font. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export default function AnswerCard({ questions, current }: { questions: readonly string[]; current: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [question, setQuestion] = useState(current);
  const [name, setName] = useState("");
  const [town, setTown] = useState("");
  const [answer, setAnswer] = useState("");
  const [okd, setOkd] = useState(false);
  const [assets, setAssets] = useState<{ photo: HTMLImageElement; logo: HTMLImageElement; display: string; accent: string } | null>(null);

  // The photo, the logo and the site's own two fonts, once.
  useEffect(() => {
    const css = getComputedStyle(document.body);
    const display = css.getPropertyValue("--font-display").trim() || "Arial Narrow";
    const accent = css.getPropertyValue("--font-accent").trim() || "Georgia";
    Promise.all([
      loadImage("/images/hero-poster.jpg"),
      loadImage("/images/fulltucky-logo-light.png"),
      document.fonts.load(`64px ${display}`),
      document.fonts.load(`italic 500 64px ${accent}`),
    ])
      .then(([photo, logo]) => setAssets({ photo, logo, display, accent }))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !assets) return;
    const { photo, logo, display, accent } = assets;

    // Photo, cropped to the Story's shape the same way as Monday's picture.
    const scale = H / photo.height;
    const pw = photo.width * scale;
    ctx.drawImage(photo, -Math.max(0, pw - W) * 0.65, 0, pw, H);
    const shade = ctx.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, "rgba(20,14,10,.92)");
    shade.addColorStop(0.5, "rgba(20,14,10,.85)");
    shade.addColorStop(0.72, "rgba(20,14,10,.6)");
    shade.addColorStop(1, "rgba(20,14,10,.94)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);

    // Logo, with the file's empty margin cropped away.
    const m = logo.width * 0.117;
    ctx.drawImage(logo, m, m, logo.width - 2 * m, logo.height - 2 * m, 90, 170, 230, 230);

    let y = 500;
    ctx.fillStyle = AMBER;
    ctx.fillRect(90, y - 16, 70, 4);
    ctx.font = `italic 500 50px ${accent}`;
    ctx.textBaseline = "alphabetic";
    ctx.fillText("From the Front Porch", 184, y);

    y += 80;
    ctx.fillStyle = "rgba(246,239,226,.75)";
    ctx.font = `60px ${display}`;
    for (const l of wrap(ctx, question.toUpperCase(), W - 180)) {
      ctx.fillText(l, 90, y);
      y += 62;
    }

    // The answer, as big as it can be while it fits.
    const text = answer.trim() || "Their answer goes here.";
    let size = 84;
    let lines: string[] = [];
    for (; size >= 48; size -= 4) {
      ctx.font = `italic 500 ${size}px ${accent}`;
      lines = wrap(ctx, `\u201C${text}\u201D`, W - 180);
      if (lines.length * size * 1.28 <= 760) break;
    }
    y += 70;
    ctx.fillStyle = CREAM;
    for (const l of lines) {
      y += size * 1.28;
      ctx.fillText(l, 90, y);
    }

    const who = [name.trim(), town.trim()].filter(Boolean).join(", ") || "First name, town";
    ctx.fillStyle = AMBER;
    ctx.font = `64px ${display}`;
    ctx.fillText(`\u2014 ${who.toUpperCase()}`, 90, y + 110);

    ctx.fillStyle = CREAM;
    ctx.font = `64px ${display}`;
    ctx.fillText("ANSWER AT FULLTUCKY.COM", 90, H - 190);
  }, [assets, question, name, town, answer]);

  function save() {
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `front-porch-${(name || "answer").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/png");
  }

  const field =
    "w-full mt-1.5 px-3 py-2.5 text-[16px] bg-[var(--cream-2)] border border-[var(--line)] focus:outline-none focus:border-[var(--amber)]";
  const label = "block text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--espresso)] mt-4";
  const ready = okd && answer.trim() && name.trim() && town.trim();

  return (
    <div>
      <label className={label}>
        Question
        <select value={question} onChange={(e) => setQuestion(e.target.value)} className={field}>
          {questions.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        Their answer, word for word
        <textarea
          value={answer}
          maxLength={MAX}
          rows={4}
          onChange={(e) => setAnswer(e.target.value)}
          className={field}
        />
        <span className="block text-right normal-case tracking-normal font-normal text-[12px] text-[var(--espresso-2)]">
          {answer.length}/{MAX}
        </span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>
          First name
          <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} className={field} />
        </label>
        <label className={label}>
          Town or county
          <input value={town} maxLength={40} onChange={(e) => setTown(e.target.value)} className={field} />
        </label>
      </div>
      <label className="flex items-start gap-3 mt-4 text-[14px] leading-snug text-[var(--espresso)]">
        <input type="checkbox" checked={okd} onChange={(e) => setOkd(e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0" />
        They checked the box to share it, or told us yes.
      </label>

      <canvas
        ref={canvas}
        width={W}
        height={H}
        aria-label="Preview of the answer picture"
        className="w-full h-auto mt-5 border border-[var(--line)] bg-[var(--espresso)]"
      />
      <button type="button" onClick={save} disabled={!ready} className="btn w-full justify-center mt-4 disabled:opacity-40">
        Save the Picture
      </button>
      {!ready && (
        <p className="text-[13px] text-[var(--espresso-2)] mt-2">
          Fill in the answer, name and town, and check the box, to save it.
        </p>
      )}
    </div>
  );
}
