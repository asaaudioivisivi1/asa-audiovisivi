import { useReveal } from "@/hooks/useParallax";

const services = [
  { n: "01", t: "Regia Broadcast Live", d: "Direzione tecnica di eventi multi-camera per televisione, streaming e maxi-schermi.", tag: "ON AIR" },
  { n: "02", t: "Produzione Video", d: "Riprese cinematografiche, televisive, post-produzione e color grading.", tag: "4K UHD" },
  { n: "03", t: "Live Streaming", d: "Trasmissioni multi-piattaforma in 4K HDR a bassissima latenza.", tag: "LIVE" },
  { n: "04", t: "Service Video Concerti", d: "Regie video multi-cam live per concerti negli stadi e nelle arene.", tag: "IMAG" },
  { n: "05", t: "Rental Tecnico", d: "Noleggio professionale di camere, ottiche, regie e accessori broadcast.", tag: "RENTAL" },
  { n: "06", t: "Crew Specialistiche", d: "Operatori, registi e tecnici specializzati al tuo fianco.", tag: "TEAM" },
];

export function Services() {
  return (
    <section id="servizi" className="relative py-28 md:py-36 bg-gradient-to-b from-background via-surface to-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">· 02 / Servizi</p>
            <h2 className="font-black text-foreground leading-[0.95]" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}>
              Tutto ciò che serve <br/>per essere <span className="text-primary">ON AIR</span>.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 self-end">
            <p className="text-muted-foreground text-base md:text-lg">
              Dalla regia mobile su 12 camere alla diretta streaming.
              Sei dipartimenti coordinati come una sola sala regia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {services.map((s, i) => (
            <ServiceCell key={s.n} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCell({ s, i }: { s: typeof services[number]; i: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal group relative p-8 md:p-10 border-r border-b border-border transition-colors duration-500 hover:bg-card"
      style={{ transitionDelay: `${i * 60}ms` }}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-mono text-muted-foreground">{s.n}</span>
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary border border-primary/40 px-2 py-1 rounded">
          {s.tag}
        </span>
      </div>
      <h3 className="mt-10 text-2xl md:text-3xl font-bold text-foreground leading-tight">{s.t}</h3>
      <p className="mt-4 text-sm md:text-base text-muted-foreground">{s.d}</p>
      <div className="mt-8 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </div>
  );
}
