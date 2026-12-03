"use client";
// O painel ao lado da loja fictícia, para o Lojista: o que a tone gravou no carrinho (`_tone_vid` e
// `_tone_rec`) e o que cada coisa vira no pedido. Lê o carrinho simulado (`useSacola`).
import { useState } from "react";
import { reais } from "./catalogo";
import { postarNaLoja, type Sacola, useSacola } from "./useSacola";

const Codigo = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-tag bg-sunken px-1.5 py-0.5 font-mono text-caption text-ink">{children}</code>
);

/** Ids longos cabem no celular: começo e fim, o valor inteiro no `title`. */
function Id({ valor }: { valor: string }) {
  const curto = valor.length > 16 ? `${valor.slice(0, 8)}…${valor.slice(-4)}` : valor;
  return (
    <span title={valor} className="font-mono text-caption text-ink tabular-nums">
      {curto}
    </span>
  );
}

function Atributo({ nome, valor, children }: { nome: string; valor?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Codigo>{nome}</Codigo>
        {valor ? <Id valor={valor} /> : <span className="text-caption text-graphite">ainda vazio</span>}
      </div>
      <p className="text-small text-graphite">{children}</p>
    </div>
  );
}

function Itens({ sacola }: { sacola: Sacola }) {
  if (sacola.items.length === 0) {
    return <p className="py-3 text-small text-graphite">Nenhum item. Adicione pela tone e pelo botão da loja para comparar.</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-rule">
      {sacola.items.map((item, i) => {
        const rec = item.properties._tone_rec;
        return (
          <li key={`${i}-${item.id}`} className="flex flex-col gap-1.5 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-small font-medium text-ink">
                {item.product_title}, {item.variant_title}
              </span>
              <span className="text-small text-ink tabular-nums">
                {item.quantity} × {reais(item.price)}
              </span>
            </div>
            {rec ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-caption font-medium text-accent-text">
                  pela tone
                </span>
                <Codigo>_tone_rec</Codigo>
                <Id valor={rec} />
              </div>
            ) : (
              <p className="text-caption text-graphite">
                Pelo botão da loja: sem <Codigo>_tone_rec</Codigo>, não conta como Pedido atribuído.
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function PainelDoCarrinho() {
  const { sacola, recarregar } = useSacola();
  const [esvaziando, setEsvaziando] = useState(false);

  async function esvaziar() {
    setEsvaziando(true);
    await postarNaLoja("cart/clear.js", {}).catch(() => undefined);
    // Carrinho novo: recarregar faz o loader gravar `_tone_vid` nele, como numa loja de verdade.
    location.reload();
  }

  return (
    <section aria-labelledby="painel-titulo" className="flex flex-col gap-5 rounded-card bg-surface p-6 shadow-raised">
      <div className="flex flex-col gap-2">
        <p className="text-caption font-medium text-accent-text">Para o lojista</p>
        <h2 id="painel-titulo" className="display-sm text-ink">
          O que a tone gravou na sacola
        </h2>
        <p className="text-small text-graphite">
          É isto que chega ao pedido da sua loja. Atualiza sozinho; depois de adicionar pela tone, feche a janela dela.
        </p>
      </div>

      <div className="flex flex-col">
        <h3 className="text-subheading text-ink">Atributos do carrinho</h3>
        <div className="flex flex-col divide-y divide-rule" aria-live="polite">
          <Atributo nome="_tone_vid" valor={sacola?.attributes._tone_vid}>
            O Visitante, um id pseudônimo. Entra assim que a página de produto abre, para quem vê a tone e para o Grupo
            de controle: é o que permite comparar os dois grupos no pedido.
          </Atributo>
          <Atributo nome="_tone_rec" valor={sacola?.attributes._tone_rec}>
            A última Recomendação que ela levou para a sacola pela tone.
          </Atributo>
        </div>
      </div>

      <div className="flex flex-col">
        <h3 className="text-subheading text-ink">Itens</h3>
        <div aria-live="polite">{sacola ? <Itens sacola={sacola} /> : <p className="py-3 text-small text-graphite">Carregando…</p>}</div>
      </div>

      <p className="text-small text-graphite">
        Na Shopify, propriedades que começam com sublinhado, como <Codigo>_tone_rec</Codigo>, ficam escondidas no checkout,
        mas vão para o pedido. A
        tone lê o pedido pelo webhook e mede o resultado contra o Grupo de controle. Nesta demonstração ninguém cai no
        Grupo de controle, para você sempre ver o Botão.
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={recarregar}
          className="press inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-ui font-medium text-ink shadow-raised hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Atualizar
        </button>
        <button
          type="button"
          onClick={esvaziar}
          disabled={esvaziando || !sacola?.item_count}
          className="press inline-flex min-h-11 items-center rounded-full px-5 text-ui font-medium text-ink hover:bg-sunken disabled:text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Esvaziar sacola
        </button>
      </div>
    </section>
  );
}
