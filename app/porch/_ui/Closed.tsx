import Link from "next/link";
import Shell from "./Shell";

export default function Closed() {
  return (
    <Shell me={null} hero>
      <div className="max-w-xl">
        <h2 className="text-[34px]">Opening Soon</h2>
        <p className="text-[16px] text-[var(--espresso-2)] mt-3 leading-relaxed">
          We&apos;re getting the chairs set out. Until then, answer this week&apos;s question on the{" "}
          <Link href="/bluegrass-dispatch#front-porch" className="underline">Front Porch</Link>.
        </p>
      </div>
    </Shell>
  );
}
