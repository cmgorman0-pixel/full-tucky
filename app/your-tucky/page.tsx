import Link from "next/link";
import { pageMeta } from "@/lib/share";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoryForm from "./StoryForm";

export const metadata = pageMeta({
  title: "What's Your Tucky?",
  description:
    "Kentucky looks different to everybody. Tell Full'Tucky yours and send a photo — we run the good ones in the Bluegrass Dispatch.",
  path: "/your-tucky",
  image: "/images/dispatch/campfire.jpg",
});

export default function YourTucky() {
  return (
    <div className="bg-[var(--cream)]">
      <div className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/dispatch/campfire.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(20,14,10,.82), rgba(20,14,10,.3) 60%, rgba(20,14,10,.5))",
            }}
          />
        </div>
        <div className="relative z-10">
          <Header active="/your-tucky" overlay />
          <div className="px-8 md:px-14 pt-16 pb-20 md:pt-20 md:pb-24 max-w-2xl">
            <div className="eyebrow text-[var(--cream-2)]">Tell Us Yours</div>
            <h1 className="text-5xl md:text-[60px] leading-[0.95] text-[var(--cream)] mt-3">
              WHAT&apos;S YOUR TUCKY?
            </h1>
            <p className="text-[var(--cream-2)] mt-5 max-w-md leading-relaxed">
              A bend in the creek. A tailgate lot. Your grandmother&apos;s porch. Kentucky looks
              different to everybody &mdash; that&apos;s the point.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-14 md:gap-20 px-8 md:px-14 py-20 max-w-[1150px] mx-auto">
        <StoryForm />

        <div>
          <div className="eyebrow">What To Send</div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            The fishing hole you learned on, the campsite your grandparents always picked, the
            people and places that make it home. Only share spots you don&apos;t mind us all
            finding. A couple of honest lines beats a polished essay.
          </p>

          <div className="eyebrow mt-12">The Photo</div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            One you took, or one you have the OK to share. It doesn&apos;t need to be pretty and
            you don&apos;t need to be wearing anything of ours.
          </p>

          <div className="eyebrow mt-12">What Happens Next</div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            A real person reads every one. The good ones run in the{" "}
            <Link href="/bluegrass-dispatch">Bluegrass Dispatch</Link>, with your first name and
            town &mdash; and only if you say we can.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
