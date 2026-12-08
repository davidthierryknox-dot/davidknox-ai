export default function Hero() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12 animate-fade-in">
        <h1 className="font-serif text-[clamp(2.5rem,8vw,4rem)] font-light text-charcoal tracking-[-0.01em] leading-tight mb-3">
          David <span className="font-normal">Knox</span>
        </h1>
        <p className="font-serif italic text-lg md:text-xl text-wood leading-relaxed max-w-2xl">
          Speed without direction is a greyhound in a hall of mirrors. It runs beautifully and keeps biting its
          own reflection.
        </p>
      </div>
    </section>
  )
}
