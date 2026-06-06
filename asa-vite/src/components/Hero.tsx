import heroImg from "@/assets/hero-stadium.jpg";
import { useParallax } from "@/hooks/useParallax";

export function Hero() {
  const bgRef = useParallax(0.25);
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="top" className="parallax-section scanlines relative h-[100svh] min-h-[640px] flex items-end">
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="parallax-overlay opacity-60" />

      {/* Top-left LIVE indicator */}
      <div className="absolute top-24 left-5 md:left-8 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
        <span className="on-air-dot animate-pulse-tally" />
        <span>REC · ch.01 / multicam</span>
      </div>

      {/* Corner brackets */}
      <CornerBrackets />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 pb-20 md:pb-28 w-full">
        <p className="animate-fade-up text-xs md:text-sm font-mono uppercase tracking-[0.4em] text-muted-foreground mb-6">
          Broadcast · Live Production · Rental
        </p>
        <h1
          className="animate-fade-up font-black text-foreground leading-[0.92] tracking-tight"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)", animationDelay: "0.1s" }}
        >
          Dallo <span className="text-primary">Stadio</span><br />
          al <span className="font-serif italic font-light text-foreground tracking-tight">Teatro.</span>
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-2xl text-base md:text-xl text-muted-foreground"
          style={{ animationDelay: "0.25s" }}
        >
          <span className="text-foreground">ASA Audiovisivi è il punto di riferimento per il service video a Bologna e in Emilia-Romagna</span>,
          specializzata in regie broadcast multi-camera 4K e noleggio attrezzature per concerti, sport
          e produzioni televisive in tutta Italia.
        </p>
        <div
          className="animate-fade-up mt-10 flex flex-wrap gap-4"
          style={{ animationDelay: "0.4s" }}
        >
          <button
            onClick={() => scrollTo("#vetrina")}
            className="btn-tally rounded-md px-7 py-4 text-sm font-semibold uppercase tracking-wider"
          >
            Esplora i Servizi
          </button>
          <button
            onClick={() => scrollTo("#noleggio")}
            className="btn-ghost-line rounded-md px-7 py-4 text-sm font-semibold uppercase tracking-wider"
          >
            Catalogo Noleggio →
          </button>
        </div>

        {/* Stats row */}
        <div className="animate-fade-up mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl border-t border-border pt-8" style={{ animationDelay: "0.55s" }}>
          {[
            ["12+", "Camere 4K"],
            ["20y", "On Air"],
            ["350+", "Live Show"],
            ["4K", "Fiber Ready"],
          ].map(([k, v]) => (
            <div key={v}>
              <div className="text-3xl md:text-4xl font-black text-foreground">{k}</div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-1">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-[10px] font-mono uppercase tracking-[0.3em]">
        <span>Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
}

function CornerBrackets() {
  const base = "absolute w-8 h-8 border-foreground/40";
  return (
    <>
      <span className={`${base} top-20 right-5 md:right-8 border-t border-r`} />
      <span className={`${base} bottom-5 left-5 md:left-8 border-b border-l`} />
    </>
  );
}
