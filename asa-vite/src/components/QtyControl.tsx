import { useRef, useState } from "react";
import { INVENTORY, quoteStore, useQuote } from "@/lib/quoteStore";

interface Props {
  itemId: string;
  /** visual size — sm for compact cards, md default */
  size?: "sm" | "md";
}

/**
 * Outline "+ AGGIUNGI" pill (transparent bg, red border + text, no glow).
 * Active: circular [-] [qty] [+] selector — circles transparent w/ red border.
 */
export function QtyControl({ itemId, size = "md" }: Props) {
  useQuote(); // re-render on change
  const state = quoteStore.get();
  const qty = state.items[itemId] ?? 0;
  const max = INVENTORY[itemId] ?? 1;
  const ref = useRef<HTMLDivElement | null>(null);
  const [buzz, setBuzz] = useState(false);

  const triggerBuzz = () => {
    setBuzz(true);
    window.setTimeout(() => setBuzz(false), 360);
  };

  const inc = () => {
    if (qty >= max) return triggerBuzz();
    quoteStore.set(itemId, qty + 1);
  };
  const dec = () => {
    if (qty <= 0) return;
    quoteStore.set(itemId, qty - 1);
  };

  const text = size === "sm" ? "text-xs" : "text-sm";
  const pad = size === "sm" ? "px-3 py-1.5" : "px-4 py-2";
  const circle = size === "sm" ? "w-7 h-7" : "w-8 h-8";

  if (qty === 0) {
    return (
      <button
        onClick={inc}
        aria-label="Aggiungi al preventivo"
        className={`${text} ${pad} font-semibold uppercase tracking-wider rounded-md border border-primary bg-transparent text-primary hover:bg-primary/10 transition-colors shadow-none`}
      >
        + Aggiungi
      </button>
    );
  }

  return (
    <div
      ref={ref}
      className={`inline-flex items-center gap-2 ${buzz ? "animate-buzz" : ""}`}
    >
      <button
        onClick={dec}
        aria-label="Diminuisci"
        className={`${circle} inline-flex items-center justify-center rounded-full border border-primary bg-transparent text-primary text-sm font-bold hover:bg-primary/10 transition-colors`}
      >
        −
      </button>
      <span
        className={`${text} min-w-[20px] text-center font-black tabular-nums text-foreground`}
      >
        {qty}
      </span>
      <button
        onClick={inc}
        aria-label="Aumenta"
        disabled={qty >= max}
        className={`${circle} inline-flex items-center justify-center rounded-full border border-primary bg-transparent text-primary text-sm font-bold transition-colors ${
          qty >= max
            ? "opacity-40 cursor-not-allowed"
            : "hover:bg-primary/10"
        }`}
      >
        +
      </button>
    </div>
  );
}
