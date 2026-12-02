"use client";
// The opening demo of the home page: a brand's product page for a foundation,
// the "Descubra seu tom" button, the base she already uses (the Âncora), and the
// shade of this line with the why, straight into the cart. The store, the line
// and the anchor brand are invented. Shades are named, never painted: no swatch,
// scale or color of skin anywhere (toneorg/tone, docs/spec/mvp.md, G2).
import { CheckMark } from "./icons";
import { useSequence } from "./motion";

const ANCHOR = "Brisa Matte 220";
const SHADE = "25N";

// The steps of the demo, in order, and how long each one holds (ms) before the next.
const STEP = { press: 1, open: 2, anchor: 3, thinking: 4, answer: 5, cart: 6 } as const;
const STEP_DURATIONS_MS = [1200, 700, 1400, 900, 1600, 1000];

export function ShadeDemo() {
  const { ref, step } = useSequence<HTMLDivElement>(STEP_DURATIONS_MS, 4800);
  const shows = (n: number) => step >= n;
  const open = shows(STEP.open);
  const inCart = shows(STEP.cart);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-xl">
      <div aria-hidden className="overflow-hidden rounded-card bg-surface shadow-raised ring-4 ring-ink/5">
        {/* The store's own bar */}
        <div className="flex items-center gap-3 border-b border-rule px-5 py-3">
          <span className="font-display text-subheading font-medium tracking-tight text-ink">LUME</span>
          <span className="ms-auto hidden gap-4 text-caption text-graphite sm:flex">
            <span>Rosto</span>
            <span>Olhos</span>
            <span>Boca</span>
          </span>
          <span aria-hidden className="ms-auto size-6 rounded-full bg-sunken sm:ms-0" />
        </div>

        <div className="relative grid min-h-[34rem] gap-5 p-5 sm:min-h-[28rem] sm:grid-cols-2 sm:p-6">
          <div className="grid aspect-[4/3] place-items-center rounded-panel bg-sunken text-graphite sm:aspect-auto">
            <BottleDrawing className="h-32 w-auto sm:h-40" />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-caption text-graphite">Base líquida</p>
            <p className="text-subheading text-ink">Base Segunda Pele</p>
            <div className="flex flex-col gap-1.5">
              <span className="h-2 w-full rounded-full bg-rule" />
              <span className="h-2 w-5/6 rounded-full bg-rule" />
            </div>
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="text-caption text-graphite">Tom</span>
              <span className="inline-flex min-h-10 items-center justify-between rounded-input bg-surface px-3.5 text-small text-ink shadow-raised">
                {inCart ? <span className="font-medium tabular-nums">{SHADE}</span> : <span className="text-graphite">Escolha o tom</span>}
                <svg viewBox="0 0 16 16" className="size-3.5 text-graphite" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </span>
            </div>
            {/* tone's button, under the shade picker */}
            <span
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-ink px-4 text-small font-medium text-on-ink transition-[scale] duration-150 ${
                shows(STEP.press) && !open ? "scale-[0.96]" : ""
              }`}
            >
              <span className="size-1.5 rounded-full bg-on-ink" />
              Descubra seu tom
            </span>
            <span className="mt-auto inline-flex min-h-10 items-center justify-center rounded-full bg-sunken px-5 text-small font-medium text-ink">
              Adicionar ao carrinho
            </span>
          </div>

          {/* The widget: a drawer from the bottom on a phone, a panel over the page on a wider screen */}
          {open ? (
            <div className="step-in absolute inset-x-3 bottom-3 flex flex-col gap-3 rounded-panel bg-surface p-4 shadow-[var(--shadow-raised),0_16px_40px_-16px_var(--color-scrim)] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[19.5rem]">
              <div className="flex items-center justify-between">
                <p className="text-caption font-medium text-ink">Descubra seu tom</p>
                <p className="text-label text-graphite">por tone</p>
              </div>
              <p className="text-small text-ink">Qual base você já usa e gosta?</p>
              <span
                className={`inline-flex min-h-10 items-center rounded-input px-3.5 text-small transition-[background-color,color] duration-150 ${
                  shows(STEP.anchor) ? "bg-ink text-on-ink" : "bg-surface text-graphite shadow-raised"
                }`}
              >
                {shows(STEP.anchor) ? ANCHOR : "Marca, linha e tom"}
              </span>
              {shows(STEP.thinking) && !shows(STEP.answer) ? (
                <span className="step-in inline-flex gap-1 py-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="dot-pulse size-1.5 rounded-full bg-graphite" style={{ ["--i" as string]: i }} />
                  ))}
                </span>
              ) : null}
              {shows(STEP.answer) ? (
                <div className="step-in flex flex-col gap-2 border-t border-rule pt-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-small text-ink">
                      Seu tom nesta base: <span className="font-semibold tabular-nums">{SHADE}</span>
                    </p>
                    <span className="rounded-tag bg-accent-soft px-2 py-0.5 text-label text-accent-text">Confiança alta</span>
                  </div>
                  <p className="flex items-start gap-2 text-caption text-ink">
                    <CheckMark className="mt-0.5 size-3.5 shrink-0 text-accent-text" />
                    Mais perto da sua {ANCHOR}, com o mesmo subtom neutro.
                  </p>
                  <p className="text-caption text-graphite">Também pode servir: 20N, se você prefere mais claro.</p>
                  <span
                    className={`mt-1 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full text-caption font-medium transition-[background-color,color] duration-150 ${
                      inCart ? "bg-ink text-on-ink" : "bg-surface text-ink shadow-raised"
                    }`}
                  >
                    {inCart ? (
                      <>
                        <CheckMark className="size-3.5" />
                        {SHADE} no carrinho
                      </>
                    ) : (
                      `Adicionar ${SHADE} ao carrinho`
                    )}
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <p className="sr-only">
        Exemplo numa loja fictícia: na página da Base Segunda Pele, a cliente toca em “Descubra seu tom” e diz que usa a{" "}
        {ANCHOR}. A tone indica o tom {SHADE}, o mais perto da base dela e com o mesmo subtom, com confiança alta, e diz que
        o 20N também pode servir se ela prefere mais claro. Ela adiciona o {SHADE} ao carrinho sem sair da página.
      </p>
    </div>
  );
}

/** A foundation bottle in line, in the color of the text: the product without its color. */
function BottleDrawing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 96" className={className} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round">
      <rect x="24" y="6" width="16" height="18" rx="3" />
      <path d="M26 24h12v8H26z" />
      <rect x="14" y="32" width="36" height="58" rx="8" />
      <path d="M22 70h20M22 76h12" />
    </svg>
  );
}
