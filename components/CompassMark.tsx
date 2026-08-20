export default function CompassMark({
  className = "",
  spin = false,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="32"
          y1="4"
          x2="32"
          y2={deg % 90 === 0 ? "10" : "8"}
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.6"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <g className={spin ? "needle-spin" : ""} style={{ transformOrigin: "32px 32px" }}>
        <path d="M32 12 L38 32 L32 30 L26 32 Z" fill="currentColor" opacity="0.9" />
        <path d="M32 52 L26 32 L32 34 L38 32 Z" fill="currentColor" opacity="0.4" />
      </g>
      <circle cx="32" cy="32" r="2.4" fill="currentColor" />
    </svg>
  );
}
