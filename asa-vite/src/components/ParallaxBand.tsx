import { useParallax } from "@/hooks/useParallax";

interface Props {
  image: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  height?: string;
  speed?: number;
}

export function ParallaxBand({ image, kicker, title, subtitle, height = "70vh", speed = 0.3 }: Props) {
  const ref = useParallax(speed);
  return (
    <section className="parallax-section scanlines" style={{ height }}>
      <div ref={ref} className="parallax-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="parallax-overlay" />
      <div className="relative z-10 h-full mx-auto max-w-7xl px-5 md:px-8 flex flex-col justify-center">
        {kicker && (
          <p className="text-xs md:text-sm font-mono uppercase tracking-[0.4em] text-primary mb-4">
            {kicker}
          </p>
        )}
        <h2 className="font-black text-foreground leading-[0.95]" style={{ fontSize: "clamp(2rem, 5.5vw, 5rem)" }}>
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-xl text-base md:text-lg text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
