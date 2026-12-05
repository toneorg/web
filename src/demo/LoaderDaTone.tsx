"use client";
// O loader de produção da tone na página de produto da loja fictícia, como o app da Shopify o põe numa
// loja de verdade: antes dele, `window.Shopify.routes.root` (onde ficam as rotas do carrinho simulado)
// e `window.ShopifyAnalytics.meta` (o id do produto que o loader pergunta à API).
//
// Entra depois da hidratação, para o React nunca ver o Botão que o loader desenha dentro do espaço
// reservado. O loader roda uma vez por página (`window.tone`): os links entre produtos são `<a>`,
// navegação completa, nunca `next/link`.
//
// A API só atende os domínios da Loja `demo`. Fora deles (localhost, previews da Vercel) ela recusa a
// origem e o loader esconde o Botão, como em qualquer falha: a página então diz por que e aponta para a
// demonstração em produção, em vez de mostrar um espaço vazio. O aviso vai no espaço do Selo, que fica
// vazio nesse caso.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { API_TONE, DEMO_EM_PRODUCAO, RAIZ_DA_LOJA, SLUG_DEMO } from "./catalogo";

type JanelaDaLoja = {
  Shopify?: { shop?: string; routes?: { root?: string } };
  ShopifyAnalytics?: { meta?: unknown };
};

export function LoaderDaTone({ produtoId }: { produtoId: string }) {
  const [recusada, setRecusada] = useState<Element | null>(null);

  useEffect(() => {
    const w = window as unknown as JanelaDaLoja;
    w.Shopify = { shop: `${SLUG_DEMO}.heytone.app`, routes: { root: RAIZ_DA_LOJA } };
    const id = Number(produtoId);
    w.ShopifyAnalytics = {
      meta: { page: { pageType: "product", resourceType: "product", resourceId: id }, product: { id } },
    };
    const src = `${API_TONE}/l/${SLUG_DEMO}.js`;
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      document.head.append(script);
    }

    // A mesma pergunta que o loader faz: se a API não responde a esta origem, o Botão não vai aparecer.
    // Só fora de produção: lá a origem é atendida, e uma falha de rede não deve mandar ela para onde já está.
    if (window.location.origin === DEMO_EM_PRODUCAO) return;
    let vivo = true;
    const recusar = () => {
      if (vivo) setRecusada(document.querySelector("[data-tone-selo]"));
    };
    fetch(`${API_TONE}/v1/lojas/${SLUG_DEMO}/produto?id=${encodeURIComponent(produtoId)}`, { credentials: "omit" })
      .then((r) => {
        if (!r.ok) recusar();
      })
      .catch(recusar);
    return () => {
      vivo = false;
    };
  }, [produtoId]);

  if (!recusada) return null;
  return createPortal(
    <p className="rounded-card border border-rule bg-surface p-4 text-small text-graphite">
      O Botão da tone só aparece na demonstração em{" "}
      <a
        className="font-medium text-ink underline underline-offset-4"
        href={`${DEMO_EM_PRODUCAO}${window.location.pathname}`}
      >
        heytone.app
      </a>
      : a API da tone não atende este endereço.
    </p>,
    recusada,
  );
}
