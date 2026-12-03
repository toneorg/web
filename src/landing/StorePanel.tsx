// What the store sees in its panel, drawn without numbers: the result against the
// control group, the most recommended shades and the brands its shoppers come
// from (toneorg/tone, docs/spec/mvp.md, RF-802 and RF-803). Lines, shades and
// brands are invented, and the bars are an illustration, never a result. The bars
// stand still: nothing on the page moves because it scrolled.

import type { ReactNode } from "react";

type Row = { label: string; width: string; note?: string };

const SHADES: Row[] = [
  { label: "Segunda Pele 25N", width: "92%" },
  { label: "Segunda Pele 30Q", width: "74%", note: "Sem estoque" },
  { label: "Segunda Pele 15N", width: "58%" },
];

const ANCHORS: Row[] = [
  { label: "Brisa Matte", width: "88%" },
  { label: "Aurora Cobertura", width: "66%" },
  { label: "Sol Sérum", width: "41%" },
];

const TABS = ["Resultados", "Tons e âncoras", "Aparência e instalação"];

/** The panel inside its own window: the store's name and the panel's three tabs on top. */
export function StorePanel() {
  return (
    <div className="overflow-hidden rounded-card bg-surface shadow-raised ring-4 ring-ink/5">
      <div aria-hidden className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule px-5 py-3 sm:px-6">
        <span className="flex items-baseline gap-2">
          <span className="font-display text-subheading font-medium tracking-tight text-ink">LUME</span>
          <span className="text-caption text-graphite">Painel da loja</span>
        </span>
        <span className="flex gap-1 text-caption">
          {TABS.map((tab, index) => (
            <span
              key={tab}
              className={`rounded-full px-3 py-1 ${index === 0 ? "bg-accent-soft font-medium text-accent-text" : "text-graphite max-sm:hidden"}`}
            >
              {tab}
            </span>
          ))}
        </span>
      </div>
      <div className="grid gap-3 p-3 sm:p-4 lg:grid-cols-3">
        <Card title="Resultados" body="Conversão e receita por visitante: quem pode ver a tone contra o grupo de controle, com intervalo de confiança.">
          <div className="flex flex-col gap-3">
            <Bar label="Grupo de controle" width="62%" />
            <Bar label="Com a tone" width="78%" strong />
          </div>
        </Card>
        <Card title="Tons mais recomendados" body="Por linha, com os tons que ela pediu quando estavam sem estoque.">
          <Rows rows={SHADES} />
        </Card>
        <Card title="De onde vêm suas clientes" body="As marcas e linhas que elas mais citam como a base que já usam.">
          <Rows rows={ANCHORS} />
        </Card>
      </div>
    </div>
  );
}

function Card({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 rounded-panel bg-paper p-5 sm:p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-subheading text-ink">{title}</h3>
        <p className="text-small text-graphite">{body}</p>
      </div>
      <div aria-hidden className="mt-auto rounded-input bg-surface p-4">
        {children}
      </div>
    </div>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((row) => (
        <li key={row.label} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3 text-caption">
            <span className="text-ink">{row.label}</span>
            {row.note ? <span className="rounded-tag bg-sunken px-1.5 text-label text-graphite">{row.note}</span> : null}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-sunken">
            <div className="h-full rounded-full bg-ink" style={{ width: row.width }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Bar({ label, width, strong = false }: { label: string; width: string; strong?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-caption text-ink">{label}</span>
      <div className="h-6 overflow-hidden rounded-full bg-sunken">
        <div
          className={`h-full rounded-full ${strong ? "bg-accent" : "bg-control"}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}
