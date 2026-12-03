"use client";
// O loader de produção da tone na página de produto da loja fictícia, como o app da Shopify o põe numa
// loja de verdade: antes dele, `window.Shopify.routes.root` (onde ficam as rotas do carrinho simulado)
// e `window.ShopifyAnalytics.meta` (o id do produto que o loader pergunta à API).
//
// Entra depois da hidratação, para o React nunca ver o Botão que o loader desenha dentro do espaço
// reservado. O loader roda uma vez por página (`window.tone`): os links entre produtos são `<a>`,
// navegação completa, nunca `next/link`.
import { useEffect } from "react";
import { API_TONE, RAIZ_DA_LOJA, SLUG_DEMO } from "./catalogo";

type JanelaDaLoja = {
  Shopify?: { shop?: string; routes?: { root?: string } };
  ShopifyAnalytics?: { meta?: unknown };
};

export function LoaderDaTone({ produtoId }: { produtoId: string }) {
  useEffect(() => {
    const w = window as unknown as JanelaDaLoja;
    w.Shopify = { shop: `${SLUG_DEMO}.heytone.app`, routes: { root: RAIZ_DA_LOJA } };
    const id = Number(produtoId);
    w.ShopifyAnalytics = {
      meta: { page: { pageType: "product", resourceType: "product", resourceId: id }, product: { id } },
    };
    const src = `${API_TONE}/l/${SLUG_DEMO}.js`;
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.head.append(script);
  }, [produtoId]);
  return null;
}
