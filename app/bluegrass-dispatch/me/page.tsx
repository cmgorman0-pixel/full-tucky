import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentMember, profileDone } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import Shell from "../_ui/Shell";
import Closed from "../_ui/Closed";
import ProfileForm from "../_ui/ProfileForm";
import SignOut from "../_ui/SignOut";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your Profile | The Bluegrass Dispatch", robots: { index: false } };

const safeNext = (n?: string) => (n && /^\/bluegrass-dispatch(\/[\w\-/?=&]*)?$/.test(n) ? n : "/bluegrass-dispatch");

export default async function Me({ searchParams }: { searchParams: { welcome?: string; next?: string } }) {
  if (!porchOpen()) return <Closed />;
  const me = await currentMember();
  if (!me) redirect("/bluegrass-dispatch/join");
  const first = !profileDone(me);
  return (
    <Shell me={first ? null : me}>
      <div className="max-w-xl mx-auto">
        {first ? (
          <>
            <div className="accent text-[var(--amber-dark)] text-[19px]">Welcome</div>
            <h1 className="text-[44px] leading-none mt-1">Set Up Your Profile</h1>
            <p className="text-[15px] text-[var(--espresso-2)] mt-3 mb-7">This is what people see next to your posts. Your email stays private.</p>
          </>
        ) : (
          <div className="flex items-end justify-between mb-7">
            <h1 className="text-[44px] leading-none">Your Profile</h1>
            <Link href={`/bluegrass-dispatch/u/${me.handle}`} className="text-[13px] underline text-[var(--espresso-2)]">See it as others do</Link>
          </div>
        )}
        <ProfileForm
          name={me.name}
          town={me.town}
          bio={me.bio}
          avatar={me.avatar_url}
          agreed={!first}
          next={safeNext(searchParams.next)}
        />
        {!first && (
          <div className="mt-10 pt-5 border-t border-[var(--line)] flex justify-between items-center text-[13px] text-[var(--espresso-2)]">
            <span>Signed in as {me.email}</span>
            <SignOut />
          </div>
        )}
      </div>
    </Shell>
  );
}
