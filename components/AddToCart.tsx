"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice, splitName } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import type { CatalogItem } from "@/lib/catalog";

export default function AddToCart({ product }: { product: CatalogItem }) {
  const { add } = useCart();
  // No size is picked for the customer: a silent default ships the wrong shirt.
  const [size, setSize] = useState("");
  const [needSize, setNeedSize] = useState(false);
  // Phones: once the main button is off screen, a slim bar keeps it in reach.
  const mainRef = useRef<HTMLDivElement>(null);
  const [offScreen, setOffScreen] = useState(false);
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffScreen(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Leave room at the foot of the page so the bar never covers the last line.
  useEffect(() => {
    document.body.classList.add("has-buybar");
    return () => document.body.classList.remove("has-buybar");
  }, []);

  // No price set yet — say so plainly rather than showing a dead button.
  if (typeof product.priceCents !== "number") {
    return <p className="mt-8 text-[var(--espresso-2)]">Pricing coming soon.</p>;
  }
  const priceCents = product.priceCents;

  function addToCart() {
    if (product.sizes && !size) {
      setNeedSize(true);
      // From the bar, bring the size buttons back into view.
      mainRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      priceCents,
      image: product.image,
      size: product.sizes ? size : undefined,
    });
  }

  return (
    <div className="mt-8" ref={mainRef}>
      {product.sizes && (
        <fieldset className="mb-6">
          <legend className="text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--espresso)]">
            Size{size ? `: ${size}` : ""}
          </legend>
          <div className="flex flex-wrap gap-2 mt-3">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setNeedSize(false);
                }}
                className="min-w-[52px] h-12 px-3 text-sm font-semibold border-[1.5px] transition-colors"
                style={{
                  borderColor: size === s ? "var(--espresso)" : "var(--line)",
                  background: size === s ? "var(--espresso)" : "transparent",
                  color: size === s ? "var(--cream)" : "var(--espresso)",
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {needSize && (
            <p role="alert" className="mt-2.5 text-[13px] text-[var(--barnred)]">
              Pick a size first.
            </p>
          )}
        </fieldset>
      )}

      <button onClick={addToCart} className="btn w-full justify-center h-[54px]">
        Add to cart
      </button>

      {offScreen && (
        <div
          className="md:hidden fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 px-5 pt-3 bg-[var(--cream)] border-t border-[var(--line)] shadow-[0_-6px_20px_rgba(20,14,10,.10)]"
          style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
        >
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold leading-tight truncate text-[var(--espresso)]">
              {splitName(product.name).style}
            </div>
            <div className="text-[13px] text-[var(--espresso-2)] mt-0.5">
              {formatPrice(priceCents)}
              {size ? ` · Size ${size}` : ""}
            </div>
          </div>
          <button onClick={addToCart} className="btn justify-center h-12 px-5 shrink-0">
            {product.sizes && !size ? "Pick a size" : "Add to cart"}
          </button>
        </div>
      )}
    </div>
  );
}
