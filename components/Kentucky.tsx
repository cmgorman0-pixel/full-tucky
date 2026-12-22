/**
 * The Kentucky shape, traced from the Full 'Tucky logo. Decorative only, so it
 * is hidden from screen readers. Use sparingly: a divider or one faint stamp.
 */
const PATH =
  "M159.2 0.0L160.5 0.0L161.8 2.1L164.7 4.2L167.3 11.0L169.7 13.6L171.3 14.4L178.9 15.0L183.6 19.9L185.2 20.7L190.2 18.1L195.1 19.7L198.3 21.8L202.0 21.5L206.2 17.6L210.4 16.0L212.2 17.6L212.7 22.6L214.3 23.9L217.7 24.9L220.3 28.1L221.6 35.7L219.8 40.1L219.8 42.0L224.3 48.5L224.8 51.4L229.2 58.0L230.0 61.1L231.6 62.7L234.5 64.0L236.3 67.4L239.2 67.9L240.0 69.2L230.8 78.2L217.7 86.0L216.4 87.6L216.1 90.2L212.7 92.3L212.2 95.5L211.1 96.5L204.9 98.6L201.7 103.1L195.9 105.4L190.2 106.8L184.9 109.6L99.1 106.8L52.5 107.3L48.8 105.7L45.1 105.7L44.3 106.5L44.9 112.3L43.3 113.3L0.5 113.0L0.0 112.5L0.8 108.6L1.6 107.5L3.1 107.5L5.5 109.6L7.9 106.5L6.6 103.1L8.1 101.2L7.9 98.6L10.0 94.7L7.9 91.3L7.6 88.9L11.3 83.1L12.6 81.8L16.5 82.1L24.4 85.8L28.6 88.9L30.2 88.7L32.0 85.8L32.0 84.5L29.6 80.5L29.4 78.2L30.2 75.8L32.3 73.4L33.6 73.4L36.7 71.9L41.7 71.6L43.3 70.6L43.5 69.2L41.2 64.8L41.2 62.4L45.1 57.4L47.5 56.9L48.3 56.1L48.0 52.5L48.5 51.9L49.3 51.7L51.9 53.2L55.3 52.5L56.4 54.6L58.0 55.6L58.5 55.1L58.8 50.4L60.1 50.6L60.9 51.7L65.6 50.6L71.9 54.6L74.5 57.4L75.3 57.4L77.1 52.5L81.6 50.1L82.9 48.5L84.5 48.5L86.3 52.2L89.2 52.5L89.4 53.8L90.5 54.0L91.3 52.2L93.6 50.9L93.4 47.7L94.2 46.4L95.7 45.6L96.0 43.3L98.1 42.8L99.7 40.1L101.2 41.2L101.8 44.9L103.6 47.0L108.1 49.0L110.2 49.0L113.0 46.7L113.8 41.2L115.7 37.0L116.7 36.2L119.6 36.2L123.3 29.4L126.4 28.3L128.5 26.0L129.0 24.7L128.3 20.5L128.5 17.6L132.2 16.0L134.3 16.0L136.4 18.1L138.0 18.4L143.5 14.7L147.7 14.4L149.2 10.2L146.9 8.7L147.9 6.8L147.9 5.2L146.6 3.9L146.4 2.4L150.0 0.3L152.1 0.3L154.8 1.6L156.3 1.6Z";

export default function Kentucky({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 114" className={className}>
      <path d={PATH} fill="currentColor" />
    </svg>
  );
}

/** A hairline rule with the state in the middle, between two light sections. */
export function KentuckyRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`px-8 md:px-14 ${className}`}>
      <div className="flex items-center gap-6 text-[var(--copper)]">
        <span className="h-px flex-1 bg-[var(--line)]" />
        <Kentucky className="w-[64px] md:w-[76px] h-auto" />
        <span className="h-px flex-1 bg-[var(--line)]" />
      </div>
    </div>
  );
}
