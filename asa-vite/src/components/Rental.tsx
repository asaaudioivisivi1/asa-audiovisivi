import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QtyControl } from "./QtyControl";

import regia from "@/assets/product-regia.jpg";
import mixer from "@/assets/product-mixer.jpg";
import camera from "@/assets/product-camera.jpg";
import lenses from "@/assets/product-lenses.jpg";
import audio from "@/assets/product-audio.jpg";
import led from "@/assets/product-led.jpg";
import { INVENTORY, quoteStore, useQuote } from "@/lib/quoteStore";
import { QuoteModal } from "./QuoteModal";

interface Item {
  id: string;
  image: string;
  name: string;
  category: "Regia" | "Camere" | "Ottiche" | "Mixer" | "Audio" | "LED";
  desc: string;
  price: number;
}

const catalog: Item[] = [
  // — Kit modulari (Step 1-2-3) —
  { id: "kitursa",   image: camera, name: "Kit Camera URSA Broadcast G2 (Pronto Set)", category: "Camere",  desc: "Corpo + piastra + batterie + schede + treppiede Sachtler/Cartoni", price: 100 },
  { id: "optstd",    image: lenses, name: "Ottica Standard Blackmagic 4K",            category: "Ottiche", desc: "Ottica standard di partenza per kit URSA",                          price: 50  },
  { id: "opt40",     image: lenses, name: "Ottica 40x Full HD",                       category: "Ottiche", desc: "Super-zoom broadcast 40x · stadi / live",                           price: 250 },
  { id: "opt80",     image: lenses, name: "Ottica 80x Full HD",                       category: "Ottiche", desc: "Tele 80x · grandi distanze · stadium",                              price: 450 },
  { id: "bowden",    image: camera, name: "Coppia Comandi Bowden Fuoco/Zoom",         category: "Camere",  desc: "Accessorio operatore camera",                                       price: 40  },
  { id: "viewfinder",image: camera, name: "Viewfinder Elettronico",                   category: "Camere",  desc: "EVF compatto per setup ENG/EFP",                                    price: 30  },

  // — Pagina 1 (originali) —
  { id: "ob4k",  image: regia,  name: "Regia Mobile Broadcast 4K",       category: "Regia",   desc: "Fino a 12 camere · fibra ottica",        price: 1800 },
  { id: "atem",  image: mixer,  name: "Mixer ATEM Constellation 4K",     category: "Mixer",   desc: "40 ingressi · low-latency",              price: 500 },
  { id: "ursa",  image: camera, name: "Camera URSA Broadcast G2 (6K)",   category: "Camere",  desc: "Sensore 6K · attacco B4 / EF",            price: 250 },
  { id: "pl",    image: lenses, name: "Ottica Cine PL 24-290mm",         category: "Ottiche", desc: "Zoom cinema · PL mount",                  price: 180 },
  { id: "b4",    image: lenses, name: "Ottica Broadcast B4 Mix",         category: "Ottiche", desc: "Tele super-zoom · stadio",                price: 320 },
  { id: "led",   image: led,    name: "LED Wall P2.6 Indoor (mq)",       category: "LED",     desc: "Pannelli modulari high-res",              price: 95  },
  { id: "mic",   image: audio,  name: "Radiomicrofono Shure Axient",     category: "Audio",   desc: "Digital wireless · ridondante",           price: 140 },
  { id: "atemmi",image: mixer,  name: "Mixer ATEM Mini Extreme ISO",     category: "Mixer",   desc: "Stream-ready · 8 HDMI",                    price: 110 },

  // — Pagina 2 —
  { id: "ursa4k",image: camera, name: "Camera URSA Mini Pro 4.6K G2",    category: "Camere",  desc: "Cinema EF · ND interni",                  price: 220 },
  { id: "fx9",   image: camera, name: "Sony FX9 Full-Frame",             category: "Camere",  desc: "6K full-frame · dual base ISO",           price: 280 },
  { id: "fx6",   image: camera, name: "Sony FX6 Cinema",                 category: "Camere",  desc: "Compact full-frame 4K",                   price: 240 },
  { id: "a7s3",  image: camera, name: "Sony A7S III Kit",                category: "Camere",  desc: "Low-light · 4K 120p",                      price: 160 },
  { id: "krn",   image: lenses, name: "Set Ottiche Cine Sigma FF",       category: "Ottiche", desc: "18/35/50/85 T1.5 · EF",                    price: 220 },
  { id: "mast",  image: lenses, name: "Set Cooke Mini S4/i",             category: "Ottiche", desc: "Look cinematografico premium",            price: 480 },
  { id: "atem2", image: mixer,  name: "ATEM 4 M/E Broadcast Studio 4K",  category: "Mixer",   desc: "Multi M/E · stinger fluido",              price: 650 },
  { id: "wlmic", image: audio,  name: "Lavalier Sennheiser EW-DX",       category: "Audio",   desc: "Wireless digitale · 8 ch",                price: 110 },

  // — Pagina 3 —
  { id: "led15", image: led,    name: "LED Wall P1.5 Indoor HD (mq)",    category: "LED",     desc: "Alta definizione per close-up",           price: 140 },
  { id: "led39", image: led,    name: "LED Wall P3.9 Outdoor (mq)",      category: "LED",     desc: "IP65 · daylight readable",                price: 110 },
  { id: "proc",  image: led,    name: "Processore Brompton Tessera SX40",category: "LED",     desc: "HDR · genlock broadcast",                 price: 280 },
  { id: "monu",  image: regia,  name: "Multiviewer 4K 16ch",             category: "Regia",   desc: "Monitor 55\" 4K · UMD",                    price: 180 },
  { id: "kvm",   image: regia,  name: "Sistema KVM-over-IP Regia",       category: "Regia",   desc: "Postazioni remote ridondate",             price: 220 },
  { id: "intcom",image: audio,  name: "Intercom Riedell Bolero Wireless",category: "Audio",   desc: "20 beltpack · full-duplex",               price: 320 },
  { id: "mixaud",image: audio,  name: "Mixer Audio Yamaha QL5",          category: "Audio",   desc: "64 input · Dante",                         price: 260 },
  { id: "evs",   image: regia,  name: "Server EVS XT-VIA Slow-Motion",   category: "Regia",   desc: "6 canali · replay broadcast",              price: 900 },

  // — Pagina 4 —
  { id: "jib",   image: camera, name: "Crane Jib 9m Motorizzato",        category: "Camere",  desc: "Movimenti fluidi · head remoto",          price: 350 },
  { id: "steady",image: camera, name: "Steadicam M2 Operatore",          category: "Camere",  desc: "Stabilizzazione cine-grade",              price: 420 },
  { id: "dolly", image: camera, name: "Dolly Track 12m + Pedana",        category: "Camere",  desc: "Binari modulari professionali",           price: 180 },
  { id: "gimbal",image: camera, name: "Gimbal DJI Ronin 4D",             category: "Camere",  desc: "6K · LiDAR autofocus",                     price: 240 },
  { id: "drone", image: camera, name: "Drone Cinema Inspire 3",          category: "Camere",  desc: "8K ProRes · piloti certificati",          price: 680 },
  { id: "anam",  image: lenses, name: "Set Anamorfiche Atlas Orion",     category: "Ottiche", desc: "2x squeeze · look hollywoodiano",         price: 520 },
  { id: "speed", image: lenses, name: "Ottiche Zeiss Supreme Prime",     category: "Ottiche", desc: "T1.5 · full-frame",                        price: 600 },
  { id: "skype", image: mixer,  name: "TriCaster TC1 8K-Ready",          category: "Mixer",   desc: "Streaming integrato · grafica",           price: 380 },

  // — Pagina 5 —
  { id: "ptz",   image: camera, name: "PTZ 4K Sony BRC-X1000",           category: "Camere",  desc: "Remote IP · auto-tracking",               price: 130 },
  { id: "fiber", image: regia,  name: "Kit Fibra Ottica 1km SMPTE",      category: "Regia",   desc: "Trasmissione camera broadcast",           price: 90  },
  { id: "encod", image: regia,  name: "Encoder Streaming Haivision",     category: "Regia",   desc: "SRT · bonded cellular",                    price: 200 },
  { id: "tally", image: regia,  name: "Sistema Tally Wireless Multicam", category: "Regia",   desc: "Fino a 16 camere · LED",                   price: 70  },
  { id: "speaker",image: audio, name: "Line Array L-Acoustics K2",       category: "Audio",   desc: "Sistema PA grande evento (cad.)",          price: 180 },
  { id: "monitor",image: audio, name: "Wedge Monitor d&b M4",            category: "Audio",   desc: "Stage monitor 15\"",                       price: 60  },
  { id: "follow",image: led,    name: "Follow Spot Robert Juliat",       category: "LED",     desc: "Luce di inseguimento HMI",                price: 150 },
  { id: "mover", image: led,    name: "Testa Mobile Beam Robe BMFL",     category: "LED",     desc: "Spot/beam · DMX broadcast",               price: 95  },
];

