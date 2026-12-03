// `POST /demo/cart/add.js`: o loader da tone põe aqui o Tom recomendado, com `_tone_rec` na linha.
import { adicionar } from "@/demo/carrinho";
import { rotaDoCarrinho } from "@/demo/rota-do-carrinho";

export const POST = rotaDoCarrinho(adicionar);
