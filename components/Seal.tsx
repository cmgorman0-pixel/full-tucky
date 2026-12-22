/**
 * Barrel-head stamp. Ring text plus "LIVE FULL" in the middle. Decorative:
 * hidden from screen readers, and it only repeats words used elsewhere.
 */
import { useId } from "react";

export default function Seal({
  size = 120,
  color = "var(--cream)",
  spin = false,
  className = "",
}: {
  size?: number;
  color?: string;
  /** Slowly turn the ring text. Stops for people who ask for less motion. */
  spin?: boolean;
  className?: string;
}) {
  // Two seals on one page each need their own ring path.
  const ring = `seal-ring-${useId().replace(/:/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      style={{ color }}
    >
      <defs>
        <path id={ring} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="91" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="61" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <g className={spin ? "seal-spin" : undefined} style={{ transformOrigin: "100px 100px" }}>
        <text
          fill="currentColor"
          fontSize="12"
          fontWeight="700"
          style={{ fontFamily: "var(--font-body), sans-serif" }}
        >
          <textPath href={`#${ring}`} textLength="470" lengthAdjust="spacing">
            FULL &apos;TUCKY • BORN IN KENTUCKY • BEYOND SOUTHERN •
          </textPath>
        </text>
      </g>
      <g fill="currentColor" textAnchor="middle" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        <text x="100" y="97" fontSize="34" letterSpacing="2">LIVE</text>
        <rect x="72" y="103" width="56" height="1.5" />
        <text x="100" y="134" fontSize="34" letterSpacing="2">FULL</text>
      </g>
    </svg>
  );
}
