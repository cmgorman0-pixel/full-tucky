import type { Metadata } from "next";
import { QUESTIONS, questionOfTheWeek } from "@/lib/porch";
import AnswerCard from "./AnswerCard";
import CopyCaption from "./CopyCaption";

/**
 * For the team, not for visitors: this week's Front Porch question as an
 * Instagram Story picture, with the steps to post it. Not linked from the site.
 */
export const metadata: Metadata = {
  title: "Front Porch Story Picture",
  robots: { index: false, follow: false },
};

// The question changes every Monday.
export const revalidate = 3600;

export default function PorchCardPage() {
  const question = questionOfTheWeek();
  const caption = `This week on the Front Porch: ${question} Tell us at fulltucky.com/links. First name and town, and we read every one.`;

  return (
    <div className="bg-[var(--cream)] min-h-screen px-5 py-10">
      <div className="max-w-[460px] mx-auto">
        <div className="eyebrow">For the team</div>
        <h1 className="text-[40px] leading-none mt-2">This Week&apos;s Story Picture</h1>
        <p className="text-[15px] text-[var(--espresso-2)] mt-3 leading-relaxed">
          It changes by itself every Monday morning.
        </p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/porch-card/story.png"
          alt={`This week on the Front Porch: ${question}`}
          width={1080}
          height={1920}
          className="w-full h-auto mt-6 border border-[var(--line)]"
        />

        <a href="/porch-card/story.png" download="front-porch-story.png" className="btn w-full justify-center mt-5">
          Save the Picture
        </a>
        <p className="text-[13px] text-[var(--espresso-2)] mt-2">
          On an iPhone, you can also press and hold the picture, then tap Save to Photos.
        </p>

        <h2 className="text-[26px] mt-10">Post It</h2>
        <ol className="list-decimal pl-5 mt-3 space-y-2 text-[15px] leading-relaxed text-[var(--espresso)]">
          <li>Add the picture to your Instagram Story.</li>
          <li>
            Add a Link sticker with <strong>fulltucky.com/links</strong> and set it in the open
            space under the question.
          </li>
          <li>
            On Friday, share two or three of the best answers with the{" "}
            <a href="#friday" className="underline">answer picture</a> below (with their OK).
          </li>
        </ol>

        <h2 className="text-[26px] mt-10">Caption for a Post</h2>
        <p className="mt-3 text-[15px] leading-relaxed bg-[var(--cream-2)] border border-[var(--line)] p-4">{caption}</p>
        <CopyCaption text={caption} />

        <h2 className="text-[26px] mt-14" id="friday">Friday: Share an Answer</h2>
        <p className="text-[15px] text-[var(--espresso-2)] mt-2 leading-relaxed">
          Paste a real answer someone sent, exactly as they wrote it, with their first name and town.
          The picture is made on your phone; nothing here is sent or posted on the site.
        </p>
        <AnswerCard questions={QUESTIONS} current={question} />
      </div>
    </div>
  );
}
