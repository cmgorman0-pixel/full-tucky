"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * The brand film, with sound. Nothing downloads until someone presses play
 * (preload="none"): the still is a normal <Image>, so the page stays light.
 */
export default function BrandFilm() {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function start() {
    setStarted(true);
    const el = videoRef.current;
    if (!el) return;
    el.focus();
    el.play().catch(() => {
      /* The browser's own controls are showing by now, so play is one tap away. */
    });
  }

  return (
    <div className="relative aspect-[40/21] overflow-hidden bg-black">
      <video
        ref={videoRef}
        controls={started}
        playsInline
        preload="none"
        tabIndex={started ? 0 : -1}
        aria-label="The Full 'Tucky film"
        className="absolute inset-0 w-full h-full"
      >
        <source src="/video/brand-film.mp4" type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the Full 'Tucky film, 47 seconds, with sound"
          className="group absolute inset-0 w-full h-full"
        >
          <Image
            src="/images/brand-film-poster.jpg"
            alt=""
            fill
            sizes="(max-width: 1240px) 100vw, 1240px"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-[rgba(20,14,10,.28)] transition-colors group-hover:bg-[rgba(20,14,10,.14)]" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 md:w-24 md:h-24 rounded-full bg-[var(--cream)] text-[var(--espresso)] shadow-lg transition-transform group-hover:scale-105">
            <Play className="w-7 h-7 md:w-10 md:h-10 translate-x-[2px]" fill="currentColor" strokeWidth={0} />
          </span>
        </button>
      )}
    </div>
  );
}
