// `POST /demo/cart/update.js`: o loader da tone grava aqui `_tone_vid` e `_tone_rec` como atributos.
import { atualizar } from "@/demo/carrinho";
import { rotaDoCarrinho } from "@/demo/rota-do-carrinho";

export const POST = rotaDoCarrinho(atualizar);
