import Link from "next/link";
import { pageMeta } from "@/lib/share";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Seal from "@/components/Seal";
import { STORE_LINKS } from "@/lib/store";

export const metadata = pageMeta({
  title: "Lookbook",
  description:
    "The first Full 'Tucky shoot: a downtown main street in the late light, then a backyard fire until dark.",
  path: "/lookbook",
  image: "/images/lifestyle/downtown-group.jpg",
});

// Real stills from the May 2026 shoot, plus one from a workday (WORK). Tags name what is worn in the
// frame and open that item in the store.
const HOODIE = { label: "Sun Hoodie", href: STORE_LINKS.hoodie };
const TRUCKER = { label: "Bluegrass Trucker", href: STORE_LINKS.trucker };
const BOURBON = { label: "Bourbon Hat", href: STORE_LINKS.bourbon };
type Tag = typeof HOODIE;
// focus: where a crop centers, when the subject is off to one side.
type Frame = { src: string; alt: string; caption: string; tags: Tag[]; focus?: string };

const MAIN_STREET: Frame = {
  src: "/images/lifestyle/downtown-group.jpg",
  alt: "Three friends in Full 'Tucky hoodies and hats on a downtown street",
  caption: "Main street, late light.",
  tags: [HOODIE, TRUCKER, BOURBON],
};
const PAIR_ONE: Frame[] = [
  {
    src: "/images/lifestyle/hat-back.jpg",
    alt: "The back of a Full 'Tucky cap, embroidered Beyond Southern",
    caption: "Beyond Southern, stitched on the back.",
    tags: [BOURBON],
  },
  {
    src: "/images/lifestyle/statement-band.jpg",
    alt: "A woman in a Full 'Tucky hoodie and trucker hat downtown at dusk",
    caption: "Nobody doing anything special.",
    tags: [HOODIE, TRUCKER],
  },
];
const FIRE: Frame = {
  src: "/images/dispatch/campfire.jpg",
  alt: "Friends around a backyard fire pit in Full 'Tucky gear",
  caption: "Backyard fire, until the light went.",
  tags: [HOODIE, BOURBON],
};
const PAIR_TWO: Frame[] = [
  {
    src: "/images/lifestyle/street-band.jpg",
    focus: "64% 50%",
    alt: "Full 'Tucky gear worn on a Kentucky main street",
    caption: "People who actually know each other.",
    tags: [BOURBON],
  },
  {
    src: "/images/lifestyle/downtown-walk.jpg",
    alt: "Three friends in Full 'Tucky gear crossing a downtown street",
    caption: "Crossing at the light.",
    tags: [HOODIE, TRUCKER, BOURBON],
  },
];

const DETAILS: Frame[] = [
  {
    src: "/images/lifestyle/slate-detail.jpg",
    alt: "A slate Full 'Tucky hoodie with sunglasses hung on the collar",
    caption: "Shades on the collar, nowhere to be.",
    tags: [HOODIE],
  },
  {
    src: "/images/lifestyle/sage-hat-back.jpg",
    alt: "A sage Full 'Tucky trucker hat worn backwards, leather patch showing",
    caption: "Worn backwards, patch out.",
    tags: [TRUCKER],
  },
];
const STONE: Frame = {
  src: "/images/lifestyle/stone-detail.jpg",
  alt: "The chest patch on a stone Full 'Tucky hoodie",
  caption: "The patch, up close.",
  tags: [HOODIE],
};

// Not from the shoot, and the caption says so. One only: more reads as staged.
const WORK: Frame = {
  src: "/images/lifestyle/work-railing.jpg",
  alt: "A man in a stone Full 'Tucky hoodie and tool belt setting a stair railing",
  caption: "Not from the shoot. Just a workday.",
  tags: [HOODIE],
};

function Caption({ frame }: { frame: Frame }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-4">
      <p className="accent text-[17px] text-[var(--espresso)]">{frame.caption}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {frame.tags.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            aria-label={`Shop the ${t.label}`}
            className="py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[var(--espresso)] underline decoration-[var(--copper)] underline-offset-4 hover:text-[var(--barnred)]"
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Wide({ frame }: { frame: Frame }) {
  return (
    <figure className="px-4 md:px-14">
      <div className="relative aspect-[4/3] md:aspect-[16/8] overflow-hidden bg-[var(--cream-2)]">
        <Image src={frame.src} alt={frame.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <figcaption>
        <Caption frame={frame} />
      </figcaption>
    </figure>
  );
}

function Pair({ frames }: { frames: Frame[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-6 gap-y-12 px-4 md:px-14">
      {frames.map((f) => (
        <figure key={f.src}>
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--cream-2)]">
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              style={{ objectPosition: f.focus }}
            />
          </div>
          <figcaption>
            <Caption frame={f} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Lookbook() {
  return (
    <div className="bg-[var(--cream)]">
      {/* COVER */}
      <section className="relative min-h-[78vh] flex flex-col overflow-hidden bg-[var(--espresso)]">
        <Image
          src="/images/hero-poster.jpg"
          alt="Friends around a backyard fire in Full 'Tucky gear"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(20,14,10,.82), rgba(20,14,10,.1) 55%, rgba(20,14,10,.5))",
          }}
        />
        <Header active="/lookbook" overlay />
        <div className="relative z-10 mt-auto px-8 md:px-14 pb-14 flex items-end justify-between gap-8">
          <div>
            <div className="accent text-[19px] text-[var(--cream)]">Kentucky, May 2026</div>
            <h1 className="text-[64px] md:text-[112px] leading-[0.88] text-[var(--cream)] mt-2">
              THE FIRST
              <br />
              SHOOT
            </h1>
          </div>
          <Seal size={132} spin className="hidden md:block shrink-0 opacity-90" />
        </div>
      </section>

      <section className="px-8 md:px-14 py-16 md:py-20 max-w-3xl">
        <p className="text-[19px] md:text-[22px] leading-relaxed text-[var(--espresso)]">
          Start downtown while the light is still good. End around a fire once it isn&apos;t.
          One evening, a few friends, nobody hired who didn&apos;t already know each other.
        </p>
      </section>

      <div className="space-y-16 md:space-y-24 pb-24">
        <Wide frame={MAIN_STREET} />
        <Pair frames={PAIR_ONE} />
        <Wide frame={FIRE} />
        <Pair frames={DETAILS} />
        <Pair frames={PAIR_TWO} />
        <Wide frame={STONE} />
        <figure className="px-4 md:px-14 max-w-2xl mx-auto">
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--cream-2)]">
            <Image
              src={WORK.src}
              alt={WORK.alt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
          </div>
          <figcaption>
            <Caption frame={WORK} />
          </figcaption>
        </figure>
      </div>

      <section className="px-8 md:px-14 pb-24 text-center">
        <Seal size={96} color="var(--espresso)" className="mx-auto" />
        <h2 className="text-[40px] md:text-[52px] leading-[0.95] mt-6">Wear It Proud.</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href={STORE_LINKS.all} className="btn">
            Shop the Gear
          </Link>
          <Link href="/bluegrass-dispatch/behind-the-shoot-golden-hour" className="btn btn-outline">
            Behind the Shoot
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
