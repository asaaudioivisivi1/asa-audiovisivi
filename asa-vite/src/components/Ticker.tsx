const items = [
  "BROADCAST", "MULTICAM 4K", "FIBER OPTIC", "LIVE STREAMING", "OB VAN",
  "URSA G2", "ATEM 4K", "PL MOUNT", "B4 ZOOM", "LED WALL", "IMAG", "ON AIR",
];

export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-border bg-surface overflow-hidden py-6">
      <div className="flex animate-ticker whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="mx-8 text-2xl md:text-4xl font-black uppercase tracking-tight text-muted-foreground/40 flex items-center gap-8"
          >
            {t}
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}
