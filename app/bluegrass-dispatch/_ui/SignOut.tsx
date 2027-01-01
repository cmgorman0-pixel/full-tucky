"use client";

import { useRouter } from "next/navigation";
import { act } from "./photo";

export default function SignOut() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await act("signout", {}).catch(() => {});
        router.replace("/bluegrass-dispatch");
        router.refresh();
      }}
      className="text-[13px] underline text-[var(--espresso-2)]"
    >
      Sign out
    </button>
  );
}
