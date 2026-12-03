import type { Metadata } from "next";
import { LandingFooter, LandingNav } from "@/landing/chrome";
import { Faq } from "@/landing/Faq";
import { HowSteps } from "@/landing/HowSteps";
import { CheckMark, PlugIcon, SparkIcon, WindowIcon } from "@/landing/icons";
import { PilotForm } from "@/landing/PilotForm";
import { ShadeDemo } from "@/landing/ShadeDemo";
import { StorePanel } from "@/landing/StorePanel";
import { ButtonLink, Container, Eyebrow, SectionHead } from "@/landing/ui";

/*
  The home page sells tone to beauty brands: the "Sizebay para base"
  (toneorg/tone, docs/spec/mvp.md and docs/decisoes.md, G25). The copy is
  docs/copy/landing.md; change it there first. Rules: no skin-tone scale, swatch
  of skin or face anywhere; no client logo or testimonial before a real client;
  no number without a source, and a foreign number says it is foreign.
*/

// Title, description and the link preview come from the root layout, which speaks for this page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Foreign surveys, the only sourced numbers there are (toneorg/tone, docs/pesquisa/concorrentes.md).
const STATS = [
  { value: "81", label: "dizem que base é a maquiagem mais difícil de comprar online." },
  { value: "40", label: "já jogaram fora maquiagem que compraram na cor errada." },
];

// Hard facts for the first screen: what it costs to try, where it runs, what it never asks.
const HERO_FACTS = ["Piloto de 30 dias sem custo", "Shopify ou qualquer plataforma", "Sem foto e sem câmera"];

const SETUP = [
  {
    icon: PlugIcon,
    title: "App na Shopify ou script em qualquer loja",
    body: "Na Shopify, um app. Nas outras plataformas, um script que o time tone instala.",
  },
  {
    icon: SparkIcon,
    title: "Catálogo e cor de cada tom por nossa conta",
    body: "O time tone importa as suas bases e define a cor, a profundidade e o subtom de cada tom.",
  },
  {
    icon: WindowIcon,
    title: "Com a cara da sua loja",
    body: "O botão e a janela usam as cores, a fonte e os textos da sua marca, com um “por tone” discreto.",
  },
];

const PILOT_TIMELINE = [
  ["Antes", "O time tone prepara o catálogo, define a cor de cada tom e instala o botão."],
  ["30 dias", "A tone no ar, medida contra o grupo de controle."],
  ["No fim", "O resultado no painel, e você decide se continua."],
];

const TIER_RULES = [
  "Conta uma recomendação quando ela vê o tom indicado.",
  "Recarregar a página no mesmo dia não conta de novo.",
  "Os valores das faixas, a gente mostra na demo.",
];

