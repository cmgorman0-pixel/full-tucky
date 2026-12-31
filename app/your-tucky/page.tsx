import Link from "next/link";
import { pageMeta } from "@/lib/share";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoryForm from "./StoryForm";

export const metadata = pageMeta({
  title: "What's Your Tucky?",
  description:
    "Everybody's got a place, a person, or a memory that makes Kentucky feel like home. Tell Full ’Tucky yours, and send a photo if you've got one.",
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
            <h1 className="text-5xl md:text-[60px] leading-[0.95] text-[var(--cream)]">
              WHAT&rsquo;S YOUR TUCKY?
            </h1>
            <div className="text-[var(--cream-2)] mt-5 max-w-lg leading-relaxed space-y-3">
              <p>
                Everybody&rsquo;s got a place, a person, or a memory that makes Kentucky feel like
                home.
              </p>
              <p>
                Maybe it&rsquo;s where you learned to fish. Where your family used to camp. Your
                grandparents&rsquo; porch. The friends you&rsquo;ve been watching ballgames with for
                twenty years.
              </p>
              <p>Whatever it is, we want to hear it.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-14 md:gap-20 px-8 md:px-14 py-20 max-w-[1150px] mx-auto">
        <StoryForm />

        <div>
          <div className="eyebrow">What To Send</div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            It doesn&rsquo;t need to be a long story. A few lines will do.
          </p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            Send a photo if you&rsquo;ve got one. You don&rsquo;t have to be wearing Full ’Tucky,
            and it doesn&rsquo;t have to look like something out of a magazine.
          </p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            Just make it yours.
          </p>

          <div className="eyebrow mt-12">What Happens Next</div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--espresso-2)]">
            We read every story. We may share yours through the{" "}
            <Link href="/bluegrass-dispatch">Bluegrass Dispatch</Link> or on our social pages, with
            your permission.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
