import Link from "next/link";
import { pageMeta } from "@/lib/share";
import { STORE_LINKS } from "@/lib/store";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "About",
  description:
    "Full 'Tucky is built from the same dirt, sweat, and bourbon that make Kentucky what it is. Beyond Southern: Southern, and then some.",
  path: "/about",
  image: "/images/lifestyle/statement-band.jpg",
});

export default function About() {
  return (
    <div className="bg-[var(--cream)]">
      <div className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/lifestyle/statement-band.jpg"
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
                "linear-gradient(to top, rgba(20,14,10,.82), rgba(20,14,10,.25) 60%, rgba(20,14,10,.55))",
            }}
          />
        </div>
        <div className="relative z-10">
          <Header active="/about" overlay />
          <div className="px-8 md:px-14 pt-20 pb-24 md:pt-28 md:pb-32 max-w-3xl">
            <div className="eyebrow text-[var(--cream-2)]">Our Story</div>
            <h1 className="text-5xl md:text-[68px] leading-[0.95] text-[var(--cream)] mt-3">
              EVERYBODY&apos;S GOT
              <br />
              A SPOT.
            </h1>
          </div>
        </div>
      </div>

      {/* THE FEELING */}
      <section className="max-w-2xl mx-auto px-8 py-24">
        <p className="text-[19px] leading-[1.75] text-[var(--espresso)]">
          Maybe it&apos;s a bend in the creek where the fish actually bite, and you&apos;ve never
          told anybody exactly where it is. Maybe it&apos;s a gravel pull-off you know by feel in
          the dark. Maybe it&apos;s your grandmother&apos;s kitchen in August, the window unit
          running, somebody arguing about the game in the next room.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-6">
          Whatever it is, you can put yourself back there in about half a second. That&apos;s the
          feeling we&apos;re after: the places and people that made you, the ones you&apos;d drive four hours to get back to.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          Full &apos;Tucky is for the ones who show up early, stay late, and don&apos;t need an
          excuse to have a good time. Every hoodie and hat is made to feel like that
          favorite spot: the tailgate, the backyard fire, the back road you know by heart.
        </p>
      </section>

      {/* THE LINE — the same words the store uses */}
      <section className="bg-[var(--espresso)] px-8 md:px-14 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[32px] md:text-[42px] leading-[1.15] text-[var(--cream)] font-[family-name:var(--font-display)]">
            Southern, and then some.
          </p>
          <p className="text-[15px] leading-relaxed text-[var(--cream-2)] mt-8 max-w-xl mx-auto">
            Bourbon and bluegrass, creek bottoms and back roads, a ball game on the radio and a
            fire that burns past midnight.
          </p>
        </div>
      </section>

      {/* BEYOND SOUTHERN */}
      <section className="max-w-2xl mx-auto px-8 py-24">
        <div className="eyebrow">What Beyond Southern Means</div>
        <h2 className="text-[40px] mt-3 leading-tight">We Don&apos;t Fit In A Box</h2>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-6">
          Part South, part Midwest, part mountains, and nobody here agrees on where one stops and
          the next one starts. There&apos;s a horse farm down the road from a truck plant, and
          the same folks have worked at both.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          That&apos;s what Beyond Southern means. We hold on to the good parts: manners, supper, a
          front porch, a neighbor with jumper cables. We make room for the rest.
        </p>
        <p className="text-[19px] leading-[1.7] text-[var(--espresso)] mt-6 font-semibold">
          If &ldquo;Southern&rdquo; has always felt one size too small, this is for you.
        </p>
      </section>

      {/* ROOTED — SPLIT */}
      <section className="grid md:grid-cols-2 border-t border-[var(--line)]">
        <div className="relative min-h-[360px] md:min-h-[560px]">
          <Image
            src="/images/lifestyle/downtown-walk.jpg"
            alt="Friends in Full 'Tucky gear on a Kentucky main street"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 bg-[var(--cream-2)]">
          <div className="eyebrow">Our Roots</div>
          <h2 className="text-[38px] mt-2.5 leading-tight">Rooted Where It Matters</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 max-w-md">
            Our designs come from what&apos;s around us: rolling hills, horse barns, Friday night
            lights, the sound of gravel under your boots.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            We wanted a hat and a hoodie that looked like home and couldn&apos;t find the ones we
            had in mind. So we made them ourselves.
          </p>
        </div>
      </section>

      {/* MADE RIGHT — SPLIT REVERSED */}
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 order-2 md:order-1">
          <div className="eyebrow">How It&apos;s Made</div>
          <h2 className="text-[38px] mt-2.5 leading-tight">No Cut Corners</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 max-w-md">
            We wouldn&apos;t be Full &apos;Tucky if we cut corners. Every piece is designed here
            in Kentucky, with details that mean something.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            A hat that breaks in right. A hoodie that feels like you&apos;ve had it for years. We
            keep it simple and take our time getting it right.
          </p>
        </div>
        <div className="relative min-h-[360px] md:min-h-[560px] order-1 md:order-2">
          <Image
            src="/images/lifestyle/hat-back.jpg"
            alt="Beyond Southern embroidery on a Full 'Tucky cap"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="max-w-2xl mx-auto px-8 py-24 text-center">
        <div className="eyebrow">Who It&apos;s For</div>
        <h2 className="text-[40px] mt-3 leading-tight">For The Ones Who Live Full</h2>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-6">
          The ones who clock in early and still make it to the tailgate. The ones who pour a
          little extra, laugh a little louder, and stay to help fold up the chairs.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          If that sounds like you, or somebody you&apos;re kin to, pull up a chair.
        </p>
      </section>

      {/* CLOSING */}
      <section className="relative min-h-[460px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-poster.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(20,14,10,.7)]" />
        <div className="relative z-10 text-center px-8 py-20">
          <h2 className="text-[46px] md:text-[56px] text-[var(--cream)] leading-none">
            WHAT&apos;S YOUR TUCKY?
          </h2>
          <p className="text-[var(--cream-2)] max-w-lg mx-auto mt-6 leading-relaxed">
            East to west, city to country, Cards and Cats, young and old. Everybody&apos;s got a
            spot. Tell us about yours.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-9">
            <Link href="/your-tucky" className="btn btn-cream">
              Tell Us Yours
            </Link>
            <Link href={STORE_LINKS.all} className="btn btn-ghost">
              Shop the Gear
            </Link>
          </div>
        </div>
      </section>

      <Footer hills={false} />
    </div>
  );
}
