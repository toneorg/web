// The home page's drawings (the store, the Widget) and its data: invented store, lines and brands (LUME, Brisa).
// A shade is a name, never painted.
import type { CSSProperties } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

/** A section's height in screens at 1440x900 (system.css, one section per screen). */
export const screens = (h: 1 | 2) => ({ "--h": h }) as CSSProperties;

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

// The Widget's look in every drawing: the store's bar, then the piece of the Widget the step happens in.
export function StoreBar({ where }: { where: string }) {
  return (
    <div className="tw-bar">
      <span className="tw-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{where}</span>
    </div>
  );
}

export const SHADES = ["10N", "15N", "20N", "25N", "30N", "35N", "40N", "45N"];

/** The product page of the invented store, with tone's button under the shade picker. */
export function ProductPage({ picked, cue }: { picked?: string; cue?: boolean }) {
  return (
    <div className="tw-pdp">
      <p className="tw-crumb">Rosto / Base</p>
      <p className="tw-title">Base Segunda Pele</p>
      <p className="tw-meta">Acabamento natural · 30 ml</p>
      {picked ? (
        <p className="tw-badge">
          Seu tom nesta base: <b>{picked}</b>
        </p>
      ) : null}
      <p className="tw-label">Escolha o tom</p>
      <div className="tw-shades">
        {SHADES.map((shade) => (
          <span key={shade} className={shade === picked ? "is-on" : undefined}>
            {shade}
          </span>
        ))}
      </div>
      {picked ? (
        <>
          <span className="tw-cart">
            <i aria-hidden="true">✓</i>
            {picked} no carrinho
          </span>
          <p className="tw-also">
            Também na Base Sérum: <b>{picked}</b>
          </p>
        </>
      ) : (
        <>
          <span className={`tw-find${cue ? " is-cue" : ""}`}>Descubra seu tom</span>
          <span className="tw-buy">Adicionar ao carrinho</span>
        </>
      )}
    </div>
  );
}

export function AnchorStep() {
  return (
    <div className="tw-widget">
      <div className="tw-widget__head">
        <span>Descubra seu tom</span>
        <span className="tw-by">por tone</span>
      </div>
      <p className="tw-q">Qual base você já usa e gosta?</p>
      <span className="tw-input">
        Brisa Ma<i aria-hidden="true" />
      </span>
      <ul className="tw-list">
        <li className="is-on">
          <b>Brisa Matte 220</b>
          <span>Brisa · Base líquida</span>
        </li>
        <li>
          <b>Brisa Matte 230</b>
          <span>Brisa · Base líquida</span>
        </li>
        <li>
          <b>Brisa Sérum 220</b>
          <span>Brisa · Base sérum</span>
        </li>
      </ul>
      <p className="tw-links">Não achei a minha · Não uso base</p>
    </div>
  );
}

export function ResultStep() {
  return (
    <div className="tw-widget">
      <div className="tw-widget__head">
        <span>Seu tom na Segunda Pele</span>
        <span className="tw-by">por tone</span>
      </div>
      <p className="tw-shade">25N</p>
      <span className="tw-chip">Confiança alta</span>
      <p className="tw-why">Mais perto da sua Brisa Matte 220, com o mesmo subtom neutro.</p>
      <p className="tw-alt">
        Também pode servir: <b>20N</b>, se você prefere mais claro.
      </p>
      <span className="tw-buy">Adicionar 25N ao carrinho</span>
    </div>
  );
}

// #como-funciona: the three steps on the store's side, each with the piece of tone it happens in.
export function ResearchStep() {
  return (
    <div className="tw-widget">
      <div className="tw-widget__head">
        <span>Catálogo da LUME</span>
        <span className="tw-by">8 linhas · 64 tons</span>
      </div>
      <p className="tw-q">Como se escolhe uma base</p>
      <ul className="tw-list tw-list--checks">
        <li><b>Uma base que ela já usa</b><span>a referência mais confiável</span></li>
        <li><b>Profundidade do tom</b><span>do mais claro ao mais escuro da linha</span></li>
        <li><b>Subtom</b><span>quente, neutro ou frio</span></li>
        <li><b>Cobertura e acabamento</b><span>para desempatar</span></li>
      </ul>
    </div>
  );
}

export function ApproveStep() {
  return (
    <div className="tw-widget">
      <div className="tw-widget__head">
        <span>Tela para a Base Segunda Pele</span>
        <span className="tw-chip tw-chip--muted">Rascunho</span>
      </div>
      <ol className="tw-flow">
        <li><i>1</i>Qual base você já usa?</li>
        <li><i>2</i>Em qual tom?</li>
        <li><i>3</i>Como ela fica em você?</li>
        <li><i>4</i>Seu tom na Segunda Pele, com o porquê</li>
      </ol>
      <span className="tw-buy">Aprovar e publicar</span>
    </div>
  );
}

