"use client";
// "Sacola (n)" no cabeçalho da loja fictícia, lido do carrinho simulado.
import { useSacola } from "./useSacola";

export function ContadorDaSacola() {
  const { sacola } = useSacola();
  const n = sacola?.item_count ?? 0;
  return (
    <p className="text-ui text-ink tabular-nums" aria-live="polite">
      Sacola ({n})
    </p>
  );
}
