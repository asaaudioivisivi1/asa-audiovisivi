import { Instagram, Youtube } from "lucide-react";
import { Logo } from "./Logo";

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3a8.4 8.4 0 0 1-4.5-1.3v6.4a6.2 6.2 0 1 1-6.2-6.2c.3 0 .6 0 .9.1v3.2a3 3 0 1 0 2.1 2.9V3h3.2z" />
    </svg>
  );
}

export function Contact() {
  return (
    <footer id="contatti" className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
        {/* Top row: brand + contact grid */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand block */}
          <div className="md:col-span-4">
            <Logo size="md" />
            <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
              Service video broadcast a Bologna e in Emilia-Romagna · regie mobili 4K,
              flotta URSA e crew per i più grandi eventi live.
            </p>
          </div>

          {/* Contacts grid */}
          <div className="md:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            <FooterRow k="Sede" v="Via Cimarosa 77 · Casalecchio di Reno (BO)" />
            <FooterRow k="Email" v={<a href="mailto:info@asaaudiovisivi.it" className="hover:text-primary transition-colors">info@asaaudiovisivi.it</a>} />
            <FooterRow k="Phone" v={<a href="tel:+393358122290" className="hover:text-primary transition-colors">+39 335 812 2290</a>} />
            <FooterRow k="Orari" v="Da Lunedì a Domenica · Aperto 24 ore su 24" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-muted-foreground font-mono">
          <div className="flex items-center gap-2">
            <span className="on-air-dot" />
            <span className="uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} ASA Audiovisivi srl · Bologna · P.IVA 02082151206
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={16} strokeWidth={1.8} />
            </a>
            <a href="#" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
              <Youtube size={18} strokeWidth={1.8} />
            </a>
          </div>
          <span className="uppercase tracking-[0.3em]">
            Broadcast · Live · Rental
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-1.5">{k}</div>
      <div className="text-sm md:text-base text-foreground">{v}</div>
    </div>
  );
}
