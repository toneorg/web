// O que as rotas `src/app/demo/cart*` têm em comum: ler o carrinho do cookie, aplicar a operação e
// regravar os dois cookies (o carrinho, só para o servidor, e o token `cart`, legível pelo loader).
import { CAMINHO_DA_LOJA } from "./catalogo";
import { type NextRequest, NextResponse } from "next/server";
import { COOKIE_CARRINHO, COOKIE_TOKEN, type Carrinho, gravarCarrinho, lerCarrinho, type Resposta } from "./carrinho";

type Operacao = (carrinho: Carrinho, corpo: unknown) => Resposta;

const COOKIE = { path: CAMINHO_DA_LOJA, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 7 } as const;

async function lerCorpo(req: NextRequest): Promise<unknown> {
  if (req.method !== "POST") return {};
  try {
    return await req.json();
  } catch {
    return {};
  }
}

export function rotaDoCarrinho(operacao: Operacao) {
  return async (req: NextRequest) => {
    const carrinho = lerCarrinho(req.cookies.get(COOKIE_CARRINHO)?.value);
    const r = operacao(carrinho, await lerCorpo(req));
    const res = NextResponse.json(r.corpo, { status: r.status, headers: { "Cache-Control": "no-store" } });
    res.cookies.set(COOKIE_CARRINHO, gravarCarrinho(r.carrinho), { ...COOKIE, httpOnly: true });
    res.cookies.set(COOKIE_TOKEN, r.carrinho.token, COOKIE);
    return res;
  };
}
