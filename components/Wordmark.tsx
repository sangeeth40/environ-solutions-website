export default function Wordmark({
  className = "",
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "bone";
}) {
  const color = tone === "ink" ? "#0B1F33" : "#F5F1E8";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="22"
        height="26"
        viewBox="0 0 22 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M11 1.5C11 1.5 2 11.5 2 17.5C2 22.4706 6.02944 26 11 26C15.9706 26 20 22.4706 20 17.5C20 11.5 11 1.5 11 1.5Z"
          stroke={color}
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M7.5 17.5C7.5 19.7091 9.29086 21.5 11.5 21.5"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <span
        className="font-serif text-[1.35rem] leading-none tracking-snug"
        style={{ color }}
      >
        <span className="italic">Environ</span>
        <span className="opacity-70"> Solutions</span>
      </span>
    </span>
  );
}
