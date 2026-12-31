"use client";

import { useState } from "react";
import type { PorchAnswer } from "@/lib/porch";
import { CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";

const ANSWER_MAX = 280;
const field =
  "w-full px-3.5 py-3 border-[1.5px] border-[var(--line)] bg-[var(--cream)] text-[16px] text-[var(--espresso)] focus:outline-none focus:border-[var(--amber)]";
const label =
  "block text-[12.5px] font-bold uppercase tracking-wide text-[var(--espresso-2)] mb-2";

/** The question of the week, a short answer box, and the answers we've posted. */
export default function FrontPorch({
  question,
  answers,
}: {
  question: string;
  answers: PorchAnswer[];
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [text, setText] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.set("question", question);
    try {
      const res = await fetch("/api/story", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.sent) return setStatus("sent");
      setError(
        res.status === 429
          ? "That's a few in a row. Give it a few minutes and try again."
          : `That didn't go through. Try again, or email it to ${CONTACT_EMAIL}.`
      );
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    }
    setStatus("failed");
  }

  return (
    <section id="front-porch" className="scroll-mt-20 bg-[var(--cream-2)] border-b border-[var(--line)] px-8 md:px-14 py-14 md:py-16">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div>
          <h2 className="text-[42px] md:text-[56px] leading-none">ON THE FRONT PORCH.</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            A question, a good story, or something we&rsquo;ve been thinking about. Pull up a chair
            and tell us what you think.
          </p>
          <div className="eyebrow mt-9">This Week&rsquo;s Question</div>
          <h3 className="text-[28px] md:text-[36px] leading-[1.08] mt-2">{question}</h3>
        </div>

        {status === "sent" ? (
          <div role="status" className="border border-[var(--line)] bg-[var(--cream)] px-6 py-8">
            <div className="eyebrow">Got It</div>
            <p className="text-[var(--espresso-2)] mt-3 leading-relaxed">
              Thanks for sitting a while. We&rsquo;ll give it a read before it goes up.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] w-px h-px opacity-0"
            />
            <div>
              <label className={label} htmlFor="porch-answer">
                Your Answer
              </label>
              <textarea
                id="porch-answer"
                name="story"
                rows={3}
                required
                maxLength={ANSWER_MAX}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className={field}
              />
              {text.length > ANSWER_MAX - 60 && (
                <p className="text-[12.5px] text-[var(--espresso-2)] mt-1">
                  {ANSWER_MAX - text.length} characters left
                </p>
              )}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={label} htmlFor="porch-name">
                  First Name
                </label>
                <input id="porch-name" name="name" required maxLength={40} autoComplete="given-name" className={field} />
              </div>
              <div>
                <label className={label} htmlFor="porch-town">
                  Town or County
                </label>
                <input id="porch-town" name="town" required maxLength={60} className={field} />
              </div>
            </div>
            <div>
              <label className={label} htmlFor="porch-email">
                Email <span className="font-normal normal-case">(never shown)</span>
              </label>
              <input id="porch-email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
            </div>
            <label className="flex items-start gap-3 text-[13.5px] text-[var(--espresso-2)] leading-relaxed">
              <input type="checkbox" name="share" value="yes" required className="mt-1 w-4 h-4 shrink-0" />
              <span>You can post my answer on the site and social with my first name and town.</span>
            </label>
            {status === "failed" && (
              <p role="alert" className="text-[13.5px] text-[var(--barnred)]">
                {error}
              </p>
            )}
            <button type="submit" disabled={status === "sending"} className="btn self-start disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send My Answer"}
            </button>
            <p className="text-[13px] leading-relaxed text-[var(--espresso-2)]">
              <strong>Porch rules:</strong> be neighborly. Tease the team, never the person. No
              politics, no name-calling. Only share spots you don&rsquo;t mind the rest of us
              finding. We read every answer before it goes up.
            </p>
          </form>
        )}
      </div>

      {answers.length > 0 && (
        <div className="mt-14 border-t border-[var(--line)] pt-10">
          <div className="eyebrow mb-7">Heard On The Porch</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {answers.slice(0, 9).map((a) => (
              <figure key={`${a.name}-${a.town}-${a.text}`} className="bg-[var(--cream)] border border-[var(--line)] p-6">
                <div className="text-[12.5px] text-[var(--espresso-2)]">{a.question}</div>
                <blockquote className="text-[17px] leading-relaxed text-[var(--espresso)] mt-2">
                  &ldquo;{a.text}&rdquo;
                </blockquote>
                <figcaption className="text-[13px] font-semibold text-[var(--espresso-2)] mt-4">
                  {a.name}, {a.town}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
