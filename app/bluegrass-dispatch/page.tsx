import { pageMeta } from "@/lib/share";
import { toCategory } from "@/lib/dispatch";
import { porchOpen } from "@/lib/porch-forum/db";
import Forum, { loadForum } from "./_ui/Forum";
import Stories from "./_ui/Stories";

export const dynamic = "force-dynamic";

export const metadata = pageMeta({
  title: "The Bluegrass Dispatch",
  description:
    "Places worth visiting. People worth knowing. Stories worth telling. Kentucky fishing holes, small towns, hunting traditions, good food, and back roads.",
  path: "/bluegrass-dispatch",
  image: "/images/dispatch/horses.jpg",
});

/**
 * The Dispatch is the forum, with our own stories beside it. Until the forum
 * has a database, or if the database can't be reached, it's the stories alone.
 */
export default async function BluegrassDispatch({
  searchParams,
}: {
  searchParams: { c?: string; category?: string; stories?: string };
}) {
  const open = porchOpen();
  if (!open || searchParams.stories || toCategory(searchParams.category)) {
    return <Stories category={searchParams.category} forum={open} />;
  }
  const data = await loadForum(searchParams.c).catch((e) => {
    console.error("Dispatch forum failed to load:", e);
    return null;
  });
  return data ? <Forum {...data} /> : <Stories forum={false} />;
}
