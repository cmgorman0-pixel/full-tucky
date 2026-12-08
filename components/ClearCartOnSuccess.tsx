"use client";

import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";

/**
 * Empties the cart once Stripe sends the customer back after paying. Only when
 * the address carries Stripe's session id, so opening this page by hand does
 * not throw a cart away.
 */
export default function ClearCartOnSuccess() {
  const { clear, lines } = useCart();

  useEffect(() => {
    if (lines.length === 0) return;
    const paid = new URLSearchParams(window.location.search).get("session_id");
    if (paid) clear();
  }, [clear, lines.length]);

  return null;
}
