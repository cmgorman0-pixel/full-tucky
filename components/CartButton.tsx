"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function CartButton({ color }: { color: string }) {
  const { count, open } = useCart();

  return (
    <button
      onClick={open}
      aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
      className="relative w-11 h-11 -mr-2 flex items-center justify-center justify-self-end"
      style={{ color }}
    >
      <ShoppingBag size={22} strokeWidth={1.6} />
      {count > 0 && (
        <span className="absolute top-1 right-0 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--amber)] text-[var(--cream)] text-[11px] font-bold leading-[18px] text-center">
          {count}
        </span>
      )}
    </button>
  );
}
