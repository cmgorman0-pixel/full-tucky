"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart, MAX_QTY_PER_LINE } from "@/components/CartProvider";
import { formatPrice } from "@/lib/products";
import { shippingCentsFor, FREE_SHIPPING_MIN_CENTS } from "@/lib/commerce";

// The cart's shipping line, from the same rule checkout charges by.
function shippingNote(subtotalCents: number): string {
  const shipping = shippingCentsFor(subtotalCents);
  if (typeof shipping !== "number") return "Shipping is added at checkout.";
  if (shipping === 0) return "Free shipping.";
  if (typeof FREE_SHIPPING_MIN_CENTS === "number") {
    const short = FREE_SHIPPING_MIN_CENTS - subtotalCents;
    return `Shipping ${formatPrice(shipping)}. Add ${formatPrice(short)} more and it ships free.`;
  }
  return `Shipping ${formatPrice(shipping)}.`;
}

export default function CartDrawer() {
  const { lines, subtotalCents, isOpen, close, setQty, remove } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStatus("idle");
    setMessage("");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close]);

  async function checkout() {
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ slug: l.slug, size: l.size, quantity: l.qty })),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      setStatus("error");
      setMessage(
        data.error === "not_configured"
          ? "Checkout isn't connected yet."
          : data.error === "unknown_product" || data.error === "no_price"
            ? "Something in your cart is no longer available. Remove it and try again."
            : data.error === "size_required"
              ? "One of your items needs a size. Remove it and add it again."
              : "Something went wrong starting checkout. Please try again."
      );
    } catch {
      setStatus("error");
      setMessage("Couldn't reach checkout. Please try again.");
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your cart">
      <button
        aria-label="Close cart"
        className="absolute inset-0 w-full h-full bg-[rgba(20,14,10,.55)] cursor-default"
        onClick={close}
      />

      <aside className="absolute right-0 top-0 h-full w-full max-w-[440px] bg-[var(--cream)] text-[var(--espresso)] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--line)]">
          <h2 className="text-[28px] leading-none">Your Cart</h2>
          <button
            ref={closeRef}
            onClick={close}
            aria-label="Close cart"
            className="w-11 h-11 -mr-2 flex items-center justify-center"
          >
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p className="text-[var(--espresso-2)]">Nothing in here yet.</p>
            <Link href="/shop" onClick={close} className="btn mt-6">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 divide-y divide-[var(--line)]">
              {lines.map((l) => (
                <li key={`${l.slug}|${l.size ?? ""}`} className="flex gap-4 py-5">
                  <div className="relative w-20 h-24 shrink-0 bg-[var(--cream-2)] overflow-hidden">
                    {l.image && (
                      <Image src={l.image} alt="" fill sizes="80px" className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <Link
                        href={`/shop/${l.slug}`}
                        onClick={close}
                        className="text-[14.5px] font-semibold leading-snug text-[var(--espresso)]"
                      >
                        {l.name}
                      </Link>
                      <span className="text-[14.5px] whitespace-nowrap">
                        {formatPrice(l.priceCents * l.qty)}
                      </span>
                    </div>
                    {l.size && (
                      <div className="text-[12.5px] text-[var(--espresso-2)] mt-1">Size {l.size}</div>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[var(--line)]">
                        <button
                          aria-label={`One fewer ${l.name}`}
                          onClick={() => setQty(l.slug, l.size, l.qty - 1)}
                          className="w-11 h-11 flex items-center justify-center"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm" aria-live="polite">
                          {l.qty}
                        </span>
                        <button
                          aria-label={`One more ${l.name}`}
                          onClick={() => setQty(l.slug, l.size, l.qty + 1)}
                          disabled={l.qty >= MAX_QTY_PER_LINE}
                          className="w-11 h-11 flex items-center justify-center disabled:opacity-30"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(l.slug, l.size)}
                        className="text-[12.5px] underline underline-offset-2 text-[var(--espresso-2)] py-3"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-[var(--line)] px-6 py-6">
              <div className="flex justify-between text-[15px] font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              <p className="text-[12.5px] text-[var(--espresso-2)] mt-1.5">
                {shippingNote(subtotalCents)} The final total is confirmed at checkout.
              </p>
              <button
                onClick={checkout}
                disabled={status === "loading"}
                className="btn w-full justify-center mt-5 disabled:opacity-60"
              >
                {status === "loading" ? "Starting checkout…" : "Checkout"}
              </button>
              {message && (
                <p role="alert" className="mt-3 text-[13px] text-[var(--barnred)]">
                  {message}
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
