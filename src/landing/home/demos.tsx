"use client";

// The three live demos of the home page: the same engine, a screen of its own for each buying decision.
// Base is what tone sells today; perfume and the charger show the next categories. Every store, line, product
// and device here is invented (the footer says so). A shade is a name, never painted: no colour of skin anywhere.
import { useState, type CSSProperties, type ReactNode } from "react";
import { SHADES, StoreBar } from "./parts";

/* ------------------------------------------------------------------ the shared shell */

function Shell({ where, product, meta, cta, children }: { where: string; product: string; meta: string; cta: string; children: ReactNode }) {
  return (
    <div className="ui dm">
      <StoreBar where={where} />
      <div className="dm__product">
        <div>
          <p className="dm__name">{product}</p>
          <p className="dm__meta">{meta}</p>
        </div>
        <span className="dm__cta" aria-hidden="true">
          {cta}
          <small>por tone</small>
        </span>
      </div>
      <div className="dm__body">{children}</div>
    </div>
  );
}

function Choice({ on, onPick, children, wide }: { on: boolean; onPick: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <button type="button" className={`dm-choice${wide ? " dm-choice--wide" : ""}`} aria-pressed={on} onClick={onPick}>
      {children}
    </button>
  );
}

function Ask({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="dm-ask" role="group" aria-label={label}>
      <p className="dm-ask__q" aria-hidden="true">
        {label}
      </p>
      {children}
    </div>
  );
}

function Check({ state }: { state: "ok" | "warn" | "no" }) {
  return (
    <span className={`dm-mark dm-mark--${state}`} aria-hidden="true">
      <svg viewBox="0 0 16 16">{state === "ok" ? <path d="m4 8.4 2.6 2.6L12 5.4" /> : state === "warn" ? <path d="M8 4.5v4.2M8 11.4v.1" /> : <path d="m5 5 6 6m0-6-6 6" />}</svg>
    </span>
  );
}

/* ------------------------------------------------------------------ 1. base: the shade from the base she already uses */

const REFS = [
  { brand: "Brisa Matte", shades: ["110", "120", "210", "220", "230", "310", "320", "330"] },
  { brand: "Aurora Cobertura", shades: ["1", "2", "3", "4", "5", "6", "7", "8"] },
  { brand: "Sol Sérum", shades: ["C1", "C2", "M1", "M2", "M3", "E1", "E2", "E3"] },
];
const FITS = ["Clara", "Na medida", "Escura"];

