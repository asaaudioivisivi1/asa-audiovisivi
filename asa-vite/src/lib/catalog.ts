// Single source of truth for catalog metadata + inventory limits.
// Used by Rental, QuoteModal, Header (totale live), Preventivo page.

export type Category = "Regia" | "Camere" | "Ottiche" | "Mixer" | "Audio" | "LED" | "Sala Posa";

export interface CatalogEntry {
  name: string;
  category: Category;
  price: number; // €/giorno
  max: number;   // disponibilità reale
}

export const CATALOG: Record<string, CatalogEntry> = {
  // — Kit Modulari (Step 1 - 2 - 3) —
  kitursa:    { name: "Kit Camera URSA Broadcast G2 (Pronto Set)", category: "Camere",  price: 100, max: 12 },
  optstd:     { name: "Ottica Standard Blackmagic 4K",             category: "Ottiche", price: 50,  max: 8  },
  opt40:      { name: "Ottica 40x Full HD",                        category: "Ottiche", price: 250, max: 4  },
  opt80:      { name: "Ottica 80x Full HD",                        category: "Ottiche", price: 450, max: 2  },
  bowden:     { name: "Coppia Comandi Bowden Fuoco/Zoom",          category: "Camere",  price: 40,  max: 8  },
  viewfinder: { name: "Viewfinder Elettronico",                    category: "Camere",  price: 30,  max: 8  },

  // — Pagina 1 —
  ob4k:   { name: "Regia Mobile Broadcast 4K",        category: "Regia",   price: 1800, max: 1   },
  atem:   { name: "Mixer ATEM Constellation 4K",      category: "Mixer",   price: 500,  max: 1   },
  ursa:   { name: "Camera URSA Broadcast G2 (6K)",    category: "Camere",  price: 250,  max: 12  },
  pl:     { name: "Ottica Cine PL 24-290mm",          category: "Ottiche", price: 180,  max: 4   },
  b4:     { name: "Ottica Broadcast B4 Mix",          category: "Ottiche", price: 320,  max: 4   },
  led:    { name: "LED Wall P2.6 Indoor (mq)",        category: "LED",     price: 95,   max: 200 },
  mic:    { name: "Radiomicrofono Shure Axient",      category: "Audio",   price: 140,  max: 16  },
  atemmi: { name: "Mixer ATEM Mini Extreme ISO",      category: "Mixer",   price: 110,  max: 3   },

  // — Pagina 2 —
  ursa4k: { name: "Camera URSA Mini Pro 4.6K G2",     category: "Camere",  price: 220,  max: 6   },
  fx9:    { name: "Sony FX9 Full-Frame",              category: "Camere",  price: 280,  max: 4   },
  fx6:    { name: "Sony FX6 Cinema",                  category: "Camere",  price: 240,  max: 4   },
  a7s3:   { name: "Sony A7S III Kit",                 category: "Camere",  price: 160,  max: 4   },
  krn:    { name: "Set Ottiche Cine Sigma FF",        category: "Ottiche", price: 220,  max: 4   },
  mast:   { name: "Set Cooke Mini S4/i",              category: "Ottiche", price: 480,  max: 2   },
  atem2:  { name: "ATEM 4 M/E Broadcast Studio 4K",   category: "Mixer",   price: 650,  max: 1   },
  wlmic:  { name: "Lavalier Sennheiser EW-DX",        category: "Audio",   price: 110,  max: 16  },

  // — Pagina 3 —
  led15:  { name: "LED Wall P1.5 Indoor HD (mq)",     category: "LED",     price: 140,  max: 100 },
  led39:  { name: "LED Wall P3.9 Outdoor (mq)",       category: "LED",     price: 110,  max: 150 },
  proc:   { name: "Processore Brompton Tessera SX40", category: "LED",     price: 280,  max: 2   },
  monu:   { name: "Multiviewer 4K 16ch",              category: "Regia",   price: 180,  max: 2   },
  kvm:    { name: "Sistema KVM-over-IP Regia",        category: "Regia",   price: 220,  max: 2   },
  intcom: { name: "Intercom Riedell Bolero Wireless", category: "Audio",   price: 320,  max: 1   },
  mixaud: { name: "Mixer Audio Yamaha QL5",           category: "Audio",   price: 260,  max: 2   },
  evs:    { name: "Server EVS XT-VIA Slow-Motion",    category: "Regia",   price: 900,  max: 1   },

  // — Pagina 4 —
  jib:    { name: "Crane Jib 9m Motorizzato",         category: "Camere",  price: 350,  max: 2   },
  steady: { name: "Steadicam M2 Operatore",           category: "Camere",  price: 420,  max: 2   },
  dolly:  { name: "Dolly Track 12m + Pedana",         category: "Camere",  price: 180,  max: 3   },
  gimbal: { name: "Gimbal DJI Ronin 4D",              category: "Camere",  price: 240,  max: 3   },
  drone:  { name: "Drone Cinema Inspire 3",           category: "Camere",  price: 680,  max: 2   },
  anam:   { name: "Set Anamorfiche Atlas Orion",      category: "Ottiche", price: 520,  max: 2   },
  speed:  { name: "Ottiche Zeiss Supreme Prime",      category: "Ottiche", price: 600,  max: 2   },
  skype:  { name: "TriCaster TC1 8K-Ready",           category: "Mixer",   price: 380,  max: 1   },

  // — Pagina 5 —
  ptz:    { name: "PTZ 4K Sony BRC-X1000",            category: "Camere",  price: 130,  max: 8   },
  fiber:  { name: "Kit Fibra Ottica 1km SMPTE",       category: "Regia",   price: 90,   max: 10  },
  encod:  { name: "Encoder Streaming Haivision",      category: "Regia",   price: 200,  max: 4   },
  tally:  { name: "Sistema Tally Wireless Multicam",  category: "Regia",   price: 70,   max: 2   },
  speaker:{ name: "Line Array L-Acoustics K2",        category: "Audio",   price: 180,  max: 24  },
  monitor:{ name: "Wedge Monitor d&b M4",             category: "Audio",   price: 60,   max: 12  },
  follow: { name: "Follow Spot Robert Juliat",        category: "LED",     price: 150,  max: 4   },
  mover:  { name: "Testa Mobile Beam Robe BMFL",      category: "LED",     price: 95,   max: 24  },

  // — Sala Posa (pacchetti studio) —
  salaBase:   { name: "Sala Posa - Pacchetto Base",   category: "Sala Posa", price: 350,  max: 1 },
  salaPro:    { name: "Sala Posa - Pacchetto Pro",    category: "Sala Posa", price: 600,  max: 1 },
  salaFull:   { name: "Sala Posa - Full Production",  category: "Sala Posa", price: 1000, max: 1 },
  salaCustom: { name: "Sala Posa - Configurazione Personalizzata", category: "Sala Posa", price: 0, max: 1 },
};

export const INVENTORY: Record<string, number> = Object.fromEntries(
  Object.entries(CATALOG).map(([k, v]) => [k, v.max]),
);

export function computeTotalPrice(items: Record<string, number>): number {
  let tot = 0;
  for (const [id, qty] of Object.entries(items)) {
    const entry = CATALOG[id];
    if (entry) tot += entry.price * qty;
  }
  return tot;
}
