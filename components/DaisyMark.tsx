// Maya's daisy mark: six rough petals around an open center, matching her existing identity.
export default function DaisyMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      <g>
        <ellipse cx="50" cy="17" rx="11" ry="17" transform="rotate(8 50 17)" />
        <ellipse cx="78" cy="34" rx="11" ry="17" transform="rotate(64 78 34)" />
        <ellipse cx="76" cy="68" rx="11" ry="17" transform="rotate(118 76 68)" />
        <ellipse cx="48" cy="84" rx="11" ry="17" transform="rotate(186 48 84)" />
        <ellipse cx="22" cy="66" rx="11" ry="17" transform="rotate(242 22 66)" />
        <ellipse cx="24" cy="32" rx="11" ry="17" transform="rotate(304 24 32)" />
      </g>
      <circle cx="50" cy="50" r="13" fill="var(--color-bg)" />
      <circle
        cx="50"
        cy="50"
        r="13"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
