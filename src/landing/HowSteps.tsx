// "Como funciona": the three steps, each with the piece of the Widget it happens in,
// drawn in the product's own words (toneorg/tone, docs/spec/mvp.md, RF-202, RF-304,
// RF-306, RF-403). Lines and brands are invented, the same ones as the opening demo.
// Shades are named, never painted: no swatch, scale or color of skin.
import type { ReactNode } from "react";
import { CheckMark } from "./icons";

const STEPS: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: "Ela diz qual base já usa.",
    body: "Na página do produto, o botão “Descubra seu tom” pergunta qual base ela usa e de que gosta, de qualquer marca. Quem não usa base responde um quiz curto, só com palavras.",
    visual: <AnchorSearch />,
  },
  {
    title: "A tone indica o tom da sua base.",
    body: "O tom daquela linha, com o porquê em uma frase e até duas alternativas. Quando nenhum tom serve, a tone diz isso em vez de empurrar um.",
    visual: <ShadeAnswer />,
  },
  {
    title: "Ela compra no tom certo.",
    body: "O tom indicado vai para o carrinho sem ela sair da página. Nas outras bases da sua loja, o tom dela já aparece ao lado do produto.",
    visual: <InlineSeal />,
  },
];

export function HowSteps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {STEPS.map(({ title, body, visual }, index) => (
        <li key={title} className="flex flex-col gap-6 rounded-card bg-surface p-3 pb-7 shadow-raised">
          <div aria-hidden className="flex h-72 flex-col justify-center rounded-panel bg-paper p-5">
            {visual}
          </div>
          <div className="flex flex-col gap-3 px-4">
            <span className="text-caption font-medium text-graphite tabular-nums">Passo {index + 1}</span>
            <h3 className="display-sm text-ink">{title}</h3>
            <p className="text-body text-graphite">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The anchor search: brand, line and shade, as she types. */
function AnchorSearch() {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-small text-ink">Qual base você já usa e gosta?</p>
      <span className="inline-flex min-h-10 items-center rounded-input bg-surface px-3.5 text-small text-ink shadow-[inset_0_0_0_2px_var(--color-ink)]">
        Brisa Ma<span className="ms-px h-4 w-px bg-ink" />
      </span>
      <ul className="flex flex-col overflow-hidden rounded-input bg-surface text-small shadow-raised">
        <li className="flex items-center justify-between bg-sunken px-3.5 py-2 text-ink">
          Brisa Matte <span className="tabular-nums">220</span>
        </li>
        <li className="flex items-center justify-between px-3.5 py-2 text-graphite">
          Brisa Matte <span className="tabular-nums">230</span>
        </li>
        <li className="flex items-center justify-between px-3.5 py-2 text-graphite">
          Brisa Sérum <span className="tabular-nums">220</span>
        </li>
      </ul>
      <p className="text-caption text-graphite">Não achei a minha · Não uso base</p>
    </div>
  );
}

/** The answer: the shade of this line, the confidence, the why and an alternative. */
function ShadeAnswer() {
  return (
    <div className="flex flex-col gap-3 rounded-panel bg-surface p-4 shadow-raised">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-caption text-graphite">Seu tom na Segunda Pele</span>
          <span className="display-md text-ink tabular-nums">25N</span>
        </div>
        <span className="rounded-tag bg-accent-soft px-2 py-0.5 text-label text-accent-text">Confiança alta</span>
      </div>
      <p className="flex items-start gap-2 text-caption text-ink">
        <CheckMark className="mt-0.5 size-3.5 shrink-0 text-accent-text" />
        Mais perto da sua Brisa Matte 220, com o mesmo subtom neutro.
      </p>
      <p className="border-t border-rule pt-2.5 text-caption text-graphite">Também pode servir: 20N, se você prefere mais claro.</p>
    </div>
  );
}

/** The product page afterwards: her shade under the title and in the cart. */
function InlineSeal() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <span className="text-caption text-graphite">Base líquida</span>
        <span className="text-subheading text-ink">Base Segunda Pele</span>
      </div>
      <span className="inline-flex min-h-10 items-center gap-2 self-start rounded-full bg-surface px-3.5 text-small text-ink shadow-raised">
        <span className="size-1.5 rounded-full bg-accent" />
        Seu tom nesta base: <span className="font-semibold tabular-nums">25N</span>
      </span>
      <span className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-small font-medium text-on-ink">
        <CheckMark className="size-3.5" />
        25N no carrinho
      </span>
      <p className="text-caption text-graphite">Também na Base Sérum: 25N</p>
    </div>
  );
}
