import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Member } from "@/lib/porch-forum/auth";
import { isMod } from "@/lib/porch-forum/auth";
import Avatar from "./Avatar";

/** The frame every forum page shares: site header, the forum's own bar, footer. */
export default function Shell({
  me,
  children,
  hero = false,
  waiting = 0,
}: {
  me: Member | null;
  children: React.ReactNode;
  hero?: boolean;
  waiting?: number;
}) {
  return (
    <div className="bg-[var(--cream)] min-h-screen">
      <Header active="/bluegrass-dispatch" />
      {hero ? (
        <div className="relative overflow-hidden bg-[var(--espresso)]">
          <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[65%_55%] opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,14,10,.9)] via-[rgba(20,14,10,.45)] to-[rgba(20,14,10,.6)]" />
          <div className="relative max-w-5xl mx-auto px-5 md:px-8 pt-12 pb-9 md:pt-16 md:pb-12">
            <div className="accent text-[var(--amber)] text-[18px] md:text-[20px]">Pull up a chair</div>
            <h1 className="text-[var(--cream)] text-[46px] md:text-[78px] leading-[.95] mt-1">The Bluegrass Dispatch</h1>
            <p className="text-[var(--cream-2)] text-[15px] md:text-[17px] mt-3 max-w-xl leading-relaxed">
              Places worth visiting. People worth knowing. Stories worth telling. Tell yours, and see what everybody else has to say.
            </p>
            <Bar me={me} waiting={waiting} dark />
          </div>
        </div>
      ) : (
        <div className="border-b border-[var(--line)] bg-[var(--cream-2)]/50">
          <div className="max-w-5xl mx-auto px-5 md:px-8 py-3">
            <Bar me={me} waiting={waiting} />
          </div>
        </div>
      )}
      <main className="max-w-5xl mx-auto px-5 md:px-8 py-8 md:py-10">{children}</main>
      <Footer />
    </div>
  );
}

function Bar({ me, waiting, dark = false }: { me: Member | null; waiting: number; dark?: boolean }) {
  const link = dark
    ? "text-[var(--cream)] hover:text-[var(--amber)]"
    : "text-[var(--espresso)] hover:text-[var(--barnred)]";
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${dark ? "mt-7" : ""}`}>
      {!dark && (
        <Link href="/bluegrass-dispatch" className={`font-display text-[24px] leading-none ${link}`}>
          The Bluegrass Dispatch
        </Link>
      )}
      <div className="flex-1" />
      {isMod(me) && (
        <Link href="/bluegrass-dispatch/mod" className={`text-[13px] font-bold uppercase tracking-[0.1em] ${link}`}>
          Moderate{waiting > 0 && <span className="ml-1.5 inline-block min-w-[20px] px-1.5 py-0.5 text-center text-[11px] rounded-full bg-[var(--barnred)] text-[var(--cream)]">{waiting}</span>}
        </Link>
      )}
      {me && me.name ? (
        <>
          <Link href="/bluegrass-dispatch/new" className={dark ? "btn btn-cream !py-3 !px-5" : "btn !py-3 !px-5"}>
            Start a Topic
          </Link>
          <Link href="/bluegrass-dispatch/me" aria-label="Your profile" className="shrink-0">
            <Avatar member={me} size={40} ring={dark} />
          </Link>
        </>
      ) : (
        <Link href="/bluegrass-dispatch/join" className={dark ? "btn btn-cream !py-3 !px-5" : "btn !py-3 !px-5"}>
          {me ? "Finish Your Profile" : "Join the Dispatch"}
        </Link>
      )}
    </div>
  );
}
