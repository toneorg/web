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
export function ProductPage({ picked }: { picked?: string }) {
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
          <span className="tw-find">Descubra seu tom</span>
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

export const STEPS = [
  {
    title: "Ela diz qual base já usa",
    body: "O botão “Descubra seu tom” pergunta a base de que ela gosta, de qualquer marca. Quem não usa base responde perguntas em palavras.",
    label: "A janela da tone pergunta qual base ela usa; ela digita Brisa Ma e escolhe Brisa Matte 220",
    visual: <AnchorStep />,
    where: "LUME · Descubra seu tom",
  },
  {
    title: "A tone indica o tom da linha",
    body: "O tom mais próximo, com o porquê em uma frase e até duas alternativas. Se nenhum tom serve, a tone diz isso.",
    label: "O resultado: 25N com confiança alta, o porquê e 20N como alternativa",
    visual: <ResultStep />,
    where: "LUME · Descubra seu tom",
  },
  {
    title: "Ela compra no tom certo",
    body: "O tom vai para o carrinho sem ela sair da página. Nas outras bases da loja, o tom dela já aparece.",
    label: "A página da Base Segunda Pele com 25N no carrinho e o tom dela na Base Sérum",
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
