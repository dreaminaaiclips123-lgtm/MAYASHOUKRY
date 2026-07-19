import DaisyMark from "./DaisyMark";

const WORDS = ["branding", "posters", "social media", "merch", "illustration"];

// Separator glyphs in her poster palette; only one daisy in the rotation.
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z" />
    </svg>
  );
}

function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
      <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
    </svg>
  );
}

function Dot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <circle cx="12" cy="12" r="7" />
    </svg>
  );
}

const SEPARATORS = [
  <Star key="s" className="h-6 w-6 text-pink" />,
  <Asterisk key="a" className="h-6 w-6 text-orange" />,
  <DaisyMark key="d" className="h-7 w-7 text-accent" />,
  <Dot key="o" className="h-5 w-5 text-grape" />,
  <Star key="s2" className="h-6 w-6 text-leaf" />,
];

// One marquee on the whole site: a rolling strip of what Maya does.
export default function Marquee() {
  const strip = (
    <div aria-hidden className="flex shrink-0 items-center gap-8 pr-8">
      {WORDS.map((word, i) => (
        <span key={word} className="flex items-center gap-8">
          <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {word}
          </span>
          {SEPARATORS[i % SEPARATORS.length]}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="flex overflow-hidden border-y border-ink/10 py-6"
      role="marquee"
      aria-label={`Maya works across ${WORDS.join(", ")}`}
    >
      <div className="marquee-track flex">
        {strip}
        {strip}
      </div>
    </div>
  );
}
