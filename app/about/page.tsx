import Link from "next/link";
import { pageMeta } from "@/lib/share";
import { STORE_LINKS } from "@/lib/store";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = pageMeta({
  title: "About",
  description:
    "Full ’Tucky is a Kentucky lifestyle brand. The places, the people, the traditions, and the way we live. Southern? Sure. But there's more to us than that.",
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
            <h1 className="text-5xl md:text-[68px] leading-[0.95] text-[var(--cream)] text-balance">
              IT&rsquo;S MORE THAN WHERE WE&rsquo;RE FROM.
            </h1>
          </div>
        </div>
      </div>

      {/* WHERE IT CAME FROM */}
      <section className="max-w-2xl mx-auto px-8 py-24">
        <p className="text-[21px] leading-[1.6] text-[var(--espresso)]">
          There&rsquo;s something about Kentucky that sticks with you.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          Maybe it&rsquo;s the summers you spent at your grandparents&rsquo; place. The first fish you
          caught. Opening morning with your dad. The back roads, horse farms, ballgames, and
          weekends that turned into stories you&rsquo;d tell for years.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          Or maybe it&rsquo;s the life you&rsquo;re building here now.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          Full ’Tucky came from an appreciation for all of it. The places, the people, the
          traditions, and the way we live.
        </p>
        <p className="text-[17px] leading-[1.8] text-[var(--espresso-2)] mt-5">
          We wanted something that felt like home without looking like a souvenir. Something
          we&rsquo;d wear ourselves.
        </p>
        <p className="text-[19px] leading-[1.7] text-[var(--espresso)] mt-6 font-semibold">
          That&rsquo;s Full ’Tucky.
        </p>
      </section>

      {/* BEYOND SOUTHERN */}
      <section className="bg-[var(--espresso)] px-8 md:px-14 py-24">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-[40px] md:text-[54px] leading-[1] text-[var(--cream)] text-balance">
            SOUTHERN? SURE. BUT THERE&rsquo;S MORE TO US THAN THAT.
          </h2>
          <div className="mt-8 space-y-5 text-[17px] leading-[1.8] text-[var(--cream-2)]">
            <p>Kentucky has a personality of its own.</p>
            <p>
              We&rsquo;ve got bourbon and basketball, horse farms and factories, deer camps and
              downtown restaurants.
            </p>
            <p>
              We can spend the morning covered in mud and clean up pretty well for dinner.
            </p>
            <p>
              We&rsquo;re proud of the familiar things people associate with Kentucky, but we know
              there&rsquo;s more to this place than what fits on a postcard.
            </p>
            <p className="font-semibold text-[var(--cream)]">
              That&rsquo;s what Beyond Southern means to us.
            </p>
          </div>
        </div>
      </section>

      {/* ROOTED — SPLIT */}
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[360px] md:min-h-[560px]">
          <Image
            src="/images/lifestyle/downtown-walk.jpg"
            alt="Friends in Full ’Tucky gear on a Kentucky main street"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 bg-[var(--cream-2)]">
          <h2 className="text-[42px] md:text-[50px] leading-tight">THIS IS HOME.</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 max-w-md">
            The best things about Kentucky aren&rsquo;t always the things people travel here to
            see.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            Sometimes it&rsquo;s a familiar road, a little piece of land, a weekend on the water,
            or the people you&rsquo;ve been getting together with for years.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            Those are the things that inspire Full ’Tucky. And those are the stories worth
            keeping alive.
          </p>
        </div>
      </section>

      {/* THE GEAR — SPLIT REVERSED */}
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 order-2 md:order-1">
          <h2 className="text-[42px] md:text-[50px] leading-tight">WE MAKE WHAT WE&rsquo;D WEAR.</h2>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-5 max-w-md">
            Good-looking gear that feels just as right around a fire as it does downtown.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            Nothing overcomplicated. Nothing we&rsquo;d have to talk ourselves into wearing.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[var(--espresso-2)] mt-4 max-w-md">
            Just Full ’Tucky.
          </p>
        </div>
        <div className="relative min-h-[360px] md:min-h-[560px] order-1 md:order-2">
          <Image
            src="/images/lifestyle/hat-back.jpg"
            alt="Beyond Southern embroidery on a Full ’Tucky cap"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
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
            EVERYBODY&rsquo;S GOT A TUCKY.
          </h2>
          <p className="text-[var(--cream-2)] max-w-lg mx-auto mt-6 leading-relaxed">
            We all have our own version of Kentucky. We&rsquo;re here to share ours, hear yours, and
            see where it takes us.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-9">
            <Link href="/your-tucky" className="btn btn-cream">
              What&rsquo;s Your Tucky?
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
