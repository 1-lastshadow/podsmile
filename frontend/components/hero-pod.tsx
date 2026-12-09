export function HeroPod() {
  return (
    <div className="relative mx-auto flex h-[min(72vw,420px)] w-full max-w-md items-center justify-center md:h-[460px]">
      <div className="absolute inset-[12%] rounded-full bg-aqua-bright/20 blur-3xl" />
      <div className="absolute inset-[18%] animate-ripple rounded-full border border-aqua/30" />
      <div
        className="absolute inset-[26%] animate-ripple rounded-full border border-aqua/20"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 animate-floaty">
        <div className="relative h-56 w-56 rounded-[2rem] bg-gradient-to-b from-white to-foam-deep shadow-lift md:h-64 md:w-64">
          <div className="absolute inset-x-8 top-6 h-3 rounded-full bg-ink/10" />
          <div className="absolute inset-x-10 top-14 bottom-16 overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-[#9fd9d6] to-[#1f8a8a]">
            <div className="absolute inset-x-4 top-6 h-10 rounded-full bg-white/25 blur-md" />
            <div className="absolute bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-white/50" />
            <div className="absolute bottom-6 left-[28%] h-1.5 w-1.5 rounded-full bg-white/70" />
            <div className="absolute bottom-8 right-[30%] h-1 w-1 rounded-full bg-white/60" />
            <div className="absolute left-[35%] top-16 h-1.5 w-1.5 rounded-full bg-white/50" />
          </div>
          <div className="absolute inset-x-0 bottom-5 text-center font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-mute">
            ultrasonic
          </div>
        </div>
        <div className="absolute -right-8 bottom-8 rounded-2xl bg-white/90 px-3 py-2 text-xs font-medium text-ink-soft shadow-lift backdrop-blur">
          + tablets refill
        </div>
      </div>
    </div>
  );
}