const categories = ["Tutti", "Regia", "Camere", "Ottiche", "Mixer", "Audio", "LED"] as const;
const PAGE_SIZE = 8;

export function Rental() {
  const [tab, setTab] = useState<"configurator" | "catalog">("configurator");
  const [filter, setFilter] = useState<(typeof categories)[number]>("Tutti");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [modalItem, setModalItem] = useState<Item | null>(null);
  const [flashId, setFlashId] = useState<string | null>(null);
  const quote = useQuote();
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((i) => {
      if (filter !== "Tutti" && i.category !== filter) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const onFilter = (c: (typeof categories)[number]) => { setFilter(c); setPage(1); };
  const onQuery = (v: string) => { setQuery(v); setPage(1); };

  const focusRow = (id: string) => {
    const idx = catalog.findIndex((c) => c.id === id);
    if (idx < 0) return;
    setTab("catalog");
    setFilter("Tutti"); setQuery(""); setPage(Math.floor(idx / PAGE_SIZE) + 1);
    window.setTimeout(() => {
      const el = rowRefs.current[id];
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setFlashId(id);
      window.setTimeout(() => setFlashId(null), 1500);
    }, 140);
  };

  useEffect(() => {
    const onFocus = (e: Event) => focusRow((e as CustomEvent<string>).detail);
    window.addEventListener("rental:focus-item", onFocus as EventListener);
    return () => window.removeEventListener("rental:focus-item", onFocus as EventListener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="noleggio" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">· 05 / Rental</p>
          <h2 className="font-black text-foreground leading-[0.95]" style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}>
            Catalogo Noleggio.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">
            <span className="text-foreground">Noleggio attrezzature broadcast a Bologna e in Emilia-Romagna</span> —
            listino indicativo "dry hire". Componi il tuo preventivo: ti rispondiamo entro 24h con configurazione e crew dedicata.
          </p>
        </div>

        {/* Tabs switcher */}
        <div className="mb-8 inline-flex rounded-lg border border-border bg-card/40 p-1">
          {[
            { id: "configurator" as const, label: "Configuratore Guidato" },
            { id: "catalog" as const, label: "Catalogo Completo" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`text-xs md:text-sm font-mono uppercase tracking-widest px-4 md:px-5 py-2.5 rounded-md transition-all ${
                tab === t.id
                  ? "bg-primary text-primary-foreground shadow-[var(--glow-red)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "configurator" && (
          <>
            <Configurator catalog={catalog} />
            <p className="mt-6 text-xs text-muted-foreground font-mono">
              * Sconti progressivi su noleggi {">"} 1 giorno · iva esclusa · crew tecnica a parte.
            </p>
          </>
        )}


        {tab === "catalog" && (
        <>
        {/* Search bar */}
        <div className="mb-5">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Cerca elemento..."
              className="w-full bg-card border border-border rounded-lg pl-11 pr-10 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
            />
            {query && (
              <button
                onClick={() => onQuery("")}
                aria-label="Cancella ricerca"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onFilter(c)}
              className={`text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-md border transition-all ${
                filter === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <div className="hidden md:grid grid-cols-12 px-6 py-4 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-b border-border bg-surface">
            <div className="col-span-1">Foto</div>
            <div className="col-span-4">Elemento</div>
            <div className="col-span-2">Categoria</div>
            <div className="col-span-1 text-right">Disp.</div>
            <div className="col-span-2 text-right">Prezzo / Giorno</div>
            <div className="col-span-2 text-right">Azione</div>
          </div>

          {paged.length === 0 && (
            <div className="px-6 py-16 text-center text-sm text-muted-foreground font-mono">
              Nessun elemento trovato per "<span className="text-foreground">{query}</span>".
            </div>
          )}

          {paged.map((it) => {
            const inQuote = quote.items[it.id] ?? 0;
            const max = INVENTORY[it.id] ?? 1;
            return (
              <div
                key={it.id}
                ref={(el) => { rowRefs.current[it.id] = el; }}
                className={`rental-row grid grid-cols-12 items-center gap-3 px-4 md:px-6 py-4 border-b border-border last:border-b-0 ${flashId === it.id ? "row-flash" : ""}`}
              >
                <div className="col-span-3 md:col-span-1">
                  <div className="aspect-square w-14 md:w-12 rounded-md overflow-hidden border border-border">
                    <img src={it.image} alt={it.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="col-span-9 md:col-span-4">
                  <div className="text-sm md:text-base font-semibold text-foreground">{it.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{it.desc}</div>
                </div>
                <div className="col-span-6 md:col-span-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground border border-border px-2 py-1 rounded">
                    {it.category}
                  </span>
                </div>
                <div className="col-span-6 md:col-span-1 text-right">
                  <span className="text-xs font-mono tabular-nums text-muted-foreground">
                    {max}
                  </span>
                </div>
                <div className="col-span-6 md:col-span-2 text-right">
                  <div className="text-lg md:text-xl font-black text-foreground tabular-nums">
                    €{it.price.toLocaleString("it-IT")}
                  </div>
                  <div className="text-[10px] font-mono uppercase text-muted-foreground tracking-widest">/ giorno</div>
                </div>
                <div className="col-span-12 md:col-span-2 flex md:justify-end">
                  <button
                    onClick={() => setModalItem(it)}
                    className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-md border border-primary bg-transparent text-primary hover:bg-primary/10 transition-colors shadow-none`}
                  >
                    {inQuote > 0 ? `✓ ${inQuote} in preventivo` : "+ Aggiungi"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
            <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
              Pagina {currentPage} / {totalPages} · {filtered.length} elementi
            </p>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Pagina precedente"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`h-9 min-w-9 px-3 rounded-md text-xs font-mono tabular-nums border transition-all ${
                    n === currentPage
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Pagina successiva"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ›
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 text-xs text-muted-foreground font-mono">
          * Sconti progressivi su noleggi {">"} 1 giorno · iva esclusa · crew tecnica a parte.
        </p>
        </>
        )}
      </div>

      <QuoteModal
        open={!!modalItem}
        itemId={modalItem?.id ?? null}
        itemName={modalItem?.name ?? ""}
        price={modalItem?.price ?? 0}
        onClose={() => setModalItem(null)}
      />
    </section>
  );
}

const STEPS: Array<{ id: number; eyebrow: string; title: string; subtitle: string; ids: string[] }> = [
  {
    id: 1,
    eyebrow: "Step 01 / 04",
    title: "Iniziamo dalle basi",
    subtitle: "Scegli il corpo macchina: il cuore della tua ripresa.",
    ids: ["kitursa", "ursa", "ursa4k", "fx9", "fx6", "a7s3"],
  },
  {
    id: 2,
    eyebrow: "Step 02 / 04",
    title: "Scegli l'ottica ideale",
    subtitle: "Cinema PL, broadcast B4 o super-zoom: abbina il parco ottiche al formato.",
    ids: ["optstd", "opt40", "opt80", "pl", "b4", "krn", "mast", "anam", "speed"],
  },
  {
    id: 3,
    eyebrow: "Step 03 / 04",
    title: "Aggiungi il supporto",
    subtitle: "Stabilizzazione e movimenti camera per ogni esigenza in set.",
    ids: ["steady", "gimbal", "dolly", "jib"],
  },
  {
    id: 4,
    eyebrow: "Step 04 / 04",
    title: "Ti potrebbe anche interessare",
    subtitle: "Comandi bowden, viewfinder, monitor esterni e accessori broadcast.",
    ids: ["bowden", "viewfinder", "monu", "tally", "intcom", "atemmi"],
  },
];

function Configurator({ catalog }: { catalog: Item[] }) {
  const [step, setStep] = useState(0);
  useQuote(); // re-render on store change
  const total = quoteStoreTotals();
  const current = STEPS[step];
  const items = current.ids.map((id) => catalog.find((c) => c.id === id)).filter(Boolean) as Item[];

  const scrollToTop = () => {
    const el = document.getElementById("noleggio");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goNext = () => {
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
    window.setTimeout(scrollToTop, 60);
  };

  const goPrev = () => {
    setStep((s) => Math.max(0, s - 1));
    window.setTimeout(scrollToTop, 60);
  };

  return (
    <div className="mb-10">
      {/* Stepper progress */}
      <div className="mb-6 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => { setStep(i); window.setTimeout(scrollToTop, 60); }}
            className={`group flex-1 flex flex-col items-start gap-1.5 text-left transition-opacity ${
              i === step ? "opacity-100" : "opacity-50 hover:opacity-80"
            }`}
          >
            <div
              className={`h-1 w-full rounded-full transition-all ${
                i <= step ? "bg-primary" : "bg-border"
              }`}
            />
            <span className="hidden md:inline text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
              {String(s.id).padStart(2, "0")} · {s.title}
            </span>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card/60 p-5 md:p-8 mx-auto max-w-3xl">
        <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-primary">{current.eyebrow}</p>
        <h3 className="mt-2 text-2xl md:text-3xl font-black text-foreground">{current.title}</h3>
        <p className="mt-2 text-sm md:text-base text-muted-foreground">{current.subtitle}</p>

        <div className="mt-6 space-y-3">
          {items.map((it) => (
            <div
              key={it.id}
              className="flex items-center gap-3 md:gap-4 rounded-xl border border-border bg-background/60 p-3 md:p-4"
            >
              <div className="h-14 w-14 md:h-16 md:w-16 shrink-0 rounded-lg overflow-hidden border border-border">
                <img src={it.image} alt={it.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm md:text-base font-semibold text-foreground truncate">{it.name}</div>
                <div className="text-sm text-muted-foreground tabular-nums">
                  €{it.price}/g · max {INVENTORY[it.id] ?? 1}
                </div>
              </div>
              <QtyControl itemId={it.id} size="sm" />
            </div>
          ))}
        </div>

        {/* Step navigation */}
        <div className="mt-7 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            className="text-xs font-mono uppercase tracking-widest px-3 py-2 rounded-md text-muted-foreground/70 hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ‹ Indietro
          </button>

          <div className="flex items-center gap-2">
            {step < STEPS.length - 1 && (
              <button
                type="button"
                onClick={goNext}
                className="text-[11px] font-light uppercase tracking-widest px-3 py-2 rounded-md text-muted-foreground/70 hover:text-foreground transition-colors"
              >
                Salta step ›
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-md border border-primary bg-transparent text-primary hover:bg-primary/10 transition-colors shadow-none"
              >
                Prossimo Step ›
              </button>
            ) : (
              <Link
                to="/preventivo"
                className="text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-md border border-primary bg-transparent text-primary hover:bg-primary/10 transition-colors shadow-none"
              >
                Rivedi preventivo ›
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Sticky bottom total */}
      <div className="mt-6 mx-auto max-w-3xl rounded-2xl border border-border bg-background/80 backdrop-blur px-5 md:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="text-sm md:text-base font-bold text-foreground">
            {total.count} {total.count === 1 ? "elemento" : "elementi"} nel preventivo
          </div>
          <div className="text-xs text-muted-foreground">
            Totale indicativo: <span className="text-primary font-mono tabular-nums font-bold">€{total.price.toLocaleString("it-IT")}</span> / giorno
          </div>
        </div>
        <Link
          to="/preventivo"
          className={`text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-md border bg-transparent transition-colors shadow-none ${
            total.count > 0
              ? "border-primary text-primary hover:bg-primary/10"
              : "border-border text-muted-foreground pointer-events-none opacity-60"
          }`}
        >
          Invia richiesta ›
        </Link>
      </div>
    </div>
  );
}

function quoteStoreTotals() {
  return { count: quoteStore.totalCount(), price: quoteStore.totalPrice() };
}


