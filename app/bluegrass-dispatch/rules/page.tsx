import type { Metadata } from "next";
import Link from "next/link";
import { currentMember } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import Shell from "../_ui/Shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "House Rules | The Bluegrass Dispatch", alternates: { canonical: "/bluegrass-dispatch/rules" } };

export default async function Rules() {
  const me = porchOpen() ? await currentMember().catch(() => null) : null;
  return (
    <Shell me={me}>
      <div className="max-w-2xl legal-body">
        <div className="accent text-[var(--amber-dark)] text-[19px]">The Bluegrass Dispatch</div>
        <h1 className="text-[46px] leading-none mt-1 mb-6">House Rules</h1>
        <p>The Dispatch is for fun and good company. Treat it like a real front porch: you&apos;re a guest, and so is everybody else.</p>
        <h2>Keep it friendly</h2>
        <p>No bullying, name-calling, threats, or picking on anybody for who they are. Disagree all you like about lures and ball teams, just do it like neighbors.</p>
        <h2>Keep it true</h2>
        <p>Share your own stories and your own photos. Don&apos;t post pictures of other people without their OK, and never post a kid&apos;s photo unless you&apos;re their parent or guardian.</p>
        <h2>Share spots you&apos;re happy to share</h2>
        <p>Post fishing holes and campsites you don&apos;t mind the rest of us finding. Respect private land, posted signs, and the rules where you fish and camp. Don&apos;t post anyone&apos;s home address.</p>
        <h2>No selling</h2>
        <p>No ads, links to sell things, or chain posts. Talking gear you love is fine.</p>
        <h2>How we keep it this way</h2>
        <ul>
          <li>A new member&apos;s first couple of posts get a quick look from Ben or Joe before they show up.</li>
          <li>If something&apos;s wrong, tap Report under it. Enough reports hide a post until we look.</li>
          <li>We remove posts that break these rules, and we ban accounts that keep at it.</li>
        </ul>
        <p>
          Questions? <Link href="/contact">Get in touch</Link>. By joining, you also agree to our <Link href="/terms">terms</Link> and{" "}
          <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </Shell>
  );
}
