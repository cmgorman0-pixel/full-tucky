"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const shown = images[current] ?? images[0];

  return (
    <div>
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-[var(--cream-2)]">
        <Image
          key={shown}
          src={shown}
          alt={images.length > 1 ? `${name}, photo ${current + 1} of ${images.length}` : name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-2.5 mt-2.5">
          {images.map((src, i) => (
            <li key={src}>
              <button
                onClick={() => setCurrent(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === current}
                className="relative block w-full aspect-square overflow-hidden bg-[var(--cream-2)] border-2"
                style={{ borderColor: i === current ? "var(--espresso)" : "transparent" }}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
