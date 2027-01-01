import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentMember, isMod, profileDone } from "@/lib/porch-forum/auth";
import { porchOpen } from "@/lib/porch-forum/db";
import { CATEGORIES, isCategory } from "@/lib/porch-forum/rules";
import Shell from "../_ui/Shell";
import Closed from "../_ui/Closed";
import Composer from "../_ui/Composer";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Start a Topic | The Bluegrass Dispatch", robots: { index: false } };

export default async function NewTopic({ searchParams }: { searchParams: { c?: string } }) {
  if (!porchOpen()) return <Closed />;
  const me = await currentMember();
  if (!me) redirect("/bluegrass-dispatch/join?next=/bluegrass-dispatch/new");
  if (!profileDone(me)) redirect("/bluegrass-dispatch/me?welcome=1&next=/bluegrass-dispatch/new");
  return (
    <Shell me={me}>
      <div className="max-w-2xl">
        <h1 className="text-[44px] leading-none">Start a Topic</h1>
        <p className="text-[15px] text-[var(--espresso-2)] mt-2 mb-7">A story, a spot, a photo, a question for the rest of us.</p>
        {me.status === "banned" ? (
          <p>Your account can&apos;t post right now.</p>
        ) : (
          <Composer
            categories={CATEGORIES}
            category={searchParams.c && isCategory(searchParams.c) ? searchParams.c : undefined}
            trusted={isMod(me) || me.status === "trusted"}
          />
        )}
      </div>
    </Shell>
  );
}
