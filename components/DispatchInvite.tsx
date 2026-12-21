import Link from "next/link";
import EmailSignup from "@/components/EmailSignup";

/** The two ways into the community, at the foot of the Dispatch and every story. */
export default function DispatchInvite() {
  return (
    <section className="bg-[var(--espresso)] text-[var(--cream)] px-8 md:px-14 py-20 border-b border-[oklch(35%_.03_50)]">
      <div className="grid md:grid-cols-2 gap-14 md:gap-10">
        <div>
          <h2 className="text-[34px] leading-none">Got a Story?</h2>
          <p className="text-[var(--cream-2)] max-w-md mt-4 leading-relaxed">
            Best backroad you&apos;ve driven, best pour you&apos;ve had, best tailgate you&apos;ve
            thrown &mdash; send it our way with a photo. We run the good ones.
          </p>
          <Link href="/your-tucky" className="btn btn-cream mt-7 inline-flex">
            Send It In
          </Link>
        </div>
        <div>
          <h2 className="text-[34px] leading-none">Get The Dispatch.</h2>
          <p className="text-[var(--cream-2)] max-w-md mt-4 leading-relaxed mb-7">
            Kentucky stories first, new gear second. No spam, just Kentucky.
          </p>
          <EmailSignup />
        </div>
      </div>
    </section>
  );
}
