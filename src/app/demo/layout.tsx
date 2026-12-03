import type { Metadata } from "next";
import { CabecalhoDaLoja, FaixaDaDemo } from "@/demo/loja";

// /demo: uma loja de beleza fictícia com a tone de verdade (toneorg/tone#34). O loader e o Widget são
// os de produção, contra a Loja `demo`; o carrinho é simulado pelo site (src/demo/carrinho.ts).
export const metadata: Metadata = {
  title: { template: "%s | Demonstração da tone", default: "Demonstração: a tone numa loja de beleza" },
  description:
    "Experimente a tone numa loja de beleza fictícia: diga a base que você já usa, veja o tom indicado e o que vai para o carrinho.",
};

export default function DemoLayout({ children }: LayoutProps<"/demo">) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <FaixaDaDemo />
      <CabecalhoDaLoja />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
    </div>
  );
}
