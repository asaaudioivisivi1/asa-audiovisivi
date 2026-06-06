import regia from "@/assets/product-regia.jpg";
import mixer from "@/assets/product-mixer.jpg";
import camera from "@/assets/product-camera.jpg";
import lenses from "@/assets/product-lenses.jpg";
import { useReveal } from "@/hooks/useParallax";

const items = [
  {
    code: "OB-01",
    targetId: "ob4k",
    image: regia,
    title: "Regia Mobile Broadcast 4K",
    spec: "Fino a 12 camere · Cablaggio interamente in fibra ottica.",
    tags: ["12-CAM", "FIBER", "4K UHD"],
  },
  {
    code: "SW-02",
    targetId: "atem",
    image: mixer,
    title: "Mixer Video Live · Blackmagic ATEM 4K",
    spec: "Regia di commutazione broadcast a bassissima latenza per grandi schermi e live streaming.",
    tags: ["LOW LATENCY", "ATEM", "STREAM"],
  },
  {
    code: "CAM-03",
    targetId: "ursa",
    image: camera,
    title: "Flotta URSA Broadcast G2",
    spec: "12 corpi macchina professionali per cinematografia live e grandi palchi.",
    tags: ["12 BODIES", "B4 / EF", "PRO"],
  },
  {
    code: "OPT-04",
    targetId: "pl",
    image: lenses,
    title: "Parco Ottiche Professionali",
    spec: "Ottiche cinematografiche broadcast con attacco B4",
    tags: ["PL MOUNT", "B4 ZOOM", "CINE"],
  },
];

export function Showcase() {
  return (
    <section id="vetrina" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">
              · 04 / Top Gear
            </p>
            <h2 className="font-black text-foreground leading-[0.95]" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}>
              Tecnologie di punta
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-sm md:text-base">
            Quattro pilastri della nostra infrastruttura broadcast.
            Equipaggiamento di livello mondiale, configurato dai nostri tecnici per
            essere ON-AIR in qualsiasi condizione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {items.map((it, i) => (
            <Card key={it.code} item={it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ item, index }: { item: typeof items[number]; index: number }) {
  const ref = useReveal<HTMLButtonElement>();
  const focus = () => {
    const ev = new CustomEvent("rental:focus-item", { detail: item.targetId });
    // Ensure section exists before dispatching
    document.querySelector("#noleggio")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => window.dispatchEvent(ev), 400);
  };
  return (
    <button
      ref={ref}
      onClick={focus}
      type="button"
      aria-label={`Vai a ${item.title} nel catalogo noleggio`}
      className="reveal product-card rounded-xl group text-left cursor-pointer w-full focus:outline-none focus:ring-2 focus:ring-primary/60"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-foreground/80">
          <span className="on-air-dot" />
          {item.code}
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {item.tags.map((t) => (
            <span key={t} className="text-[10px] font-mono uppercase tracking-wider bg-background/70 backdrop-blur px-2 py-1 rounded border border-border text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="relative p-7 md:p-8">
        <div className="glow" />
        <h3 className="text-xl md:text-2xl font-bold text-foreground">{item.title}</h3>
        <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">{item.spec}</p>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
            Disponibile a noleggio →
          </span>
          <span className="text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </button>
  );
}
