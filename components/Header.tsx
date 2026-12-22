"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STORE_LINKS } from "@/lib/store";
import Image from "next/image";

const navLinks = [
  { href: "/about", label: "About" },
  { href: STORE_LINKS.all, label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/bluegrass-dispatch", label: "Bluegrass Dispatch" },
  { href: "/contact", label: "Contact" },
];

/** How far down the page before the pinned bar takes over from the header. */
const PIN_AFTER_PX = 150;

/**
 * The header as it sits at the top of the page, plus a slim copy pinned to the
 * top of the screen once that one has scrolled away — so the menu and the shop
 * are always one tap off. A copy rather than `position: sticky` because the
 * home page's header lives inside the hero, which clips and ends.
 */
export default function Header({
  active,
  overlay = false,
}: {
  active?: string;
  overlay?: boolean;
}) {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > PIN_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <HeaderBar active={active} overlay={overlay} />
      {pinned && (
        <div className="fixed top-0 inset-x-0 z-40">
          <div className="bg-[var(--cream)] shadow-[0_1px_14px_rgba(20,14,10,.12)]">
            <HeaderBar active={active} pinned />
          </div>
        </div>
      )}
    </>
  );
}

function HeaderBar({
  active,
  overlay = false,
  pinned = false,
}: {
  active?: string;
  overlay?: boolean;
  pinned?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const pad = pinned ? "py-1" : "py-3";
  const barRef = useRef<HTMLElement>(null);

  // Escape, or a tap anywhere off the menu, closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      barRef.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const idleColor = overlay ? "var(--cream)" : "var(--espresso)";
  // Over a photo a coloured word gets lost, so the current page is underlined.
  const activeColor = overlay ? "var(--cream)" : "var(--barnred)";
  // The phone menu sits on solid colour, where the accent reads fine.
  const menuActive = overlay ? "var(--amber)" : "var(--barnred)";
  const linkClass = (href: string) =>
    `text-[13px] font-semibold uppercase tracking-wide${
      overlay && active === href
        ? " underline decoration-2 decoration-[var(--amber)] underline-offset-[7px]"
        : ""
    }`;
  const barColor = overlay ? "var(--cream)" : "var(--espresso)";

  return (
    <header
      ref={barRef}
      className={
        // Grid on desktop so the logo is truly centred regardless of how wide the
        // nav is; flex on mobile where the logo is absolutely positioned instead.
        overlay
          ? `relative z-20 flex xl:grid xl:grid-cols-[1fr_auto_1fr] items-center justify-between px-6 md:px-14 ${pad}`
          : `relative flex xl:grid xl:grid-cols-[1fr_auto_1fr] items-center justify-between px-6 md:px-14 ${pad} border-b border-[var(--line)]`
      }
    >
      <nav className="hidden xl:flex items-center gap-8 whitespace-nowrap">
        {navLinks.filter((link) => link.href !== STORE_LINKS.all).map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active === link.href ? "page" : undefined}
            className={linkClass(link.href)}
            style={{
              color: active === link.href ? activeColor : idleColor,
              textShadow: overlay ? "0 1px 12px rgba(20,14,10,.55)" : undefined,
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        className="xl:hidden flex flex-col justify-center items-start gap-1.5 w-11 h-11 -ml-1"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="block h-[1.8px] w-6 transition-transform"
          style={{
            background: barColor,
            ...(open ? { transform: "translateY(6.5px) rotate(45deg)" } : {}),
          }}
        />
        <span
          className="block h-[1.8px] w-6 transition-opacity"
          style={{ background: barColor, ...(open ? { opacity: 0 } : {}) }}
        />
        <span
          className="block h-[1.8px] w-6 transition-transform"
          style={{
            background: barColor,
            ...(open ? { transform: "translateY(-6.5px) rotate(-45deg)" } : {}),
          }}
        />
      </button>

      <Link
        href="/"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:static xl:translate-x-0 xl:translate-y-0 xl:justify-self-center"
      >
        {/* The logo file has a wide empty margin around the badge. The frame crops
            that away (the image is scaled up inside it) so the badge itself
            fills the space and the wordmark is readable. */}
        <span
          className={
            pinned
              ? "relative block overflow-hidden w-[46px] h-[46px] xl:w-[54px] xl:h-[54px]"
              : "relative block overflow-hidden w-[56px] h-[56px] md:w-[64px] md:h-[64px] xl:w-[96px] xl:h-[96px]"
          }
        >
          <Image
            src={overlay ? "/images/fulltucky-logo-light.png" : "/images/fulltucky-logo-dark.png"}
            alt="Full 'Tucky"
            fill
            sizes="96px"
            priority={!pinned}
            className="object-contain scale-[1.3]"
          />
        </span>
      </Link>

      {/* Right side: the brand's one question, then the store. The question only
          fits on the wide bar; on a phone it is in the menu, and Shop stays here. */}
      <div className="flex items-center gap-8 whitespace-nowrap xl:justify-self-end">
        <Link
          href="/your-tucky"
          aria-current={active === "/your-tucky" ? "page" : undefined}
          className={`hidden xl:inline ${linkClass("/your-tucky")}`}
          style={{
            color: active === "/your-tucky" ? activeColor : idleColor,
            textShadow: overlay ? "0 1px 12px rgba(20,14,10,.55)" : undefined,
          }}
        >
          What&apos;s your Tucky?
        </Link>
        <Link
          href={STORE_LINKS.all}
          className="inline-flex items-center min-h-[40px] px-4 xl:px-6 border text-[13px] font-semibold uppercase tracking-wide"
          style={{
            color: idleColor,
            borderColor: idleColor,
          }}
        >
          Shop
        </Link>
      </div>

      {/* Sign In lived here too. Pulled deliberately: there are no accounts, so
          it was a dead affordance. Bring it back with the Bluegrass Dispatch forum. */}

      {open && (
        <div
          className="xl:hidden absolute top-full left-0 right-0 flex flex-col py-4 px-6 gap-1 z-30"
          style={{
            background: overlay ? "var(--espresso)" : "var(--cream)",
            borderBottom: overlay ? "none" : "1px solid var(--line)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[13px] font-semibold uppercase tracking-wide py-4 border-b"
              style={{
                color: active === link.href ? menuActive : idleColor,
                borderColor: overlay ? "oklch(35% .02 50)" : "var(--line)",
              }}
            >
              {link.label}
            </Link>
          ))}
          {/* The brand's one question. On a wide screen it sits in the bar itself. */}
          <Link
            href="/your-tucky"
            onClick={() => setOpen(false)}
            className="accent text-[19px] py-4"
            style={{ color: menuActive }}
          >
            What&apos;s your Tucky?
          </Link>
        </div>
      )}
    </header>
  );
}
