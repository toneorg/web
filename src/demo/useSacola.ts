"use client";
// A sacola da loja fictícia vista pela página: lê `GET /demo/cart.js` ao abrir, quando a própria loja
// avisa que mudou (`avisarSacola`) e logo depois de o Botão da tone aparecer, porque é aí que o loader
// grava `_tone_vid` no carrinho. Depois de um "Adicionar" no Widget o loader recarrega a página.
import { useCallback, useEffect, useState } from "react";
import type { comoJson } from "./carrinho";
import { RAIZ_DA_LOJA } from "./catalogo";

export type Sacola = ReturnType<typeof comoJson>;

const EVENTO = "demo:sacola";

/** A loja avisa as outras partes da página que a sacola mudou. */
export const avisarSacola = () => window.dispatchEvent(new Event(EVENTO));

export async function postarNaLoja(caminho: string, corpo: unknown): Promise<Response> {
  const r = await fetch(`${RAIZ_DA_LOJA}${caminho}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });
  avisarSacola();
  return r;
}

export function useSacola(): { sacola: Sacola | null; recarregar: () => void } {
  const [sacola, setSacola] = useState<Sacola | null>(null);

  const recarregar = useCallback(() => {
    fetch(`${RAIZ_DA_LOJA}cart.js`, { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<Sacola>) : null))
      .then((s) => s && setSacola(s))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    recarregar();
    window.addEventListener(EVENTO, recarregar);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const espaco = document.querySelector("[data-tone-botao]");
    const observador = new MutationObserver(() => {
      observador.disconnect();
      // O loader grava `_tone_vid` junto com o Botão; a resposta do carrinho chega logo depois.
      timers.push(setTimeout(recarregar, 600), setTimeout(recarregar, 2000));
    });
    if (espaco) observador.observe(espaco, { childList: true });
    return () => {
      window.removeEventListener(EVENTO, recarregar);
      observador.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [recarregar]);

  return { sacola, recarregar };
}
