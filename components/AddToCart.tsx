"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { CatalogItem } from "@/lib/catalog";

export default function AddToCart({ product }: { product: CatalogItem }) {
  const { add } = useCart();
  // No size is picked for the customer: a silent default ships the wrong shirt.
  const [size, setSize] = useState("");
  const [needSize, setNeedSize] = useState(false);

  // No price set yet — say so plainly rather than showing a dead button.
  if (typeof product.priceCents !== "number") {
    return <p className="mt-8 text-[var(--espresso-2)]">Pricing coming soon.</p>;
  }
  const priceCents = product.priceCents;

  function addToCart() {
    if (product.sizes && !size) {
      setNeedSize(true);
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
    <div className="mt-8">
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
    </div>
  );
}
