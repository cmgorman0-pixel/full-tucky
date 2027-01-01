import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentMember, profileDone } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import Shell from "../_ui/Shell";
import Closed from "../_ui/Closed";
import JoinForm from "../_ui/JoinForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Join the Dispatch", robots: { index: false } };

const safeNext = (n?: string) => (n && /^\/bluegrass-dispatch(\/[\w\-/?=&]*)?$/.test(n) ? n : "/bluegrass-dispatch");

export default async function Join({ searchParams }: { searchParams: { next?: string } }) {
  if (!porchOpen()) return <Closed />;
  const next = safeNext(searchParams.next);
  const me = await currentMember();
  if (me) redirect(profileDone(me) ? next : `/bluegrass-dispatch/me?welcome=1&next=${encodeURIComponent(next)}`);
  return (
    <Shell me={null}>
      <div className="max-w-md mx-auto py-4">
        <div className="accent text-[var(--amber-dark)] text-[19px]">Pull up a chair</div>
        <h1 className="text-[46px] leading-none mt-1">Join the Dispatch</h1>
        <p className="text-[15px] text-[var(--espresso-2)] mt-3 mb-7 leading-relaxed">
          Share your stories, fishing holes and photos, and reply to everyone else&apos;s. Already joined? Same steps to sign in.
        </p>
        <JoinForm next={next} />
      </div>
    </Shell>
  );
}
