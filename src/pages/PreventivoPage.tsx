import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { Header } from "@/components/Header";
import { Contact } from "@/components/Contact";
import { Watermark } from "@/components/Watermark";
import { INVENTORY, quoteStore, useQuote, CATALOG } from "@/lib/quoteStore";





export default function PreventivoPage() {
  const quote = useQuote();
  const rows = Object.entries(quote.items)
    .map(([id, qty]) => ({ id, qty, ...CATALOG[id] }))
    .filter((r) => r.name);

  const dailySubtotal = useMemo(
    () => rows.reduce((acc, r) => acc + r.price * r.qty, 0),
    [rows],
  );

  const [days, setDays] = useState(1);

  // Multi-day pricing: day 1 full, every day after at 50%.
  const multiplier = days <= 1 ? 1 : 1 + (days - 1) * 0.5;
  const total = Math.round(dailySubtotal * multiplier);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    brief: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [duplicate, setDuplicate] = useState(false);
  const [lastSig, setLastSig] = useState<string | null>(null);

  const currentSig = useMemo(() => {
    const itemsKey = Object.entries(quote.items)
      .map(([id, q]) => `${id}:${q}`)
      .sort()
      .join("|");
    return `${itemsKey}::${days}::${form.brief.trim()}`;
  }, [quote.items, days, form.brief]);

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const valid =
    form.name.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.phone.trim().length > 5 &&
    form.eventType.trim().length > 0 &&
    form.brief.trim().length > 5;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || sending) return;

    if (lastSig && lastSig === currentSig) {
      setDuplicate(true);
      setSent(false);
      return;
    }

    const brand = {
      bg: "#0a0a0a",
      card: "#141414",
      cardAlt: "#1c1c1c",
      border: "#2a2a2a",
      text: "#f5f5f5",
      muted: "#9a9a9a",
      accent: "#ff2d2d",
    };

    const subtotalMultiDay = Math.round(dailySubtotal * multiplier);
    const discountAmount = days > 1 ? Math.round(dailySubtotal * days - subtotalMultiDay) : 0;

    const productRowsHtml = rows.length
      ? rows
          .map((r) => {
            const itemTotal = Math.round(r.qty * r.price * multiplier);
            const priceCell = r.price === 0 ? "Su richiesta" : `€${r.price.toLocaleString("it-IT")}`;
            const totalCell = r.price === 0 ? "Su richiesta" : `€${itemTotal.toLocaleString("it-IT")}`;
            return `
              <tr>
                <td style="padding:14px 16px;border-bottom:1px solid ${brand.border};color:${brand.text};font-size:14px;font-weight:600;">${r.name}<div style="font-size:11px;color:${brand.muted};font-weight:400;margin-top:2px;text-transform:uppercase;letter-spacing:1px;">${r.category}</div></td>
                <td style="padding:14px 16px;border-bottom:1px solid ${brand.border};color:${brand.text};font-size:14px;text-align:center;font-variant-numeric:tabular-nums;">${r.qty}</td>
                <td style="padding:14px 16px;border-bottom:1px solid ${brand.border};color:${brand.text};font-size:14px;text-align:right;font-variant-numeric:tabular-nums;">${priceCell}</td>
                <td style="padding:14px 16px;border-bottom:1px solid ${brand.border};color:${brand.text};font-size:14px;text-align:right;font-weight:700;font-variant-numeric:tabular-nums;">${totalCell}</td>
              </tr>`;
          })
          .join("")
      : `<tr><td colspan="4" style="padding:24px;text-align:center;color:${brand.muted};font-style:italic;">Nessun articolo selezionato dal catalogo</td></tr>`;

    const productsListHtml = `
<div style="background:${brand.bg};padding:32px 16px;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background:${brand.card};border-radius:16px;overflow:hidden;border:1px solid ${brand.border};">
    <tr>
      <td style="padding:36px 32px 24px;text-align:center;background:linear-gradient(180deg,#161616 0%,${brand.card} 100%);border-bottom:1px solid ${brand.border};">
        <div style="text-align:center;margin-bottom:24px;">
          <img src="https://i.ibb.co/SwLhPyBd/logo-asa-no-bg.png" alt="ASA Audiovisivi" width="220" style="display:inline-block;max-width:100%;height:auto;border:0;" />
        </div>
        <div style="margin-top:18px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${brand.text};font-weight:700;">Nuova Richiesta</div>
        <h1 style="margin:8px 0 0;font-size:22px;font-weight:800;color:${brand.text};line-height:1.3;">Riepilogo Richiesta Noleggio Attrezzatura</h1>
      </td>
    </tr>

    <tr>
      <td style="padding:28px 32px 8px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${brand.muted};font-weight:700;margin-bottom:12px;">· Attrezzatura richiesta</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background:${brand.cardAlt};border-radius:12px;overflow:hidden;border:1px solid ${brand.border};">
          <thead>
            <tr style="background:#202020;">
              <th align="left" style="padding:12px 16px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:${brand.muted};font-weight:700;">Strumento</th>
              <th align="center" style="padding:12px 16px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:${brand.muted};font-weight:700;">Q.tà</th>
              <th align="right" style="padding:12px 16px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:${brand.muted};font-weight:700;">€ / Giorno</th>
              <th align="right" style="padding:12px 16px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:${brand.muted};font-weight:700;">Totale</th>
            </tr>
          </thead>
          <tbody>${productRowsHtml}</tbody>
        </table>
      </td>
    </tr>

    <tr>
      <td style="padding:20px 32px 8px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:${brand.cardAlt};border:1px solid ${brand.border};border-radius:12px;">
          <tr>
            <td style="padding:18px 20px;border-bottom:1px solid ${brand.border};">
              <span style="font-size:12px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Giorni di noleggio</span>
              <span style="float:right;font-size:16px;color:${brand.text};font-weight:700;font-variant-numeric:tabular-nums;">${days}</span>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 20px;border-bottom:1px solid ${brand.border};">
              <span style="font-size:12px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Subtotale giornaliero</span>
              <span style="float:right;font-size:14px;color:${brand.text};font-variant-numeric:tabular-nums;">€${dailySubtotal.toLocaleString("it-IT")}</span>
            </td>
          </tr>
          ${days > 1 ? `
          <tr>
            <td style="padding:14px 20px;border-bottom:1px solid ${brand.border};">
              <span style="font-size:12px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Sconto multi-giorno (-50% dal 2° g.)</span>
              <span style="float:right;font-size:14px;color:#4ade80;font-variant-numeric:tabular-nums;">− €${discountAmount.toLocaleString("it-IT")}</span>
            </td>
          </tr>` : ""}
          <tr>
            <td style="padding:22px 20px;background:#0f0f0f;border-radius:0 0 12px 12px;">
              <span style="font-size:13px;color:${brand.text};text-transform:uppercase;letter-spacing:2px;font-weight:700;">Totale finale</span>
              <span style="float:right;font-size:26px;color:${brand.accent};font-weight:900;font-variant-numeric:tabular-nums;text-shadow:0 0 12px rgba(255,45,45,0.4);">€${total.toLocaleString("it-IT")}</span>
              <div style="clear:both;margin-top:6px;font-size:10px;color:${brand.muted};letter-spacing:1px;text-transform:uppercase;">IVA esclusa · crew a parte</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <tr>
      <td style="padding:20px 32px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${brand.muted};font-weight:700;margin-bottom:12px;">· Dati cliente & brief</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:${brand.cardAlt};border:1px solid ${brand.border};border-radius:12px;">
          <tr><td style="padding:14px 20px;border-bottom:1px solid ${brand.border};"><span style="font-size:11px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Nome</span><div style="color:${brand.text};font-size:15px;font-weight:600;margin-top:2px;">${form.name}</div></td></tr>
          <tr><td style="padding:14px 20px;border-bottom:1px solid ${brand.border};"><span style="font-size:11px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Telefono</span><div style="color:${brand.text};font-size:15px;font-weight:600;margin-top:2px;">${form.phone}</div></td></tr>
          <tr><td style="padding:14px 20px;border-bottom:1px solid ${brand.border};"><span style="font-size:11px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Email</span><div style="color:${brand.text};font-size:15px;font-weight:600;margin-top:2px;">${form.email}</div></td></tr>
          <tr><td style="padding:14px 20px;border-bottom:1px solid ${brand.border};"><span style="font-size:11px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Tipologia evento</span><div style="color:${brand.text};font-size:15px;font-weight:600;margin-top:2px;">${form.eventType || "(non specificato)"}</div></td></tr>
          <tr><td style="padding:14px 20px;"><span style="font-size:11px;color:${brand.muted};text-transform:uppercase;letter-spacing:1.5px;">Note / Brief</span><div style="color:${brand.text};font-size:14px;line-height:1.6;margin-top:6px;white-space:pre-wrap;">${(form.brief.trim() || "(nessuna nota)").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</div></td></tr>
        </table>
      </td>
    </tr>

    <tr>
      <td style="padding:24px 32px 32px;text-align:center;border-top:1px solid ${brand.border};">
        <div style="font-size:11px;color:${brand.muted};line-height:1.7;letter-spacing:0.3px;">
          ASA Audiovisivi srl &nbsp;·&nbsp; Via Cimarosa 77, Casalecchio di Reno (BO)<br/>
          <a href="mailto:info@asaaudiovisivi.it" style="color:${brand.accent};text-decoration:none;font-weight:600;">info@asaaudiovisivi.it</a>
        </div>
      </td>
    </tr>
  </table>
</div>`.trim();

    setSending(true);
    setErrorMsg(null);
    try {
      await emailjs.send(
        "service_s9aw9my",
        "template_xkcrfk8",
        {
          client_name: form.name,
          client_phone: form.phone,
          client_email: form.email,
          products_list: productsListHtml,
        },

        { publicKey: "burP61CH7RkA4l39i" },
      );
      setLastSig(currentSig);
      setDuplicate(false);
      setSent(true);
    } catch (error) {
      window.alert("Errore EmailJS: " + JSON.stringify(error));
      console.error("EmailJS error", error);
      setErrorMsg("Invio non riuscito. Riprova tra qualche istante o contattaci a info@asaaudiovisivi.it");
    } finally {
      setSending(false);
    }
  };


  return (
    <main className="bg-background text-foreground min-h-screen">
      <Header />

      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">· Preventivo</p>
            <h1
              className="font-black text-foreground leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              Componi la tua <span className="text-primary">richiesta.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground text-base md:text-lg">
              Revisiona gli articoli aggiunti, compila il brief: ti rispondiamo entro 24h
              con configurazione tecnica, crew e timeline.
            </p>
          </div>

          <div className="mb-16">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-lg font-bold uppercase tracking-widest text-foreground">
                · 01 / Revisione articoli
              </h2>
              <Link
                to="/"
                className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Torna al catalogo
              </Link>
            </div>

            {rows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card/40 py-16 text-center">
                <p className="text-muted-foreground mb-5">
                  Non hai ancora aggiunto articoli al preventivo.
                </p>
                <a
                  href="/#noleggio"
                  className="btn-tally inline-block rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-wider"
                >
                  Sfoglia il catalogo
                </a>
              </div>
            ) : (
              <div className="rounded-xl border border-border overflow-hidden bg-card">
                <div className="hidden md:grid grid-cols-12 px-6 py-4 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-b border-border bg-surface">
                  <div className="col-span-5">Articolo</div>
                  <div className="col-span-2">Categoria</div>
                  <div className="col-span-1 text-right">Q.tà</div>
                  <div className="col-span-2 text-right">Prezzo / Giorno</div>
                  <div className="col-span-1 text-right">Subt.</div>
                  <div className="col-span-1 text-right">—</div>
                </div>

                {rows.map((r) => {
                  const max = INVENTORY[r.id] ?? 99;
                  return (
                    <div
                      key={r.id}
                      className="rental-row grid grid-cols-12 items-center gap-3 px-4 md:px-6 py-4 border-b border-border last:border-b-0"
                    >
                      <div className="col-span-12 md:col-span-5">
                        <div className="text-sm md:text-base font-semibold text-foreground">{r.name}</div>
                        {r.category !== "Sala Posa" && (
                          <div className="text-xs text-muted-foreground mt-0.5">max {max} disp.</div>
                        )}
                      </div>
                      <div className="col-span-6 md:col-span-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground border border-border px-2 py-1 rounded">
                          {r.category}
                        </span>
                      </div>
                      <div className="col-span-3 md:col-span-1 text-right">
                        {r.category === "Sala Posa" ? null : (
                          <div className="inline-flex items-center gap-1 border border-border rounded-md">
                            <button
                              onClick={() => quoteStore.set(r.id, r.qty - 1)}
                              className="h-7 w-7 text-base font-bold text-muted-foreground hover:text-primary transition-colors"
                              aria-label="Diminuisci"
                            >−</button>
                            <span className="min-w-[1.5rem] text-center text-sm font-bold tabular-nums">{r.qty}</span>
                            <button
                              onClick={() => quoteStore.set(r.id, Math.min(max, r.qty + 1))}
                              disabled={r.qty >= max}
                              className="h-7 w-7 text-base font-bold text-muted-foreground hover:text-primary transition-colors disabled:opacity-30 disabled:hover:text-muted-foreground"
                              aria-label="Aumenta"
                            >+</button>
                          </div>
                        )}
                      </div>
                      <div className="col-span-6 md:col-span-2 text-right">
                        <div className="text-sm md:text-base font-bold tabular-nums text-foreground">
                          {r.price === 0 ? "Su richiesta" : `€${r.price.toLocaleString("it-IT")}`}
                        </div>
                        <div className="text-[10px] font-mono uppercase text-muted-foreground tracking-widest">/ giorno</div>
                      </div>
                      <div className="col-span-3 md:col-span-1 text-right">
                        <div className="text-sm font-black tabular-nums text-foreground">
                          {r.price === 0 ? "—" : `€${(r.price * r.qty).toLocaleString("it-IT")}`}
                        </div>
                      </div>
                      <div className="col-span-12 md:col-span-1 flex md:justify-end">
                        <button
                          onClick={() => quoteStore.remove(r.id)}
                          className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors px-2 py-1"
                          aria-label="Rimuovi"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })}

                <div className="px-6 py-5 bg-surface flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <label
                        htmlFor="rental-days"
                        className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground"
                      >
                        Giorni di noleggio
                      </label>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDays((d) => Math.max(1, d - 1))}
                          aria-label="Diminuisci giorni"
                          className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-primary bg-transparent text-primary text-sm font-bold hover:bg-primary/10 transition-colors"
                        >−</button>
                        <input
                          id="rental-days"
                          type="number"
                          min={1}
                          max={365}
                          value={days}
                          onChange={(e) => {
                            const n = parseInt(e.target.value, 10);
                            setDays(Number.isFinite(n) && n >= 1 ? Math.min(365, n) : 1);
                          }}
                          className="no-spin w-14 bg-transparent text-center text-base font-black tabular-nums text-foreground focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setDays((d) => Math.min(365, d + 1))}
                          aria-label="Aumenta giorni"
                          className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-primary bg-transparent text-primary text-sm font-bold hover:bg-primary/10 transition-colors"
                        >+</button>
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground font-mono">
                      * Sconti progressivi su noleggi {">"} 1 giorno · iva esclusa · crew tecnica a parte.
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
                      Totale indicativo {days > 1 && "· -50% dal 2° giorno"}
                    </div>
                    <div className="text-2xl md:text-3xl font-black tabular-nums text-foreground">
                      €{total.toLocaleString("it-IT")}
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground tabular-nums">
                      €{dailySubtotal.toLocaleString("it-IT")}/g × 1g{days > 1 && ` + €${Math.round(dailySubtotal / 2).toLocaleString("it-IT")}/g × ${days - 1}g`}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-lg font-bold uppercase tracking-widest text-foreground mb-5">
              · 02 / Dati cliente e brief
            </h2>

            <form
              onSubmit={submit}
              className="bg-card border border-border rounded-xl p-7 md:p-10 grid md:grid-cols-2 gap-5"
            >
              <Field
                label="Nome / Azienda *"
                placeholder="Mario Rossi · Productions"
                value={form.name}
                onChange={onChange("name")}
                required
              />
              <Field
                label="Telefono *"
                type="tel"
                placeholder="+39 333 1234567"
                value={form.phone}
                onChange={onChange("phone")}
                required
              />
              <Field
                label="Email *"
                type="email"
                placeholder="mario@productions.it"
                value={form.email}
                onChange={onChange("email")}
                required
              />
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
                  Tipo di evento *
                </label>
                <select
                  value={form.eventType}
                  onChange={onChange("eventType")}
                  required
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Seleziona…</option>
                  <option value="Concerto / Live music">Concerto / Live music</option>
                  <option value="Evento aziendale / Corporate">Evento aziendale / Corporate</option>
                  <option value="Broadcast televisivo">Broadcast televisivo</option>
                  <option value="Sport / Stadio">Sport / Stadio</option>
                  <option value="Streaming / Webcast">Streaming / Webcast</option>
                  <option value="Teatro / Cultura">Teatro / Cultura</option>
                  <option value="Altro">Altro</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
                  Brief *
                </label>
                {quote.items.salaCustom ? (
                  <div className="mb-3 rounded-md border border-primary/40 bg-primary/5 px-4 py-3 text-xs md:text-sm text-foreground">
                    <span className="font-semibold text-primary">Sala Posa selezionata.</span>{" "}
                    Specifica nel brief le tue esigenze di attrezzatura (telecamere, ottiche, luci, regia, crew) per ricevere un preventivo su misura.
                  </div>
                ) : null}
                <textarea
                  rows={6}
                  required
                  value={form.brief}
                  onChange={onChange("brief")}
                  placeholder={quote.items.salaCustom
                    ? "Data, durata, tipo di produzione (foto/video/podcast/live), attrezzatura richiesta (camere, ottiche, luci extra, regia ATEM), crew necessaria…"
                    : "Date, location, numero camere, durata, esigenze tecniche, audience attesa…"}
                  className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="md:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                <p className="text-[11px] font-mono text-muted-foreground">
                  La richiesta sarà inviata a <span className="text-foreground">info@asaaudiovisivi.it</span>
                </p>
                <button
                  type="submit"
                  disabled={!valid || sending}
                  className="text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-md border border-primary bg-transparent text-primary hover:bg-primary/10 transition-colors shadow-none disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {sending ? "Invio in corso…" : "Invia richiesta preventivo"}
                </button>
              </div>

              {sent && (
                <div
                  className="md:col-span-2 mt-2 rounded-lg border px-5 py-4 flex items-start gap-3 animate-fade-up"
                  style={{
                    background: "rgba(134, 239, 172, 0.12)",
                    borderColor: "rgba(74, 222, 128, 0.45)",
                    color: "#dcfce7",
                  }}
                >
                  <span
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full font-black text-base shrink-0"
                    style={{ background: "#22c55e", color: "#052e16" }}
                    aria-hidden="true"
                  >✓</span>
                  <div>
                    <p className="text-sm md:text-base font-bold" style={{ color: "#f0fdf4" }}>
                      Richiesta inviata con successo!
                    </p>
                    <p className="text-[12px] mt-0.5" style={{ color: "rgba(220, 252, 231, 0.85)" }}>
                      Controlla la tua casella di posta, ti abbiamo inviato un riepilogo.
                    </p>
                  </div>
                </div>
              )}

              {errorMsg && !sent && (
                <div
                  className="md:col-span-2 mt-2 rounded-lg border px-5 py-4 flex items-center gap-3 animate-fade-up"
                  style={{
                    background: "rgba(239, 68, 68, 0.12)",
                    borderColor: "rgba(239, 68, 68, 0.45)",
                  }}
                >
                  <span
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full font-black text-base shrink-0"
                    style={{ background: "#ef4444", color: "#fff" }}
                    aria-hidden="true"
                  >!</span>
                  <p className="text-sm font-semibold text-foreground">{errorMsg}</p>
                </div>
              )}

              {duplicate && (
                <div
                  className="md:col-span-2 mt-2 rounded-lg border px-5 py-4 flex items-center gap-3 animate-fade-up"
                  style={{
                    background: "rgba(239, 68, 68, 0.95)",
                    borderColor: "rgba(127, 29, 29, 0.9)",
                    color: "#1a0606",
                  }}
                >
                  <span
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full font-black text-base shrink-0"
                    style={{ background: "#fff", color: "#991b1b" }}
                    aria-hidden="true"
                  >!</span>
                  <p className="text-sm md:text-base font-bold" style={{ color: "#1a0606" }}>
                    Hai già inviato questo preventivo.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Contact />
      <Watermark />
    </main>
  );
}


function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">
        {label}
      </label>
      <input
        {...props}
        className="w-full bg-background border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}