const FAQ = [
  {
    q: "A tone pede foto ou selfie?",
    a: "Não. Nem foto, nem câmera, nem escala de cor de pele. A tone parte da base que a cliente já usa ou de perguntas em palavras.",
  },
  {
    q: "E se ela não usa base nenhuma?",
    a: "Ela responde um quiz de até cinco perguntas, como reage ao sol e como as bases costumam ficar nela, e cada uma aceita “não sei”. A tone mostra os dois tons mais prováveis e avisa que a confiança é menor.",
  },
  {
    q: "Funciona na minha plataforma?",
    a: "Na Shopify, por um app. Em qualquer outra plataforma, por um script que o time tone instala. Conte a sua no formulário.",
  },
  {
    q: "Preciso de time técnico?",
    a: "Não. O time tone importa o catálogo, define a cor de cada tom, instala o botão e ajusta a aparência com você.",
  },
  {
    q: "O botão deixa a página mais lenta?",
    a: "O script carrega depois do conteúdo e a janela só abre quando ela toca no botão. Se algo falhar, o botão some e a loja segue igual.",
  },
  {
    q: "Que dados a tone guarda?",
    a: "Só a base que ela citou e as respostas do quiz, com o consentimento dela, por até 180 dias desde o último uso. Nunca um rótulo de cor de pele. A loja é a controladora dos dados e a tone, a operadora.",
  },
  {
    q: "Quanto custa?",
    a: "Depois do piloto, uma mensalidade pela faixa de recomendações do mês. Os valores, a gente mostra na demo.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <LandingNav
        links={[
          { href: "#como-funciona", label: "Como funciona" },
          { href: "#painel", label: "Painel" },
          { href: "#piloto", label: "Preço e piloto" },
          { href: "#perguntas", label: "Perguntas" },
        ]}
        cta={{ href: "#demo", label: "Agende uma demo" }}
      />

      <main id="conteudo" className="flex-1">
        {/* Abertura: the first screen alone, the words and the product side by side. */}
        <section aria-labelledby="abertura-titulo" className="relative overflow-hidden">
          <div aria-hidden className="glow-warm pointer-events-none absolute inset-0" />
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[44rem] opacity-50" />
          <Container className="relative grid items-center gap-14 pt-12 pb-20 sm:pt-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12 lg:py-16">
            <div className="flex flex-col items-start gap-7">
              <Eyebrow className="rise">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                Para marcas de maquiagem com loja própria
              </Eyebrow>
              <h1 id="abertura-titulo" className="rise display-lg text-ink [--i:1]">
                O tom certo de base, na página do produto.
              </h1>
              <p className="rise lead max-w-xl text-ink [--i:2]">
                A cliente diz qual base já usa, de qualquer marca, e a tone indica o tom da sua. Ela adiciona ao carrinho
                ali mesmo, e você vê o resultado medido contra um grupo de controle.
              </p>
              <div className="rise flex flex-wrap gap-3 [--i:3]">
                <ButtonLink href="#demo" size="lg">
                  Agende uma demo
                </ButtonLink>
                <ButtonLink href="/demo" tone="outline" size="lg">
                  Experimente numa loja
                </ButtonLink>
              </div>
              <ul className="rise flex flex-wrap gap-x-6 gap-y-2 pt-1 [--i:4]">
                {HERO_FACTS.map((fact) => (
                  <li key={fact} className="flex items-center gap-2 text-small text-ink">
                    <CheckMark className="size-3.5 shrink-0 text-accent-text" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rise w-full [--i:4]">
              <ShadeDemo />
            </div>
          </Container>
        </section>

        {/* O problema: the two sourced numbers set large, and what nobody measured yet. */}
        <section aria-labelledby="problema-titulo" className="bg-surface py-24 sm:py-32">
          <Container className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="flex flex-col gap-6">
              <SectionHead id="problema-titulo" title="Base é a maquiagem mais difícil de comprar online.">
                Quem erra o tom troca, devolve ou desiste. A página mostra dezenas de tons em fotos de swatch e, no máximo,
                um guia estático, e ela continua sem saber qual é o dela.
              </SectionHead>
              <p className="text-caption text-graphite">
                Fonte dos dois números: pesquisa da WUNDER2 no Reino Unido, 2021. São dados de fora do Brasil.
              </p>
            </div>
            <div className="flex flex-col">
              <dl className="flex flex-col divide-y divide-rule border-y border-rule">
                {STATS.map((stat) => (
                  <div key={stat.value} className="flex flex-col gap-3 py-7 sm:flex-row sm:items-end sm:gap-10">
                    <dt className="display-lg shrink-0 text-ink tabular-nums">
                      {stat.value}
                      <span className="text-accent-text">%</span>
                    </dt>
                    <dd className="lead max-w-sm pb-2 text-ink">{stat.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-col gap-3 rounded-card bg-ink p-7 text-on-ink">
                <p className="display-sm">No Brasil, ninguém mediu ainda.</p>
                <p className="text-body text-on-ink/80">
                  Não há número brasileiro de troca ou desistência por tom errado. O piloto mede o da sua loja.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Como funciona: each step with the piece of the Widget it happens in. */}
        <section id="como-funciona" aria-labelledby="como-funciona-titulo" className="py-24 sm:py-32">
          <Container className="flex flex-col gap-14">
            <SectionHead id="como-funciona-titulo" title="Da base que ela já usa ao tom certo no carrinho.">
              Sem foto, sem câmera e sem escala de cor de pele. Só a base que ela conhece, ou algumas perguntas em
              palavras.
            </SectionHead>
            <HowSteps />
            <ul className="grid gap-x-10 gap-y-8 pt-4 md:grid-cols-3">
              {SETUP.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
                    <Icon className="size-5" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-subheading text-ink">{title}</p>
                    <p className="text-small text-graphite">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* O que a loja vê */}
        <section id="painel" aria-labelledby="painel-titulo" className="bg-surface py-24 sm:py-32">
          <Container className="flex flex-col gap-14">
            <SectionHead id="painel-titulo" title="No painel, o que acontece com cada tom.">
              Você acompanha o resultado, os tons que mais saem e de quais marcas as suas clientes vêm. Tudo agregado: o
              painel mostra padrões, nunca quem é ela.
            </SectionHead>
            <div className="flex flex-col gap-4">
              <StorePanel />
              <p className="text-caption text-graphite">Ilustração com marcas e tons fictícios, sem dados reais.</p>
            </div>
          </Container>
        </section>

        {/* Medição com grupo de controle */}
        <section id="medicao" aria-labelledby="medicao-titulo" className="py-24 sm:py-32">
          <Container>
            <div className="relative isolate grid gap-12 overflow-hidden rounded-tile bg-ink p-8 text-on-ink sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
              <div aria-hidden className="glow-ink pointer-events-none absolute inset-0 -z-10" />
              <div className="flex flex-col gap-6">
                <span className="text-caption font-medium text-accent-on-ink">Grupo de controle</span>
                <h2 id="medicao-titulo" className="display-md">
                  A diferença da tone, em números da sua loja.
                </h2>
                <p className="lead text-on-ink">
                  Uma parte fixa dos visitantes da loja não vê o botão. Comparamos a conversão e a receita por visitante
                  de quem pode ver a tone com esse grupo, com intervalo de confiança. Não contamos como nossa toda venda
                  de quem tocou no botão.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-6 rounded-panel bg-on-ink/[0.06] p-6 sm:p-8">
                <p className="text-small text-on-ink/80">Receita por visitante</p>
                <MeasureBar label="Grupo de controle" detail="Não vê a tone" width="62%" />
                <MeasureBar label="Com a tone" detail="Pode ver o botão" width="78%" strong />
                <p className="border-t border-on-ink/15 pt-4 text-small text-on-ink/80">
                  A diferença entre as duas barras é o resultado que conta. Ilustração, não resultado.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Preço e piloto */}
        <section id="piloto" aria-labelledby="piloto-titulo" className="bg-surface py-24 sm:py-32">
          <Container className="flex flex-col gap-14">
            <SectionHead id="piloto-titulo" title="Primeiro o piloto. Depois, uma mensalidade.">
              Você vê o resultado na sua loja antes de pagar.
            </SectionHead>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="flex flex-col gap-6 rounded-card bg-paper p-8 sm:p-10">
                <div className="flex flex-col gap-3">
                  <span className="self-start rounded-tag bg-accent-soft px-2 py-0.5 text-caption font-medium text-accent-text">
                    Sem custo
                  </span>
                  <h3 className="display-sm text-ink">Piloto de 30 dias</h3>
                  <p className="text-body text-graphite">
                    A tone no ar na sua loja, com o grupo de controle desde o primeiro dia.
                  </p>
                </div>
                <ol className="flex flex-col divide-y divide-rule border-y border-rule">
                  {PILOT_TIMELINE.map(([when, what]) => (
                    <li key={when} className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 text-body">
                      <span className="text-graphite">{when}</span>
                      <span className="text-ink">{what}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-col gap-6 rounded-card bg-paper p-8 sm:p-10">
                <div className="flex flex-col gap-3">
                  <span className="self-start rounded-tag bg-sunken px-2 py-0.5 text-caption font-medium text-ink">Depois</span>
                  <h3 className="display-sm text-ink">Mensalidade por faixa</h3>
                  <p className="text-body text-graphite">
                    Cada faixa tem um teto de recomendações por mês. Você escolhe a que cabe no movimento da sua loja.
                  </p>
                </div>
                <ul className="flex flex-col gap-3">
                  {TIER_RULES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                        <CheckMark className="size-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="#demo" tone="outline" className="mt-auto self-start">
                  Ver os valores na demo
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        {/* Perguntas */}
        <section id="perguntas" aria-labelledby="perguntas-titulo" className="py-24 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 id="perguntas-titulo" className="display-md text-ink">
              Perguntas
            </h2>
            <Faq items={FAQ} />
          </Container>
        </section>

        {/* Formulário */}
        <section id="demo" aria-labelledby="demo-titulo" className="relative overflow-hidden bg-surface py-24 sm:py-32">
          <div aria-hidden className="glow-rise pointer-events-none absolute inset-0" />
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
          <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="flex flex-col gap-6">
              <h2 id="demo-titulo" className="display-md text-ink">
                Agende uma demo.
              </h2>
              <p className="lead text-ink">
                Conte sobre a sua loja. A gente responde em até dois dias úteis para marcar a conversa e mostrar a tone com
                as suas bases.
              </p>
            </div>
            <PilotForm />
          </Container>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}

function MeasureBar({
  label,
  detail,
  width,
  strong = false,
}: {
  label: string;
  detail: string;
  width: string;
  strong?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4 text-small">
        <span className="font-medium">{label}</span>
        <span className="text-on-ink/60">{detail}</span>
      </div>
      <div className="h-10 overflow-hidden rounded-full bg-on-ink/10">
        <div className={`h-full rounded-full ${strong ? "bg-accent-on-ink" : "bg-on-ink/40"}`} style={{ width }} />
      </div>
    </div>
  );
}
