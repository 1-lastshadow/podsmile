/** Animated ultrasonic ripple rings — brand / product stage accent */
export function SonicWaves({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <span className="sonic-ring sonic-ring-1" />
      <span className="sonic-ring sonic-ring-2" />
      <span className="sonic-ring sonic-ring-3" />
      <svg
        className="sonic-wave-svg absolute inset-x-[8%] bottom-[12%] h-[28%] w-[84%] text-aqua/35"
        viewBox="0 0 200 60"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="sonic-wave-path"
          d="M0 30 Q25 10 50 30 T100 30 T150 30 T200 30"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className="sonic-wave-path sonic-wave-path-2"
          d="M0 38 Q25 22 50 38 T100 38 T150 38 T200 38"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          className="sonic-wave-path sonic-wave-path-3"
          d="M0 46 Q25 34 50 46 T100 46 T150 46 T200 46"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    </div>
  );
}
