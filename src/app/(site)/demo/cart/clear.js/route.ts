// `POST /demo/cart/clear.js`: esvazia a sacola para recomeçar a demonstração. Carrinho novo, token
// novo: o loader grava `_tone_vid` de novo na próxima página de produto.
import { comoJson, novoCarrinho } from "@/demo/carrinho";
import { rotaDoCarrinho } from "@/demo/rota-do-carrinho";

export const POST = rotaDoCarrinho(() => {
  const carrinho = novoCarrinho();
  return { status: 200, corpo: comoJson(carrinho), carrinho };
});
