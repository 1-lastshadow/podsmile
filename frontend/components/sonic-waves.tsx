/** Animated ultrasonic ripple rings — product stage accent (no underline-style wave paths) */
export function SonicWaves({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <span className="sonic-ring sonic-ring-1" />
      <span className="sonic-ring sonic-ring-2" />
      <span className="sonic-ring sonic-ring-3" />
    </div>
  );
}
