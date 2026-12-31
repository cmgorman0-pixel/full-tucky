import Link from "next/link";
import EmailSignup from "@/components/EmailSignup";

/** The two ways into the community, at the foot of the Dispatch and every story. */
export default function DispatchInvite() {
  return (
    <section className="bg-[var(--espresso)] text-[var(--cream)] px-8 md:px-14 py-20 border-b border-[oklch(35%_.03_50)]">
      <div className="grid md:grid-cols-2 gap-14 md:gap-10">
        <div>
          <h2 className="text-[34px] leading-none">GOT A GOOD STORY?</h2>
          <p className="text-[var(--cream-2)] max-w-md mt-4 leading-relaxed">
            A hunting trip, a place you&rsquo;ve been going since you were a kid, somebody worth
            knowing, or a weekend that didn&rsquo;t go quite as planned. We&rsquo;d love to hear about
            it.
          </p>
          <Link href="/your-tucky" className="btn btn-cream mt-7 inline-flex">
            Send It Our Way
          </Link>
        </div>
        <div>
          <h2 className="text-[34px] leading-none">PULL UP A CHAIR.</h2>
          <p className="text-[var(--cream-2)] max-w-md mt-4 leading-relaxed mb-7">
            Good stories, new gear, places worth checking out, and whatever else we&rsquo;ve been up
            to. Straight to your inbox.
          </p>
          <EmailSignup />
        </div>
      </div>
    </section>
  );
}
