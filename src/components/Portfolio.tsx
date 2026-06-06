import stadium from "@/assets/hero-stadium.jpg";
import cameras from "@/assets/parallax-cameras.jpg";
import control from "@/assets/parallax-controlroom.jpg";
import regia from "@/assets/product-regia.jpg";
import camera from "@/assets/product-camera.jpg";
import led from "@/assets/product-led.jpg";
import mixer from "@/assets/product-mixer.jpg";
import audio from "@/assets/product-audio.jpg";
import lenses from "@/assets/product-lenses.jpg";
import { useReveal } from "@/hooks/useParallax";
import { useRef } from "react";

interface Project {
  title: string;
  kicker: string;
  description: string;
  gear?: string[];
  gallery?: string[];
  badges?: string[];
  hideGear?: boolean;
}

const projects: Project[] = [
  {
    title: "Rockin'1000 — That's Live",
    kicker: "LIVE CONCERT / STADIUM",
    description:
      "Il più grande live band del mondo: 1000 musicisti, regia broadcast con 16 camere per riprese cinematografiche dal palco al pubblico.",
    gear: [
      "OB Van 4K — 16 ingressi camera in fibra",
      "12× URSA Broadcast G2 (B4 zoom)",
      "Mixer ATEM Constellation 4K",
      "Jimmy jib 12m · Steadicam · Gimbal",
    ],
    gallery: [stadium, cameras, control, regia],
  },
  {
    title: "Vasco Rossi — Live Kom Tour",
    kicker: "LIVE CONCERT / STADIUM",
    description:
      "Regia broadcast multi-camera negli stadi per il tour nazionale di Vasco Rossi. Acquisizione live e messa in onda immediata sui maxischermi del palco ad altissimo impatto visivo.",
    gear: [
      "Regia  4K · 10 camere",
      "Ottiche broadcast B4 super-zoom",
      "Sistema di ripresa Gimbal a bordo palco",
      "Cablaggio interamente in fibra ottica",
    ],
    gallery: [camera, lenses, mixer, control],
  },
  {
    title: "Grandi Eventi & Tour",
    kicker: "Hall of Fame",
    description:
      "Oltre 26 anni di esperienza sui palchi più prestigiosi d'Italia. Abbiamo curato la regia video, il supporto broadcast e la logistica tecnica per i più grandi nomi della musica internazionale e dello spettacolo, portando la stessa affidabilità da stadio negli eventi corporate.",
    badges: [
      "Gianna Nannini",
      "Deep Purple",
      "Lucio Dalla",
      "Vasco Rossi",
      "Rockin'1000",
      "Chiesi",
      "Red Ronnie",
      "Bologna Fiere",
      "Triathlon",
      "Arena di Verona",
      "Vodafone",
      "Telecom (TIM)",
      "Pirelli",
      "Heineken",
      "Riccardo Muti",
      "Laura Pausini",
      "Ligabue",
      "La Repubblica",
      "Elisa",
      "Biagio Antonacci",
      "Emma",
      "Elio e le Storie Tese",
      "Guè",
      "Radio Italia",
      "World Triathlon Cup",
      "Opera Festival",
      "Herbalife",
      "Autopromotec",
      "Iqos",
      "Gran Premio San Marino",
      "Banca Popolare Valconca",
      "Riki",
      "Andrea Spillo",
      "Biutop",
    ],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-28 md:py-36 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">
            · 04 / Case Studies
          </p>
          <h2
            className="font-black text-foreground leading-[0.95]"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
          >
            Produzioni in primo piano.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">
            Showreel e selezione dei grandi eventi gestiti dalla nostra crew —
            <span className="text-foreground"> service video broadcast con base a Bologna</span>, operativo in tutta Italia.
          </p>
        </div>

        {/* Showreel */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-border bg-card shadow-[var(--shadow-elevated)] mb-16 md:mb-20">
          <iframe
            className="absolute inset-0 h-full w-full"
            src="https://www.youtube.com/embed/MYPVQccHhAQ?rel=0&modestbranding=1"
            title="ASA Audiovisivi — Showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
          <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-foreground/90 bg-background/60 backdrop-blur px-3 py-1.5 rounded border border-border">
            <span className="on-air-dot animate-pulse-tally" />
            SHOWREEL · 2025
          </div>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 gap-7 md:gap-9">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <article
      ref={ref}
      className="reveal product-card rounded-2xl overflow-hidden"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Info side */}
        <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-3">
              {project.kicker}
            </p>
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight">
              {project.title}
            </h3>
            <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
          {project.gear && project.gear.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
                Mezzi schierati
              </p>
              <ul className="space-y-2">
                {project.gear.map((g) => (
                  <li key={g} className="flex items-start gap-2 text-sm text-foreground/90">
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right side: gallery or badges */}
        <div className={project.badges ? "lg:col-span-7 p-7 md:p-10 flex items-center" : "lg:col-span-7 p-4 md:p-5"}>
          {project.badges ? (
            <BadgeCloud badges={project.badges} />
          ) : (
            <GallerySlider images={project.gallery ?? []} title={project.title} />
          )}
        </div>
      </div>
    </article>
  );
}

function BadgeCloud({ badges }: { badges: string[] }) {
  return (
    <p className="w-full text-sm italic text-muted-foreground/70 leading-relaxed">
      {badges.map((b, i) => (
        <span key={b}>
          {b}
          {i < badges.length - 1 && (
            <span className="mx-2 text-muted-foreground/40">•</span>
          )}
        </span>
      ))}
    </p>
  );
}



function GallerySlider({ images, title }: { images: string[]; title: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const state = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    raf: 0 as number,
  });

  const stopMomentum = () => {
    if (state.current.raf) {
      cancelAnimationFrame(state.current.raf);
      state.current.raf = 0;
    }
  };

  const runMomentum = () => {
    const el = trackRef.current;
    if (!el) return;
    const friction = 0.94;
    const step = () => {
      const v = state.current.velocity;
      if (Math.abs(v) < 0.15) { state.current.raf = 0; return; }
      el.scrollLeft -= v;
      state.current.velocity = v * friction;
      state.current.raf = requestAnimationFrame(step);
    };
    state.current.raf = requestAnimationFrame(step);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    stopMomentum();
    state.current.active = true;
    state.current.startX = e.clientX;
    state.current.startScroll = el.scrollLeft;
    state.current.moved = false;
    state.current.lastX = e.clientX;
    state.current.lastT = performance.now();
    state.current.velocity = 0;
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
    el.style.scrollBehavior = "auto";
    el.style.scrollSnapType = "none";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!state.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - state.current.startX;
    if (Math.abs(dx) > 4) state.current.moved = true;
    el.scrollLeft = state.current.startScroll - dx;
    const now = performance.now();
    const dt = Math.max(1, now - state.current.lastT);
    const instV = (e.clientX - state.current.lastX) / dt * 16; // px/frame
    state.current.velocity = state.current.velocity * 0.6 + instV * 0.4;
    state.current.lastX = e.clientX;
    state.current.lastT = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if (!state.current.active) return;
    state.current.active = false;
    try { el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    el.style.cursor = "";
    el.style.scrollBehavior = "";
    el.style.scrollSnapType = "";
    runMomentum();
  };

  const onImgClick = (e: React.MouseEvent) => {
    if (state.current.moved) { e.preventDefault(); e.stopPropagation(); }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onWheel={stopMomentum}
        className="flex gap-3 overflow-x-auto no-scrollbar pb-1 cursor-grab select-none touch-pan-x"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
      >
        {images.map((src, idx) => (
          <div
            key={idx}
            onClickCapture={onImgClick}
            className="relative shrink-0 w-[80%] sm:w-[60%] lg:w-[48%] h-72 md:h-80 rounded-xl overflow-hidden border border-border group/img bg-surface"
          >
            <img
              src={src}
              alt={`${title} — frame ${idx + 1}`}
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none transition-transform duration-[1200ms] group-hover/img:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/80 pointer-events-none">
              · {String(idx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
        ← Trascina per scorrere →
      </p>
    </div>
  );
}
