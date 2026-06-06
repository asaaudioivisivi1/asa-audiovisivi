import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Instagram, Youtube, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useQuote, quoteStore } from "@/lib/quoteStore";
import { computeTotalPrice } from "@/lib/catalog";

const nav = [
  { label: "Servizi", href: "#servizi" },
  { label: "Vetrina", href: "#vetrina" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Sala Posa", href: "#sala-posa" },
  { label: "Noleggio", href: "#noleggio" },
  { label: "Contatti", href: "#contatti" },
];

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3a8.4 8.4 0 0 1-4.5-1.3v6.4a6.2 6.2 0 1 1-6.2-6.2c.3 0 .6 0 .9.1v3.2a3 3 0 1 0 2.1 2.9V3h3.2z"/>
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const quote = useQuote();
  const count = Object.values(quote.items).reduce((total, qty) => total + qty, 0);
  const totalPrice = computeTotalPrice(quote.items);
  const [pop, setPop] = useState(false);
  const prevTick = useRef(quote.bumpTick);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (quote.bumpTick !== prevTick.current) {
      setPop(true);
      const t = window.setTimeout(() => setPop(false), 500);
      prevTick.current = quote.bumpTick;
      return () => window.clearTimeout(t);
    }
    prevTick.current = quote.bumpTick;
  }, [quote.bumpTick]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navigate = useNavigate();
  const scrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (window.location.pathname !== "/") navigate({ to: "/" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (window.location.pathname !== "/") {
      navigate({ to: "/" });
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const socials = (
    <>
      <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
        <Instagram size={18} strokeWidth={1.8} />
      </a>
      <a href="#" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors">
        <TikTokIcon className="h-[18px] w-[18px]" />
      </a>
      <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
        <Youtube size={20} strokeWidth={1.8} />
      </a>
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/75 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 py-4">
        <a href="/" onClick={scrollTop} className="group flex items-center gap-3">
          <span className="on-air-dot animate-pulse-tally" />
          <span className="logo-hover">
            <Logo size="md" />
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => scrollTo(e, n.href)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pl-2 border-l border-border">{socials}</div>
          <div className="relative flex flex-col items-stretch gap-1">
            <Link to="/preventivo" className="btn-tally relative rounded-md px-5 py-2 text-sm font-semibold text-center">
              Preventivo
              {count > 0 && (
                <span
                  key={quote.bumpTick}
                  className={`absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1.5 rounded-full bg-foreground text-background text-[11px] font-black flex items-center justify-center tabular-nums shadow-lg ring-2 ring-background ${pop ? "animate-badge-pop" : ""}`}
                >
                  {count}
                </span>
              )}
            </Link>
            {count > 0 && (
              <span
                key={`tot-${quote.bumpTick}`}
                className={`mx-auto bg-white text-background text-[9px] font-black tabular-nums tracking-wider uppercase px-2 py-[2px] rounded-sm shadow-sm ${pop ? "animate-badge-pop" : ""}`}
              >
                TOT: €{totalPrice.toLocaleString("it-IT")}
              </span>
            )}
          </div>
        </nav>

        {/* Mobile: hamburger + preventivo badge */}
        <div className="md:hidden flex items-center gap-2">
          {count > 0 && (
            <Link
              to="/preventivo"
              className="btn-tally relative rounded-md px-2.5 py-1.5 text-[11px] font-semibold tabular-nums"
              aria-label="Preventivo"
            >
              €{totalPrice.toLocaleString("it-IT")}
              <span className={`absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-foreground text-background text-[9px] font-black flex items-center justify-center tabular-nums ring-2 ring-background ${pop ? "animate-badge-pop" : ""}`}>
                {count}
              </span>
            </Link>
          )}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={menuOpen}
            className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[68px] bottom-0 z-40 transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-background/85 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <nav className="relative h-full overflow-y-auto px-6 pt-8 pb-12 flex flex-col gap-2">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => scrollTo(e, n.href)}
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
              className={`text-2xl font-black text-foreground hover:text-primary transition-all py-3 border-b border-border ${
                menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
              }`}
            >
              {n.label}
            </a>
          ))}
          <Link
            to="/preventivo"
            onClick={() => setMenuOpen(false)}
            className="btn-tally mt-8 rounded-md py-4 text-base font-semibold uppercase tracking-wider text-center"
          >
            Preventivo {count > 0 && `· ${count} elementi · €${totalPrice.toLocaleString("it-IT")}`}
          </Link>
          <div className="mt-8 flex items-center justify-center gap-6 pt-6 border-t border-border">
            {socials}
          </div>
          <p className="mt-6 text-center text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
            ASA Audiovisivi · Bologna · Emilia-Romagna
          </p>
        </nav>
      </div>
    </header>
  );
}
