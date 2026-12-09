import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClearCartOnSuccess from "@/components/ClearCartOnSuccess";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

export default function CheckoutSuccess() {
  return (
    <div className="bg-[var(--cream)]">
      <ClearCartOnSuccess />
      <Header active="/shop" />

      <div className="max-w-xl mx-auto px-8 py-28 text-center">
        <div className="eyebrow">Thank You</div>
        <h1 className="text-5xl mt-2">You&apos;re All Set</h1>
        <p className="text-[var(--espresso-2)] mt-5 leading-relaxed">
          Your order came through and a receipt is on its way to your email. We&apos;ll be in
          touch when it ships.
        </p>
        <Link href="/shop" className="btn mt-8 inline-flex">
          Back to the Shop
        </Link>

        <div className="mt-16 pt-10 border-t border-[var(--line)]">
          <div className="eyebrow">While You Wait</div>
          <h2 className="text-[30px] mt-2">What&apos;s Your Tucky?</h2>
          <p className="text-[var(--espresso-2)] mt-4 leading-relaxed">
            The gear is just how we show it. Tell us about your corner of Kentucky and send a
            photo &mdash; we run the good ones in the Bluegrass Dispatch.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/your-tucky" className="btn btn-outline">
              Tell Us Yours
            </Link>
            <Link href="/bluegrass-dispatch" className="btn btn-outline">
              Read the Dispatch
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
