import { useNavigate } from "react-router-dom";
import { ArrowDownUp, Lightbulb, Projector, Layers } from "lucide-react";
import { quoteStore } from "@/lib/quoteStore";

const features = [
  {
    icon: ArrowDownUp,
    title: "Pantografi a soffitto",
    desc: "Sistema di sospensione motorizzato per muoversi liberamente sul set, senza stativi a terra.",
  },
  {
    icon: Lightbulb,
    title: "Parco luci integrato",
    desc: "Luci LED High-CRI e luci a scarica professionali, pronte all'uso e regolabili.",
  },
  {
    icon: Projector,
    title: "Video & Audio",
    desc: "1 proiettore 4k e impianto casse monitor integrato per playback e riferimenti live.",
  },
  {
    icon: Layers,
    title: "Fondali pronti",
    desc: "Limbo bianco, tenda nera da teatro e tenda verde per chroma key — cambio rapido.",
  },
];

export function SalaPosa() {
  const navigate = useNavigate();

  return (
    <section id="sala-posa" className="relative py-28 md:py-36 bg-gradient-to-b from-background via-surface to-background">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">· 04 / Studio</p>
            <h2
              className="font-black text-foreground leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              SALA POSA
            </h2>
            <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">
              Uno spazio di <span className="text-foreground font-semibold">54 mq (9×6m)</span> ottimizzato
              per produzioni video, shooting e live streaming.
            </p>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden mb-14">
          {features.map((f) => (
            <div key={f.title} className="bg-card p-7 md:p-8 transition-colors hover:bg-surface">
              <f.icon size={28} strokeWidth={1.6} className="text-primary mb-5" />
              <h3 className="text-lg font-bold text-foreground leading-tight">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing section */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">· Tariffe</p>
          <h3 className="font-black text-foreground leading-[0.95]" style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}>
            Tariffe & Configurazione Studio
          </h3>
          <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Ogni produzione ha le sue esigenze. Creiamo il setup perfetto per il tuo progetto.
          </p>

          <div className="mt-12 text-left bg-card border border-border rounded-2xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">Tariffa Dry Hire (Solo Spazio)</p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-4xl md:text-5xl font-black text-foreground tabular-nums">da €400</span>
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">/ GIORNO</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-3xl">
              La quota di ingresso minima garantisce l'accesso esclusivo alla sala posa, l'uso del limbo e l'assistenza tecnica fissa di un operatore ASA sul set. Non si effettuano aperture di studio per importi inferiori alla soglia minima.
            </p>
          </div>

          <div className="mt-10 text-left">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary mb-6">Come funziona il tuo preventivo su misura</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card/40 border border-border/60 rounded-xl p-6">
                <span className="text-2xl font-black text-primary">1</span>
                <h4 className="mt-3 text-base font-bold text-foreground">Scegli lo Spazio</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Tariffa base di ingresso (€400/gg) con assistente di studio sempre incluso.
                </p>
              </div>
              <div className="bg-card/40 border border-border/60 rounded-xl p-6">
                <span className="text-2xl font-black text-primary">2</span>
                <h4 className="mt-3 text-base font-bold text-foreground">Aggiungi l'Attrezzatura</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  In base al tuo progetto (Fotografia, Podcast, Live Broadcast), calcoliamo il noleggio interno di telecamere URSA, ottiche, parco luci extra e regie mobili ATEM.
                </p>
              </div>
              <div className="bg-card/40 border border-border/60 rounded-xl p-6">
                <span className="text-2xl font-black text-primary">3</span>
                <h4 className="mt-3 text-base font-bold text-foreground">Crew ed Assistenza</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Se hai bisogno di fonici, registi o operatori video oltre all'assistente di studio, li integriamo direttamente nel budget.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => {
                quoteStore.set("salaCustom", 1);
                navigate({ to: "/preventivo" });
              }}
              className="btn-tally rounded-md px-8 py-4 text-sm font-semibold uppercase tracking-wider"
            >
              Prenota lo Studio →
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground font-mono">
          * IVA esclusa · disponibilità su prenotazione.
        </p>
      </div>
    </section>
  );
}
