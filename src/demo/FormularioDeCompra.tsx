"use client";
// O formulário de compra da própria loja fictícia: escolher o Tom e adicionar à sacola pelo mesmo
// `cart/add.js` que o loader usa. Um item que entra por aqui não leva `_tone_rec`, e o painel ao lado
// mostra a diferença. O Botão da tone entra no espaço reservado logo abaixo (48 px, sem mexer na página).
import { useState } from "react";
import type { ProdutoDaDemo } from "./catalogo";
import { postarNaLoja } from "./useSacola";

const ERRO = "Não deu para adicionar. Tente de novo.";

export function FormularioDeCompra({ produto }: { produto: ProdutoDaDemo }) {
  const [variante, setVariante] = useState(produto.tons[0]?.variante ?? "");
  const [status, setStatus] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function adicionar(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setStatus("");
    try {
      const r = await postarNaLoja("cart/add.js", { items: [{ id: Number(variante), quantity: 1 }] });
      setStatus(r.ok ? "Adicionado à sacola." : ERRO);
    } catch {
      setStatus(ERRO);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={adicionar} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1.5">
        <span className="text-ui text-ink">Tom</span>
        <select
          name="id"
          value={variante}
          onChange={(e) => setVariante(e.target.value)}
          className="min-h-12 rounded-input border border-rule bg-surface px-3 text-body text-ink tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {produto.tons.map((t) => (
            <option key={t.variante} value={t.variante}>
              {t.codigo}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={enviando}
        className="press inline-flex min-h-12 items-center justify-center rounded-input bg-ink px-6 text-ui font-medium text-on-ink hover:bg-ink-pressed disabled:bg-ink-disabled focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Adicionar à sacola
      </button>
      <p role="status" className="min-h-5 text-small text-graphite">
        {status}
      </p>
    </form>
  );
}
