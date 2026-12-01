"use client";
// The bag and the order confirmation of the invented store. Before she pays, tone
// checks the shade of what is in the bag, reminds her of the store's free shade
// exchange and suggests the one product that goes with it.
import { CheckMark } from "@/landing/icons";
import { TOM_INDICADO, produto as acharProduto } from "./catalogo";
import type { Atualizar, Estado } from "./estado";
import { CabecalhoTone, Marca, ProdutoDesenho, botaoLoja, tw } from "./partes";

const preco = (texto: string) => Number(texto.replace(/[^\d,]/g, "").replace(",", "."));
const reais = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Sacola({ estado, atualizar }: { estado: Estado; atualizar: Atualizar }) {
  const itens = estado.sacola.map((linha, i) => {
    const [id, tom] = linha.split("|");
    return { chave: `${linha}-${i}`, produto: acharProduto(id), tom };
  });
  const base = itens.find((i) => i.tom);
  const temPo = itens.some((i) => i.produto.id === "po-solto");
  const total = itens.reduce((s, i) => s + preco(i.produto.preco), 0);

  if (!itens.length) {
    return (
      <div className="flex flex-col items-start gap-4 p-5">
        <p className="text-ui font-semibold tracking-wide uppercase">Sua sacola</p>
        <p className="text-small opacity-80">Sua sacola está vazia.</p>
        <button type="button" onClick={() => atualizar({ cena: "vitrine" })} className={botaoLoja}>
          Ver bases
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 p-5 pb-12 @3xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="flex flex-col gap-4">
        <p className="text-ui font-semibold tracking-wide uppercase">Sua sacola ({itens.length})</p>
        <ul className="flex flex-col divide-y divide-(--loja-suave) rounded-sm bg-white/70 px-4">
          {itens.map((i) => (
            <li key={i.chave} className="flex items-center gap-4 py-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-sm bg-(--loja-suave)">
                <ProdutoDesenho produto={i.produto} className="h-12 w-auto" />
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-small font-medium">{i.produto.nome}</span>
                {i.tom ? <span className="text-caption opacity-70">Tom {i.tom}</span> : null}
                <span className="text-caption opacity-70">Qtd. 1</span>
              </span>
              <span className="text-small font-semibold tabular-nums">{i.produto.preco}</span>
            </li>
          ))}
        </ul>

        <Marca id="sacola-tone" estado={estado}>
          <div className={`${tw.moldura} rounded-(--tw-raio-cartao) p-px`}>
            <div className="flex flex-col gap-3 rounded-[calc(var(--tw-raio-cartao)-1px)] bg-surface p-5 text-ink">
              <CabecalhoTone titulo="Antes de pagar" />
              {base && base.tom !== TOM_INDICADO && estado.ancora ? (
                <div className="flex flex-col gap-2">
                  <p className="text-small">
                    Você escolheu o {base.tom}, mas pela base que você usa hoje o seu tom aqui é o {TOM_INDICADO}.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      atualizar((s) => ({ sacola: s.sacola.map((l) => (l.startsWith("segunda-pele|") ? `segunda-pele|${TOM_INDICADO}` : l)) }))
                    }
                    className="press inline-flex min-h-10 items-center self-start rounded-(--tw-raio-botao) bg-(--tw-acao) px-4 text-caption font-medium text-(--tw-sobre-acao) shadow-(--tw-sombra-acao)"
                  >
                    Trocar para o {TOM_INDICADO}
                  </button>
                </div>
              ) : base ? (
                <p className="flex items-start gap-2.5 text-small">
                  <Visto />
                  Conferi: o {base.tom} é o seu tom na {base.produto.nome.replace("Base ", "")}.
                </p>
              ) : null}
              <p className="flex items-start gap-2.5 text-small">
                <Visto />A Lume troca o tom grátis em 30 dias, mesmo com o produto aberto.
              </p>
              {!temPo ? (
                <div className="flex items-center gap-3 rounded-(--tw-raio-cartao) bg-paper p-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-thumb bg-surface">
                    <ProdutoDesenho produto={acharProduto("po-solto")} className="h-9 w-auto" />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-caption font-medium">Pó Solto Translúcido</span>
                    <span className="text-caption text-graphite">Para pele oleosa, segura o brilho do meio-dia.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => atualizar((s) => ({ sacola: [...s.sacola, "po-solto"] }))}
                    className="press inline-flex min-h-10 items-center rounded-(--tw-raio-botao) bg-surface px-3.5 text-caption font-medium shadow-raised"
                  >
                    + R$ 59,90
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </Marca>
      </div>

      <div className="flex flex-col gap-3 self-start rounded-sm bg-white/70 p-5">
        <p className="text-caption font-semibold tracking-[0.12em] uppercase">Resumo</p>
        <div className="flex justify-between text-small">
          <span>Subtotal</span>
          <span className="tabular-nums">{reais(total)}</span>
        </div>
        <div className="flex justify-between text-small">
          <span>Frete</span>
          <span>{total >= 149 ? "Grátis" : "Calcular"}</span>
        </div>
        <div className="flex justify-between border-t border-(--loja-suave) pt-3 text-ui font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{reais(total)}</span>
        </div>
        <p className="text-caption opacity-70">ou {reais(total * 0.95)} no Pix</p>
        <button type="button" onClick={() => atualizar({ cena: "pedido", destaque: undefined })} className={`${botaoLoja} mt-2`}>
          Finalizar compra
        </button>
      </div>
    </div>
  );
}

function Visto() {
  return (
    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--tw-acao) text-(--tw-sobre-acao)">
      <CheckMark className="size-3" />
    </span>
  );
}

export function Pedido({ atualizar }: { atualizar: Atualizar }) {
  return (
    <div className="flex flex-col items-start gap-4 p-7">
      <p className="text-label tracking-[0.2em] uppercase opacity-70">Pedido nº 4821</p>
      <p className="text-[1.75rem] leading-tight font-semibold tracking-tight">Obrigada! Seu pedido foi confirmado.</p>
      <p className="text-small opacity-80">Você recebe o código de rastreio por e-mail.</p>
      <button type="button" onClick={() => atualizar({ cena: "pos-compra", sacola: [], destaque: "retorno" })} className={botaoLoja}>
        Ver a volta à loja, 10 dias depois
      </button>
    </div>
  );
}
