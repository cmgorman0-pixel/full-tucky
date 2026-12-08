/**
 * Rolling-hills divider. Sits between a light section and a dark one: the
 * front hill is the colour of the section below, so the dark band looks like
 * it rises out of the bluegrass.
 */
export default function Hills({
  from = "var(--cream)",
  into = "var(--espresso)",
}: {
  /** Background of the section above. */
  from?: string;
  /** Background of the section below. */
  into?: string;
}) {
  return (
    <div aria-hidden="true" style={{ background: from }} className="leading-[0]">
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="block w-full h-[64px] md:h-[120px]"
      >
        <path
          d="M0 92 C 200 42, 420 30, 640 70 S 1080 112, 1440 48 V140 H0Z"
          fill="var(--bluegrass-2)"
        />
        <path
          d="M0 112 C 240 62, 480 92, 760 80 S 1200 40, 1440 96 V140 H0Z"
          fill="var(--bluegrass)"
        />
        <path
          d="M0 127 C 300 88, 560 122, 860 106 S 1260 92, 1440 120 V141 H0Z"
          fill={into}
        />
      </svg>
    </div>
  );
}
