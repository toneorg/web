import type { Metadata } from "next";
import { LandingFooter, LandingNav } from "@/landing/chrome";
import { Simulacao } from "@/landing/simulacao/Simulacao";
import { Container } from "@/landing/ui";

/*
  A walk through tone for stores inside an invented beauty store, with every
  feature of the MVP: the anchor question, the "pra você" shelf, the verdict on
  the product page, ready questions with sources, "Lembrar de mim", the return
  visit and the store's panel. Not linked from the home page until #34 rebuilds it. Not indexed while the MVP is a
  draft.
*/

export const metadata: Metadata = {
  title: { absolute: "Simulação: a tone numa loja de beleza" },
  description: "Veja como a tone para lojas funciona numa loja de beleza, da primeira pergunta ao painel do lojista.",
  robots: { index: false, follow: false },
};

export default function SimulacaoPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <LandingNav
        suffix="simulação"
        links={[
          { href: "/#como-funciona", label: "Como funciona" },
          { href: "/#piloto", label: "Preço e piloto" },
        ]}
        cta={{ href: "/#demo", label: "Agende uma demo" }}
      />
      <main id="conteudo" className="flex-1 py-10 sm:py-14">
        <Container className="flex max-w-[1760px]! flex-col gap-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-caption font-medium text-accent-text">Simulação</p>
            <h1 className="display-md text-ink">A tone dentro de uma loja de beleza.</h1>
            <p className="lead text-graphite">
              Siga os passos ou clique à vontade na loja. Você vê o que a cliente vê, da primeira pergunta à volta depois
              da compra, e o que o lojista vê no painel.
            </p>
          </div>
          <Simulacao />
        </Container>
      </main>
      <LandingFooter />
    </div>
  );
}
