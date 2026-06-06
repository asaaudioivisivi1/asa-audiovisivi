import { useEffect, useState } from "react";
import { INVENTORY, quoteStore, useQuote } from "@/lib/quoteStore";

interface Props {
  open: boolean;
  itemId: string | null;
  itemName: string;
  price: number;
  onClose: () => void;
}

export function QuoteModal({ open, itemId, itemName, price, onClose }: Props) {
  const quote = useQuote();
  const max = itemId ? INVENTORY[itemId] ?? 99 : 1;
  const current = itemId ? quote.items[itemId] ?? 0 : 0;
  const [qty, setQty] = useState(1);
  const [buzz, setBuzz] = useState<"plus" | "minus" | null>(null);

  useEffect(() => {
    // Always start at 1 (or existing quantity if already in cart, but minimum 1)
    if (open) setQty(Math.max(1, current));
  }, [open, itemId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !itemId) return null;

  const triggerBuzz = (side: "plus" | "minus") => {
    setBuzz(side);
    window.setTimeout(() => setBuzz(null), 380);
  };

  const atMin = qty <= 1;
  const atMax = qty >= max;

  const dec = () => {
    if (atMin) return triggerBuzz("minus");
    setQty(qty - 1);
  };
  const inc = () => {
    if (atMax) return triggerBuzz("plus");
    setQty(qty + 1);
  };

  const confirm = () => {
    if (itemId) quoteStore.set(itemId, qty);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-5 animate-fade-up"
      style={{ animationDuration: "0.25s" }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl p-7 md:p-8"
        style={{ boxShadow: "0 30px 80px -20px rgba(0,0,0,0.8), 0 0 40px oklch(0.62 0.24 25 / 0.15)" }}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-2">
              Aggiungi al preventivo
            </p>
            <h3 className="text-xl md:text-2xl font-black text-foreground leading-tight">
              {itemName}
            </h3>
            <p className="text-xs font-mono text-muted-foreground mt-2 uppercase tracking-widest">
              €{price.toLocaleString("it-IT")} / giorno · max {max} disp.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors text-2xl leading-none"
            aria-label="Chiudi"
          >
            ×
          </button>
        </div>

        <div className="flex items-center justify-center gap-5 my-8">
          <button
            onClick={dec}
            aria-disabled={atMin}
            className={`h-14 w-14 rounded-full border bg-surface text-2xl font-black transition-all ${
              atMin
                ? "opacity-30 border-border/50 cursor-not-allowed text-muted-foreground"
                : "border-border hover:border-primary hover:text-primary"
            } ${buzz === "minus" ? "animate-buzz" : ""}`}
          >
            −
          </button>
          <div className="min-w-[5rem] text-center">
            <div className="text-5xl font-black tabular-nums text-foreground">{qty}</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mt-1">
              quantità
            </div>
          </div>
          <button
            onClick={inc}
            aria-disabled={atMax}
            className={`h-14 w-14 rounded-full border bg-surface text-2xl font-black transition-all ${
              atMax
                ? "opacity-30 border-border/50 cursor-not-allowed text-muted-foreground"
                : "border-border hover:border-primary hover:text-primary"
            } ${buzz === "plus" ? "animate-buzz" : ""}`}
          >
            +
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-5 mb-6">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
            Subtotale / giorno
          </span>
          <span className="text-2xl font-black tabular-nums text-foreground">
            €{(price * qty).toLocaleString("it-IT")}
          </span>
        </div>

        <button
          onClick={confirm}
          className="btn-tally w-full rounded-md py-4 text-sm font-semibold uppercase tracking-wider"
        >
          Conferma
        </button>
      </div>
    </div>
  );
}