export const STEPS = [
  {
    title: "A tone lê o catálogo e estuda cada produto",
    body: "Importa os seus produtos e pesquisa como um especialista escolhe cada um: no caso da base, a referência, a profundidade e o subtom.",
    label: "O catálogo da LUME importado e o que importa para escolher uma base",
    visual: <ResearchStep />,
    where: "tone · Preparação da LUME",
  },
  {
    title: "Monta a tela do produto e você aprova",
    body: "As perguntas certas, na ordem certa, com a cara da sua loja. Nada entra no ar sem a sua aprovação.",
    label: "O rascunho da tela da Base Segunda Pele, com as quatro etapas e o botão Aprovar e publicar",
    visual: <ApproveStep />,
    where: "tone · Aparência e perguntas",
  },
  {
    title: "Entra no ar na sua loja, com grupo de controle",
    body: "O botão aparece na página do produto. Uma parte dos visitantes não o vê, para a tone mostrar o que mudou.",
    label: "A página da Base Segunda Pele com a tone no ar e 25N no carrinho",
    visual: <ProductPage picked="25N" />,
    where: "LUME · Base Segunda Pele",
  },
];

// The panel's list: lines of the invented store and their most recommended shade. No figure: the drawing
// shows what the panel holds, never a result.
export const LINES = [
  { mark: "SP", tone: 1, line: "Base Segunda Pele", detail: "25N · âncora mais citada: Brisa Matte 220", status: "Em estoque", stock: true },
  { mark: "BS", tone: 3, line: "Base Sérum", detail: "20N · âncora mais citada: Aurora Cobertura 3", status: "Em estoque", stock: true },
  { mark: "BM", tone: 4, line: "Base Mate Longa", detail: "35N · pedido sem estoque", status: "Sem estoque", stock: false },
  { mark: "CC", tone: 2, line: "Corretivo Cremoso", detail: "15N · âncora mais citada: Sol Sérum M", status: "Em estoque", stock: true },
  { mark: "BB", tone: 5, line: "BB Cream Leve", detail: "30N · âncora mais citada: Brisa Matte 230", status: "Em estoque", stock: true },
  { mark: "PS", tone: 3, line: "Pó Solto", detail: "Sem tom para parte das clientes", status: "Revisar", stock: false },
  { mark: "SP", tone: 1, line: "Base Segunda Pele 50 ml", detail: "25N · âncora mais citada: Brisa Matte 220", status: "Em estoque", stock: true },
  { mark: "BS", tone: 4, line: "Base Sérum Viagem", detail: "20N · âncora mais citada: Aurora Cobertura 3", status: "Em estoque", stock: true },
  { mark: "BM", tone: 2, line: "Base Mate 15 ml", detail: "30N · âncora mais citada: Sol Sérum M", status: "Em estoque", stock: true },
];

export const TOP_SHADES = [
  { shade: "25N", share: 100 },
  { shade: "20N", share: 74 },
  { shade: "30N", share: 61, out: true },
  { shade: "15N", share: 43 },
  { shade: "35N", share: 31 },
  { shade: "10N", share: 18 },
];

export const ANCHORS = ["Brisa Matte 220", "Aurora Cobertura 3", "Sol Sérum M", "Brisa Matte 230"];

export const FAQ = [
  {
    q: "A tone pede foto ou selfie?",
    a: "Não. Nem foto, nem câmera, nem escala de cor de pele. A tone parte da base que a cliente já usa ou de perguntas em palavras.",
  },
  {
    q: "E se ela não usa base nenhuma?",
    a: "Ela responde até cinco perguntas, cada uma com “não sei”. A tone mostra os dois tons mais prováveis e avisa que a confiança é menor.",
  },
  {
    q: "Minha loja precisa de time técnico?",
    a: "Não. O time tone importa o catálogo, define a cor de cada tom, instala o botão e ajusta a aparência com você.",
  },
  {
    q: "O botão deixa a loja mais lenta?",
    a: "O script carrega depois do conteúdo e a janela só abre no toque. Se algo falhar, o botão some e a loja segue igual.",
  },
  {
    q: "Que dados a tone guarda?",
    a: "Só a base que ela citou e as respostas do quiz, com o consentimento dela, por até 180 dias. A loja é a controladora; a tone, a operadora.",
  },
];

export const PLATFORM_HUB = {
  layout: "hub",
  alt: "A tone se liga à Shopify por um app e à Nuvemshop, VTEX, WooCommerce e outras lojas por um script.",
  center: { label: "tone", icon: "text:t" },
  spokes: [
    { label: "Shopify", icon: "shopify" },
    { label: "VTEX", icon: "si:vtex" },
    { label: "WooCommerce", icon: "woocommerce" },
    { label: "Nuvemshop", icon: "ui:store" },
    { label: "Outras lojas", icon: "ui:code" },
  ],
};

export const FAILED = `Não deu para enviar agora. Tente de novo em instantes${CONTACT_EMAIL ? ` ou escreva para ${CONTACT_EMAIL}` : ""}.`;
