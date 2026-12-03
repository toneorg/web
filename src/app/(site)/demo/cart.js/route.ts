// `GET /demo/cart.js`: o carrinho simulado, no formato da Ajax API da Shopify (src/demo/carrinho.ts).
import { comoJson } from "@/demo/carrinho";
import { rotaDoCarrinho } from "@/demo/rota-do-carrinho";

export const GET = rotaDoCarrinho((c) => ({ status: 200, corpo: comoJson(c), carrinho: c }));