export function ShadeDemo() {
  const [ref, setRef] = useState(0);
  const [shade, setShade] = useState(3);
  const [fit, setFit] = useState(1);

  const { brand, shades } = REFS[ref];
  const mine = `${brand} ${shades[shade]}`;
  const step = fit === 0 ? 1 : fit === 2 ? -1 : 0;
  const wanted = shade + step;
  const edge = wanted < 0 || wanted > SHADES.length - 1;
  const pick = Math.min(Math.max(wanted, 0), SHADES.length - 1);
  const alt = pick + (step === 0 ? -1 : step);
  const altShade = alt >= 0 && alt < SHADES.length ? SHADES[alt] : null;

  const confidence = edge ? "Confiança baixa" : fit === 1 ? "Confiança alta" : "Confiança média";
  const why = edge
    ? `A Segunda Pele não tem tom ${step > 0 ? "mais escuro" : "mais claro"} que ${SHADES[pick]}. A tone avisa em vez de chutar.`
    : fit === 1
      ? `O mais perto da sua ${mine}, com o mesmo subtom neutro.`
      : `A ${mine} fica ${fit === 0 ? "clara" : "escura"} em você, então a tone indica um tom ${step > 0 ? "mais escuro" : "mais claro"} na linha.`;

  const change = (fn: () => void) => () => fn();

  return (
    <Shell where="LUME · Base Segunda Pele" product="Base Segunda Pele" meta="Acabamento natural · 30 ml · 8 tons" cta="Descubra seu tom">
      <div className="dm__ask">
        <Ask label="Qual base você já usa?">
          <div className="dm-row">
            {REFS.map((r, i) => (
              <Choice key={r.brand} on={i === ref} onPick={change(() => setRef(i))}>
                {r.brand}
              </Choice>
            ))}
          </div>
        </Ask>
        <Ask label={`Em qual tom da ${brand}?`}>
          <div className="dm-grid dm-grid--4">
            {shades.map((s, i) => (
              <Choice key={s} on={i === shade} onPick={change(() => setShade(i))}>
                <span className="dm-mono">{s}</span>
              </Choice>
            ))}
          </div>
        </Ask>
        <Ask label="Como ela fica em você?">
          <div className="dm-seg">
            {FITS.map((f, i) => (
              <Choice key={f} on={i === fit} onPick={change(() => setFit(i))}>
                {f}
              </Choice>
            ))}
          </div>
        </Ask>
      </div>
      <div className="dm__answer" aria-live="polite">
        <p className="dm-answer__label">Seu tom na Segunda Pele</p>
        <p className="dm-big" key={SHADES[pick]}>
          {SHADES[pick]}
        </p>
        <span className={`tw-chip${edge ? " tw-chip--muted" : ""}`}>{confidence}</span>
        <p className="dm-why" key={why}>
          {why}
        </p>
        <div className="dm-ladder" aria-hidden="true" style={{ "--n": SHADES.length, "--mine": shade, "--pick": pick } as CSSProperties}>
          <span className="dm-ladder__mine">sua base</span>
          <div className="dm-ladder__row">
            {SHADES.map((s, i) => (
              <span key={s} className={i === pick ? "is-pick" : undefined}>
                {s}
              </span>
            ))}
          </div>
        </div>
        {altShade && !edge ? (
          <p className="dm-alt">
            Também pode servir: <b>{altShade}</b>
          </p>
        ) : null}
        <span className="tw-buy dm-cart">Adicionar {SHADES[pick]} ao carrinho</span>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ 2. perfume: the scent from the notes she likes */

const FAMILIES = [
  { id: "cit", name: "Cítrico", notes: "Bergamota · Limão" },
  { id: "flo", name: "Floral", notes: "Jasmim · Rosa" },
  { id: "ama", name: "Amadeirado", notes: "Sândalo · Cedro" },
  { id: "ado", name: "Adocicado", notes: "Baunilha · Caramelo" },
] as const;
type Family = (typeof FAMILIES)[number]["id"];
const INTENSITY = ["Suave", "Moderada", "Marcante"];

const SCENTS: { name: string; int: number; fam: Record<Family, number>; notes: [string, string, string] }[] = [
  { name: "Água de Bergamota", int: 0, fam: { cit: 0.92, flo: 0.3, ama: 0.2, ado: 0.06 }, notes: ["Bergamota", "Limão-siciliano", "Néroli"] },
  { name: "Cítrico Solar", int: 1, fam: { cit: 0.86, flo: 0.16, ama: 0.42, ado: 0.1 }, notes: ["Laranja", "Gengibre", "Vetiver"] },
  { name: "Cedro e Sal", int: 2, fam: { cit: 0.34, flo: 0.1, ama: 0.92, ado: 0.12 }, notes: ["Cedro", "Sal marinho", "Pimenta-rosa"] },
  { name: "Jasmim Noturno", int: 2, fam: { cit: 0.06, flo: 0.9, ama: 0.26, ado: 0.46 }, notes: ["Jasmim", "Âmbar", "Almíscar"] },
  { name: "Rosa Clara", int: 0, fam: { cit: 0.3, flo: 0.86, ama: 0.1, ado: 0.16 }, notes: ["Rosa", "Peônia", "Pera"] },
  { name: "Baunilha Tostada", int: 2, fam: { cit: 0.05, flo: 0.1, ama: 0.5, ado: 0.92 }, notes: ["Baunilha", "Caramelo", "Fava-tonka"] },
  { name: "Sândalo Leve", int: 0, fam: { cit: 0.1, flo: 0.3, ama: 0.82, ado: 0.24 }, notes: ["Sândalo", "Íris", "Almíscar"] },
  { name: "Flor de Laranjeira", int: 1, fam: { cit: 0.62, flo: 0.66, ama: 0.1, ado: 0.2 }, notes: ["Flor de laranjeira", "Bergamota", "Mel"] },
  { name: "Âmbar e Figo", int: 1, fam: { cit: 0.1, flo: 0.2, ama: 0.6, ado: 0.72 }, notes: ["Figo", "Âmbar", "Cedro"] },
];

function rank(picked: Family[], int: number) {
  return SCENTS.map((s) => {
    const fit = picked.reduce((sum, f) => sum + s.fam[f], 0) / picked.length;
    const gap = Math.abs(s.int - int);
    return { s, score: fit + (gap === 0 ? 0.35 : gap === 1 ? 0.1 : 0) };
  }).sort((a, b) => b.score - a.score);
}

export function ScentDemo() {
  const [picked, setPicked] = useState<Family[]>(["cit"]);
  const [int, setInt] = useState(1);

  const toggle = (f: Family) =>
    setPicked((now) => (now.includes(f) ? (now.length > 1 ? now.filter((x) => x !== f) : now) : [...now, f]));

  const [best, next] = rank(picked, int);
  const scent = best.s;
  const top = FAMILIES.reduce((a, b) => (scent.fam[a.id] >= scent.fam[b.id] ? a : b));
  const why =
    scent.int === int
      ? `${scent.notes[0]} e ${scent.notes[1].toLowerCase()}, perto das notas que você marcou, na intensidade que você pediu.`
      : `${scent.notes[0]} e ${scent.notes[1].toLowerCase()}, perto das notas que você marcou. É um pouco ${scent.int < int ? "mais suave" : "mais marcante"} do que você pediu.`;

  return (
    <Shell where="Casa Nota · Perfumes" product="Coleção Casa Nota" meta="9 perfumes · eau de parfum · 50 ml" cta="Encontre seu perfume">
      <div className="dm__ask">
        <Ask label="Quais aromas você gosta?">
          <div className="dm-grid dm-grid--2">
            {FAMILIES.map((f) => (
              <Choice key={f.id} wide on={picked.includes(f.id)} onPick={() => toggle(f.id)}>
                <b>{f.name}</b>
                <small>{f.notes}</small>
              </Choice>
            ))}
          </div>
        </Ask>
        <Ask label="Qual intensidade você prefere?">
          <div className="dm-seg">
            {INTENSITY.map((label, i) => (
              <Choice key={label} on={i === int} onPick={() => setInt(i)}>
                {label}
              </Choice>
            ))}
          </div>
        </Ask>
      </div>
      <div className="dm__answer" aria-live="polite">
        <p className="dm-answer__label">Seu perfume na Casa Nota</p>
        <p className="dm-big dm-big--name" key={scent.name}>
          {scent.name}
        </p>
        <span className="tw-chip">
          {top.name} · {INTENSITY[scent.int]}
        </span>
        <p className="dm-why" key={why}>
          {why}
        </p>
        <ul className="dm-profile" aria-label={`Perfil olfativo de ${scent.name}`}>
          {FAMILIES.map((f) => (
            <li key={f.id} className={picked.includes(f.id) ? "is-yours" : undefined}>
              <span>{f.name}</span>
              <span className="dm-profile__track">
                <i style={{ transform: `scaleX(${scent.fam[f.id]})` }} />
              </span>
            </li>
          ))}
        </ul>
        <ul className="dm-notes" aria-label="Notas">
          {scent.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="dm-alt">
          Também combina: <b>{next.s.name}</b>
        </p>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ 3. electronics: will this charger work */

const CHARGER = 65;
const DEVICES = [
  { name: "Corvo 13", year: "2024", usbc: true, pd: true, need: 45 },
  { name: "Corvo 15 Pro", year: "2023", usbc: true, pd: true, need: 96 },
  { name: "Trama 14", year: "2024", usbc: true, pd: true, need: 65 },
  { name: "Brasa G16", year: "2023", usbc: false, pd: false, need: 230 },
  { name: "Pilar 11", year: "2022", usbc: true, pd: true, need: 30 },
];

export function CompatDemo() {
  const [dev, setDev] = useState(1);
  const d = DEVICES[dev];
  const fits = d.usbc && d.pd;
  const enough = CHARGER >= d.need;
  const verdict = !fits ? "no" : enough ? "ok" : "warn";
  const title = verdict === "ok" ? "Compatível com seu notebook" : verdict === "warn" ? "Serve, mas carrega devagar" : "Não serve no seu notebook";
  const why =
    verdict === "ok"
      ? `O ${d.name} pede ${d.need} W por USB-C, e este carregador entrega até ${CHARGER} W.`
      : verdict === "warn"
        ? `O ${d.name} pede ${d.need} W. Com ${CHARGER} W ele carrega, mas devagar, e pode descarregar em uso pesado.`
        : `O ${d.name} carrega por um conector próprio, de ${d.need} W. Nenhum carregador USB-C serve nele.`;
  const instead =
    verdict === "warn" ? "Carregador USB-C 100 W, nesta loja" : verdict === "no" ? `Fonte original do ${d.name}, de ${d.need} W` : null;
  const scale = Math.max(100, d.need);

  return (
    <Shell where="Ponto Fio · Carregadores" product="Carregador USB-C 65 W" meta="USB Power Delivery · cabo de 2 m" cta="Verifique a compatibilidade">
      <div className="dm__ask">
        <Ask label="Qual é o seu notebook?">
          <div className="dm-list">
            {DEVICES.map((x, i) => (
              <Choice key={x.name} wide on={i === dev} onPick={() => setDev(i)}>
                <b>{x.name}</b>
                <small>
                  {x.year} · {x.usbc ? "USB-C" : "conector próprio"}
                </small>
              </Choice>
            ))}
          </div>
        </Ask>
      </div>
      <div className="dm__answer" aria-live="polite">
        <p className={`dm-verdict dm-verdict--${verdict}`} key={title}>
          <Check state={verdict} />
          {title}
        </p>
        <p className="dm-why" key={why}>
          {why}
        </p>
        <ul className="dm-checks" key={d.name}>
          <li>
            <Check state={d.usbc ? "ok" : "no"} />
            <span>Conector</span>
            <b>{d.usbc ? "USB-C" : "Próprio"}</b>
          </li>
          <li>
            <Check state={d.pd ? "ok" : "no"} />
            <span>Protocolo</span>
            <b>{d.pd ? "Power Delivery" : "Fora do padrão"}</b>
          </li>
          <li>
            <Check state={!fits ? "no" : enough ? "ok" : "warn"} />
            <span>Potência</span>
            <b>
              {CHARGER} W de {d.need} W
            </b>
          </li>
        </ul>
        <div className="dm-power" aria-hidden="true" style={{ "--give": CHARGER / scale, "--need": d.need / scale } as CSSProperties}>
          <span className="dm-power__track">
            <i className={`dm-power__fill dm-power__fill--${verdict}`} />
          </span>
          <span className="dm-power__need">
            <i />
          </span>
          <span className="dm-power__legend">
            <span>Carregador: {CHARGER} W</span>
            <span>Notebook pede: {d.need} W</span>
          </span>
        </div>
        {instead ? (
          <p className="dm-alt">
            O que serve: <b>{instead}</b>
          </p>
        ) : null}
      </div>
    </Shell>
  );
}
