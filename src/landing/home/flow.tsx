"use client";

// The home page's explaining components, in the order a store owner asks: what the shopper goes through (the
// hero's flow), what tone puts on the product page (the anatomy), and the screen it builds for each decision (the
// example tabs). Stores, lines and products are invented (the footer says so); a shade is a name, never painted.
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { AnchorStep, ProductPage, ResultStep, StoreBar } from "./parts";
import { CompatDemo, ScentDemo, ShadeDemo } from "./demos";

const REDUCED = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ the hero: the shopper's flow, played in a loop */

const FLOW = [
  { label: "Botão", line: "Ela toca em Descubra seu tom", pane: <ProductPage cue /> },
  { label: "Pergunta", line: "Diz a base que já usa", pane: <AnchorStep /> },
  { label: "Resposta", line: "Recebe o tom, com o porquê", pane: <ResultStep /> },
  { label: "Carrinho", line: "Compra no tom certo", pane: <ProductPage picked="25N" /> },
];
const STEP_MS = 2800;

export function HeroFlow() {
  const [picked, setStep] = useState<number | null>(null);
  const [wantsPlay, setPlaying] = useState(true);
  // Under reduced motion nothing plays: the answer stands, and the rail still picks any step.
  const still = useReducedMotion();
  const playing = wantsPlay && !still;
  const step = picked ?? (still ? 2 : 0);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setStep((step + 1) % FLOW.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step]);

  const pick = (i: number) => {
    setPlaying(false);
    setStep(i);
  };

  return (
    <>
      <div className="ly-piece ly-piece--main ui tw-win hf" aria-hidden="true">
        <StoreBar where={step === 0 || step === 3 ? "LUME · Base Segunda Pele" : "LUME · Descubra seu tom"} />
        <div className="hf__stage">
          {FLOW.map((f, i) => (
            <div key={f.label} className="hf__pane" data-on={i === step || undefined}>
              {f.pane}
            </div>
          ))}
        </div>
      </div>
      <div className="ly-piece ly-piece--note ui tw-note hf-rail">
        <ol className="hf-rail__steps">
          {FLOW.map((f, i) => (
            <li key={f.label}>
              <button
                type="button"
                className="hf-rail__step"
                aria-current={i === step ? "step" : undefined}
                onClick={() => pick(i)}
                style={{ "--dur": `${STEP_MS}ms` } as React.CSSProperties}
                data-playing={(playing && i === step) || undefined}
              >
                <span className="hf-rail__n">{i + 1}</span>
                <span className="hf-rail__label">{f.label}</span>
                <i className="hf-rail__bar" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <div className="hf-rail__foot">
          <p className="hf-rail__line" key={step} aria-live="polite">
            {FLOW[step].line}
          </p>
          <button
            type="button"
            className="hf-rail__pause"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pausar a animação" : "Tocar a animação"}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {playing ? <path d="M5.5 3.5v9M10.5 3.5v9" /> : <path d="M5 3.5v9l7.5-4.5z" />}
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ #produto: the three parts on the product page */

const PARTS = [
  {
    title: "Um botão na página do produto",
    body: "Ao lado da escolha de tom, com as cores e a fonte da sua loja. Se algo falhar, ele some e a loja segue igual.",
  },
  {
    title: "Perguntas a partir do que ela já usa",
    body: "Ela diz uma base de qualquer marca que conhece. Quem não usa base responde perguntas em palavras.",
  },
  {
    title: "A resposta, com o porquê",
    body: "O tom da sua linha, o motivo em uma frase e o botão de comprar. Se nenhum tom serve, a tone diz isso.",
  },
];

export function Anatomy({ head }: { head: ReactNode }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="grid grid--top anatomy" data-on={on ?? undefined}>
      <div className="span-5 anatomy__text">
        {head}
      <ol className="anatomy__list">
        {PARTS.map((p, i) => (
          <li key={p.title}>
            <button
              type="button"
              className="anatomy__item"
              aria-pressed={on === i}
              onClick={() => setOn(on === i ? null : i)}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
            >
              <span className="anatomy__n" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <b>{p.title}</b>
                <span className="anatomy__body">{p.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      </div>
      <div
        className="frame span-6 start-7 tw-frame anatomy__frame"
        role="img"
        aria-label="A página da Base Segunda Pele com o botão Descubra seu tom, a janela da tone com a pergunta e a resposta 25N"
        onMouseLeave={() => setOn(null)}
      >
        <div className="ui anatomy__win" aria-hidden="true">
          <StoreBar where="LUME · Base Segunda Pele" />
          <div className="anatomy__cols">
            <div className="anatomy__part" data-part="0">
              <span className="anatomy__pin">1</span>
              <ProductPage cue />
            </div>
            <div className="anatomy__side">
              <div className="anatomy__part" data-part="1">
                <span className="anatomy__pin">2</span>
                <div className="tw-widget anatomy__q">
                  <div className="tw-widget__head">
                    <span>Descubra seu tom</span>
                    <span className="tw-by">por tone</span>
                  </div>
                  <p className="tw-q">Qual base você já usa?</p>
                  <span className="tw-input">
                    Brisa Matte 220
                  </span>
                </div>
              </div>
              <div className="anatomy__part" data-part="2">
                <span className="anatomy__pin">3</span>
                <div className="tw-widget anatomy__a">
                  <p className="tw-shade">25N</p>
                  <span className="tw-chip">Confiança alta</span>
                  <p className="tw-why">Mais perto da sua Brisa Matte 220, com o mesmo subtom neutro.</p>
                  <span className="tw-buy">Adicionar 25N ao carrinho</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ #exemplos: one screen for each decision, in tabs */

const CASES: { id: string; tab: string; status: string; live: boolean; title: string; lead: string; facts: string[]; demo: ReactNode }[] = [
  {
    id: "base",
    tab: "Base",
    status: "Disponível hoje",
    live: true,
    title: "O tom de base pela base que ela já usa",
    lead: "Ela não precisa saber o próprio subtom: escolhe uma base que conhece e diz como ela fica.",
    facts: ["Parte de uma base de qualquer marca.", "Ajusta pelo que ela vê, em palavras.", "Avisa quando nenhum tom serve."],
    demo: <ShadeDemo />,
  },
  {
    id: "perfume",
    tab: "Perfume",
    status: "Próxima categoria",
    live: false,
    title: "O perfume pelas notas de que ela gosta",
    lead: "Comprar perfume sem sentir o cheiro vira escolher aromas que ela já conhece.",
    facts: ["Famílias de notas no lugar de termos técnicos.", "A intensidade em três passos.", "O perfil do perfume, nota por nota."],
    demo: <ScentDemo />,
  },
  {
    id: "carregador",
    tab: "Carregador",
    status: "Próxima categoria",
    live: false,
    title: "A compatibilidade antes da compra",
    lead: "Aqui não há questionário: ela diz o aparelho e a tone cruza a ficha técnica dos dois.",
    facts: ["Conector, protocolo e potência, um a um.", "Se não serve, diz por quê.", "E mostra o que serve, na mesma loja."],
    demo: <CompatDemo />,
  },
];

export function UseCaseTabs() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = CASES[at];

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (at + d + CASES.length) % CASES.length;
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="cases">
      <div className="cases__tabs" role="tablist" aria-label="Exemplos" onKeyDown={onKey}>
        {CASES.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={i === at}
            aria-controls={`painel-${x.id}`}
            tabIndex={i === at ? 0 : -1}
            className="cases__tab"
            onClick={() => setAt(i)}
          >
            {x.tab}
            <small className={x.live ? "is-live" : undefined}>{x.live ? "Hoje" : "Próxima"}</small>
          </button>
        ))}
      </div>
      <div className="grid grid--top cases__panel" role="tabpanel" id={`painel-${c.id}`} aria-labelledby={`tab-${c.id}`} key={c.id}>
        <div className="span-5 stack-4 cases__text">
          <span className={`tw-chip${c.live ? "" : " tw-chip--muted"}`}>{c.status}</span>
          <p className="cases__title">{c.title}</p>
          <p>{c.lead}</p>
          <ul className="usecase__facts">
            {c.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {c.live ? (
            <a className="link" href="/demo">
              Experimente numa loja
            </a>
          ) : null}
        </div>
        <div className="frame span-6 start-7 tw-frame usecase__frame" role="region" aria-label={`Demonstração: ${c.title.toLowerCase()}, numa loja fictícia`}>
          {c.demo}
        </div>
      </div>
    </div>
  );
}
