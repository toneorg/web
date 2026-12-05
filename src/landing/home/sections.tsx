// The home page, one component per section, in the page's order (src/app/(home)/page.tsx puts them together).
// The platform marks are small local SVGs the kit sizes (.ic); next/image adds nothing for them.
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { ToneWordmark } from "@/components/tone-logo";
import { PLATFORMS, TRAFFIC } from "@/lib/leads";
import { screens, Arrow, StoreBar, STEPS, LINES, TOP_SHADES, ANCHORS, FAQ, PLATFORM_HUB, FAILED } from "./parts";
import { Anatomy, HeroFlow, UseCaseTabs } from "./flow";

/** The bar: the words left, the name in the middle, the main action right; a menu sheet below 1024. */
export function SiteHeader() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {/* a plain link: a client navigation to this same page would re-render over what the kit changed */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="nav__logo" href="/" aria-label="tone, início">
          <ToneWordmark className="tone-logo" />
        </a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href="#produto">
              Produto
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#exemplos">
              Exemplos
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#ganhos">
              Ganhos
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#piloto">
              Preço
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#perguntas">
              Perguntas
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#demo">
            Agende uma demo
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

/** Hero (collage): the words on five columns, the store's product page with tone's button on the lit ground, and the Widget's answer on a card that plays its steps. */
export function Hero() {
  return (
    <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Recomendação de produto na página da sua loja</h1>
            <p className="hero__lead">
              A cliente conta o que já usa e do que gosta, e a tone indica o produto certo para ela, com o porquê.
              Começa pelo tom de base, com piloto de 30 dias sem custo.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#demo">
                Agende uma demo
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="/demo">
                Experimente numa loja
              </a>
            </div>
            <p className="hero__proof">Na Shopify ou em qualquer plataforma. Sem foto e sem câmera.</p>
          </div>
          <div className="hero__art span-6 start-7 hf-art">
            <HeroFlow />
          </div>
        </div>
      </div>
    </section>
  );
}

/** O que é (#produto): the three parts tone puts on the product page; pointing at one lights it in the drawing. */
export function ProductParts() {
  return (
    <section className="section" id="produto" aria-labelledby="produto-h">
      <div className="wrap">
        <Anatomy
          head={
            <>
              <h2 id="produto-h">O que a tone coloca na página do produto</h2>
              <p className="t-lead">Três peças, na sua loja e com a cara dela. A cliente não sai da página nem cria conta.</p>
            </>
          }
        />
      </div>
    </section>
  );
}

/** Exemplos (tabs-tour): one screen for each buying decision, click only. Base is sold today. */
export function Examples() {
  return (
    <section className="section" id="exemplos" aria-labelledby="exemplos-h">
      <div className="wrap">
        <div className="grid grid--top section-head--grid">
          <h2 id="exemplos-h" className="span-5">
            Uma tela própria para cada decisão de compra
          </h2>
          <p className="span-6 start-7 t-lead">
            Base, perfume e acessório pedem perguntas diferentes. Experimente as três: hoje a tone vende a de base.
          </p>
        </div>
        <UseCaseTabs />
      </div>
    </section>
  );
}

/** Ganhos: three open cards, each with what the store sees on the lit ground. No figure: the pilot measures. */
export function Gains() {
  return (
    <section className="section" id="ganhos" aria-labelledby="ganhos-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="ganhos-h">
            O que a sua loja ganha. <span className="muted">Cada ganho, medido na sua loja.</span>
          </h2>
        </div>
        <div className="grid setup-cards">
          <article className="card card--row card--open m-nolift">
            <h3>Mais vendas na loja, e você vê quanto</h3>
            <p>Conversão e receita por visitante de quem vê a tone, contra um grupo de controle.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit ui tw-look gain" role="img" aria-label="Receita por visitante com a tone ao lado do grupo de controle">
                  <div className="tw-compare" aria-hidden="true">
                    <div>
                      <span>Grupo de controle</span>
                      <span className="tw-compare__bar">
                        <i style={{ width: "58%" } as CSSProperties} />
                      </span>
                    </div>
                    <div>
                      <span>Com a tone</span>
                      <span className="tw-compare__bar is-tone">
                        <i style={{ width: "76%" } as CSSProperties} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row card--open m-nolift">
            <h3>Menos compra no tom errado</h3>
            <p>Ela leva o tom indicado, e uma pergunta depois da compra confirma se acertou.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit ui tw-look gain" role="img" aria-label="A pergunta depois da compra: o 25N ficou certo em você?">
                  <div className="gain__ask" aria-hidden="true">
                    <p>O 25N ficou certo em você?</p>
                    <span className="tw-look__button is-on">Sim, ficou certo</span>
                    <span className="tw-look__button">Ficou claro ou escuro</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row card--open m-nolift">
            <h3>As bases que as clientes procuram</h3>
            <p>As bases que elas citam e os tons pedidos sem estoque, linha por linha.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit ui tw-look gain" role="img" aria-label="No painel: as bases que as clientes citam e o 30N pedido sem estoque">
                  <div className="gain__seen" aria-hidden="true">
                    <p className="tw-line__sub">Bases que as clientes citam</p>
                    <ul className="tw-anchors">
                      {ANCHORS.slice(0, 3).map((anchor) => (
                        <li key={anchor}>{anchor}</li>
                      ))}
                    </ul>
                    <p className="gain__flag">
                      <b>30N</b> <span className="tw-flag">Pedido sem estoque</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Como funciona (pinned-chapters): the section holds while the three steps open one at a time and the frame changes to the piece of the Widget each step happens in. */
export function HowItWorks() {
  return (
    <section
      className="section"
      id="como-funciona"
      style={screens(2)}
      data-moment="pinned-chapters"
      aria-labelledby="como-h"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="como-h">Do seu catálogo ao botão na página do produto</h2>
          <ol className="mo-pc__steps">
            {STEPS.map((step) => (
              <li key={step.title} className="mo-pc__step">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <figure className="mo-pc__visual" role="img" aria-label={step.label}>
                  <div className="ui tw-shot" aria-hidden="true">
                    <StoreBar where={step.where} />
                    {step.visual}
                  </div>
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}

/** Painel (app-frame): the store's panel, the lines on the left and the open line on the right. */
export function PanelSection() {
  return (
    <section className="section" id="painel" aria-labelledby="painel-h">
      <div className="wrap">
        <div className="grid grid--top">
          <h2 id="painel-h" className="span-5">
            No painel, o que acontece com cada tom
          </h2>
          <p className="span-6 start-7 t-lead">
            Os tons mais recomendados por linha, os pedidos de tons sem estoque e as marcas de onde vêm as suas
            clientes. Tudo agregado: o painel mostra padrões, nunca quem é ela.{" "}
            <a className="link" href="#medicao">
              Ver como a tone mede
            </a>
          </p>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="O painel da loja: as linhas com o tom mais recomendado de cada uma e, aberta, a Base Segunda Pele com os tons mais pedidos e as bases que as clientes citam"
          data-ui-pause-host
        >
          <div className="app__pane app__pane--list">
            <div className="ui ui-panel ui-win" data-ui="window" data-open="Nova" data-work="Lendo" data-done="Lida">
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-win__crumb">
                  LUME <i>/</i> <b>Tons e âncoras</b>
                </span>
                <span className="ui-spacer" />
                <span className="ui-win__search" aria-hidden="true">
                  <svg className="ui-icon" viewBox="0 0 16 16">
                    <circle cx="7" cy="7" r="4.5" />
                    <path d="m10.5 10.5 3 3" />
                  </svg>
                  <span className="ui-win__ph">Buscar linha</span>
                </span>
              </div>
              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  <span className="ui-win__nav">Resultados</span>
                  <span className="ui-win__nav is-on">Tons e âncoras</span>
                  <span className="ui-win__nav">Aparência</span>
                  <span className="ui-win__nav">Instalação</span>
                </nav>
                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true">
                    <span>Linha</span>
                    <span>Mais recomendado</span>
                    <span>Estoque</span>
                    <span />
                  </div>
                  <ul className="ui-win__rows">
                    {LINES.map((row, i) => (
                      <li key={`${row.line}-${i}`} className="ui-win__row" data-row>
                        <span className="ui-avatar" data-tone={row.tone}>
                          {row.mark}
                        </span>
                        <span className="ui-win__who">{row.line}</span>
                        <span className="ui-win__sub">{row.detail}</span>
                        <span className={`ui-win__st${row.stock ? " is-done" : " is-you"}`} data-st>
                          {row.status}
                        </span>
                        <span className="ui-win__age" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="app__pane app__pane--open">
            <div className="tw-line">
              <div className="tw-line__head">
                <div>
                  <p className="tw-line__title">Base Segunda Pele</p>
                  <p className="tw-line__meta">Últimos 30 dias · só a loja vê</p>
                </div>
                <span className="tw-chip">Em estoque</span>
              </div>
              <div className="tw-tabs">
                <span className="is-on">Tons mais recomendados</span>
                <span>Âncoras</span>
                <span>Sem tom</span>
              </div>
              <ul className="tw-bars">
                {TOP_SHADES.map((row) => (
                  <li key={row.shade}>
                    <b>{row.shade}</b>
                    <span className="tw-bars__track">
                      <i style={{ width: `${row.share}%` } as CSSProperties} />
                    </span>
                    <span className={row.out ? "tw-flag" : "tw-ok"}>{row.out ? "Pedido sem estoque" : "Em estoque"}</span>
                  </li>
                ))}
              </ul>
              <p className="tw-line__sub">Bases que as clientes citam</p>
              <ul className="tw-anchors">
                {ANCHORS.map((anchor) => (
                  <li key={anchor}>{anchor}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Problema (liquid-type): the statement set large, the sourced numbers, and the same purchase without and with tone. */
export function Problem() {
  return (
    <section className="section statement" id="problema" aria-labelledby="problema-h">
      <div className="wrap">
        <div data-moment="liquid-type">
          <h2 id="problema-h" className="mo-lt__type">
            Na dúvida sobre o tom da base, ela não compra
          </h2>
        </div>
        <div className="grid grid--top statement__foot">
          <div className="span-5 stack-4">
            <p className="t-lead">
              Numa pesquisa no Reino Unido, 81% disseram que base é a maquiagem mais difícil de comprar online, e 40%
              já jogaram fora maquiagem na cor errada.<sup>1</sup> No Brasil, o piloto mede na sua loja.
            </p>
            <p className="t-small">
              <sup>1</sup> Pesquisa da WUNDER2, Reino Unido, 2021. São números de fora do Brasil.
            </p>
          </div>
          <div className="span-6 start-7 ui versus" role="img" aria-label="A mesma compra sem a tone, que termina em dúvida ou troca, e com a tone, que termina com 25N no carrinho">
            <div className="versus__card" aria-hidden="true">
              <p className="versus__head">Sem a tone</p>
              <ol className="versus__steps">
                <li>Qual desses oito tons é o meu?</li>
                <li>Compara fotos em outra aba</li>
                <li>Leva dois tons, ou nenhum</li>
                <li className="is-end is-bad">
                  <i>✕</i>Troca, ou fecha a página
                </li>
              </ol>
            </div>
            <div className="versus__card is-tone" aria-hidden="true" data-ly-steps="650">
              <p className="versus__head">Com a tone</p>
              <ol className="versus__steps">
                <li data-step>Qual base você já usa? Brisa Matte 220</li>
                <li data-step>Seu tom nesta base: 25N</li>
                <li data-step>Confiança alta, mesmo subtom</li>
                <li className="is-end is-good" data-step>
                  <i>✓</i>25N no carrinho
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Medição (split-text-left): what the control group is, beside the panel's results card. */
export function Measurement() {
  return (
    <section className="section" id="medicao" aria-labelledby="medicao-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-5">
            <h2 id="medicao-h">Resultado na sua loja, medido contra um grupo de controle</h2>
            <p className="t-lead">
              Uma parte fixa dos visitantes não vê o botão. A tone compara a conversão e a receita por visitante dos
              dois grupos, com intervalo de confiança.
            </p>
            <div className="stack-2">
              <p>15% dos visitantes no grupo de controle, se você não mudar.</p>
              <p>Venda de quem só tocou no botão não conta como da tone.</p>
              <p>Com menos de 20 clientes, o painel diz “amostra pequena”.</p>
            </div>
            <a className="link" href="#piloto">
              Ver o piloto de 30 dias
            </a>
          </div>
          <div className="frame frame--split span-6 start-7 tw-frame">
            <div className="stage stage--fade-br">
              <div
                className="at-corner to-edge ui tw-results"
                role="img"
                aria-label="O cartão de resultados do painel: receita por visitante de quem pode ver a tone ao lado do grupo de controle, com intervalo de confiança"
              >
                <StoreBar where="LUME · Resultados" />
                <div className="tw-results__body" aria-hidden="true">
                  <p className="tw-results__title">Receita por visitante</p>
                  <p className="tw-results__meta">Com a tone contra o grupo de controle · intervalo de 95%</p>
                  <div className="tw-compare">
                    <div>
                      <span>Grupo de controle</span>
                      <small>Não vê a tone</small>
                      <span className="tw-compare__bar">
                        <i style={{ width: "58%" } as CSSProperties} />
                        <em style={{ left: "52%", width: "12%" } as CSSProperties} />
                      </span>
                    </div>
                    <div>
                      <span>Com a tone</span>
                      <small>Pode ver o botão</small>
                      <span className="tw-compare__bar is-tone">
                        <i style={{ width: "74%" } as CSSProperties} />
                        <em style={{ left: "68%", width: "12%" } as CSSProperties} />
                      </span>
                    </div>
                  </div>
                  <div className="tw-results__row">
                    <span>Conversão</span>
                    <span className="tw-chip tw-chip--muted">Amostra pequena</span>
                  </div>
                  <div className="tw-results__row">
                    <span>Tom certo, pela pergunta pós-compra</span>
                    <span className="tw-chip tw-chip--muted">Amostra pequena</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Preço e piloto (pricing-two). */
export function Pricing() {
  return (
    <section className="section pricing" id="piloto" aria-labelledby="piloto-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-4 stack-5">
            <h2 id="piloto-h">Primeiro o piloto na sua loja, depois a mensalidade</h2>
            <p className="t-lead">Você vê o resultado na sua loja antes de pagar. Nos dois, o painel e o grupo de controle.</p>
            <a className="link" href="#perguntas">
              Ler as perguntas
            </a>
          </div>
          <article className="card card--plan is-featured span-4 start-5">
            <svg className="ic ic-svg ic-32" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2v4m8-4v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18M9 16l2 2l4-4" />
            </svg>
            <h3>Piloto de 30 dias</h3>
            <p>Para ver a tone na sua loja</p>
            <p className="price">
              <span className="t-stat">Sem custo</span>
            </p>
            <a className="btn btn--secondary" href="#demo">
              Agende uma demo
            </a>
            <ul className="checks">
              <li>O catálogo e a cor de cada tom pelo time tone</li>
              <li>O botão instalado com a cara da sua marca</li>
              <li>A tone no ar com o grupo de controle desde o primeiro dia</li>
              <li>O resultado no painel ao fim dos 30 dias</li>
              <li>Você decide se continua</li>
            </ul>
          </article>
          <article className="card card--plan span-4 start-9">
            <svg className="ic ic-svg ic-32" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v16a2 2 0 0 0 2 2h16m-3-4V9m-5 8V5M8 17v-3" />
            </svg>
            <h3>Mensalidade por faixa</h3>
            <p>Depois do piloto, se você continuar</p>
            <p className="price">
              <span className="t-stat">Por faixa</span>
            </p>
            <a className="btn btn--secondary" href="/demo">
              Experimente numa loja
            </a>
            <ul className="checks">
              <li>Cada faixa tem um teto de recomendações por mês</li>
              <li>Conta uma recomendação quando ela vê o tom indicado</li>
              <li>Recarregar a página no mesmo dia não conta de novo</li>
              <li>Você escolhe a faixa que cabe no movimento da loja</li>
              <li>Os valores, a gente mostra na demo</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Instalação: three open cards, each with its panel on the lit ground. */
export function Setup() {
  return (
    <section className="section" id="instalacao" aria-labelledby="instalacao-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="instalacao-h">
            A instalação fica com o time tone. <span className="muted">Você não precisa de time técnico.</span>
          </h2>
        </div>
        <div className="grid setup-cards">
          <article className="card card--row card--open m-nolift">
            <h3>Instala em qualquer loja</h3>
            <p>Na Shopify, um app. Nas outras plataformas, um script que o time tone instala.</p>
            <div className="panel">
              <div className="dg" data-diagram={JSON.stringify(PLATFORM_HUB)} />
            </div>
          </article>
          <article className="card card--row card--open m-nolift">
            <h3>Prepara o catálogo de bases</h3>
            <p>O time tone importa as suas bases e define a cor, a profundidade e o subtom de cada tom.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit" data-ui-loop>
                  <div className="ui ui-panel ui-checks" data-ui="checklist">
                    <div className="ui-checks__head">
                      <div className="ui-title">Preparação da LUME</div>
                      <span className="ui-spacer" />
                      <div className="ui-meta" data-checks-count>
                        3 de 5
                      </div>
                    </div>
                    <div className="ui-checks__bar">
                      <i data-checks-bar style={{ "--k": 0.6 } as CSSProperties} />
                    </div>
                    <ul className="ui-checks__list">
                      <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Bases importadas da loja</span></li>
                      <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Cor de cada tom definida</span></li>
                      <li className="ui-check is-done"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Subtom de cada tom revisado</span></li>
                      <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Botão na página do produto</span></li>
                      <li className="ui-check"><span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span><span className="ui-check__label">Grupo de controle ligado</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row card--open m-nolift">
            <h3>Segue a cara da sua loja</h3>
            <p>O botão e a janela usam as cores, a fonte e os textos da loja, com um “por tone” discreto.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div className="at-rise fit ui tw-look" role="img" aria-label="A aparência do botão no painel: cor, fonte, cantos e o texto Descubra seu tom">
                  <div className="tw-look__rows" aria-hidden="true">
                    <p>
                      <span>Cor do botão</span>
                      <b>A da loja</b>
                    </p>
                    <p>
                      <span>Fonte</span>
                      <b>A da loja</b>
                    </p>
                    <p>
                      <span>Texto</span>
                      <b>Descubra seu tom</b>
                    </p>
                  </div>
                  <span className="tw-look__button" aria-hidden="true">
                    Descubra seu tom
                  </span>
                  <span className="tw-by" aria-hidden="true">
                    por tone
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Perguntas (faq): every answer open. */
export function Questions() {
  return (
    <section className="section faq-section" id="perguntas" aria-labelledby="perguntas-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-5">
            <h2 id="perguntas-h">Perguntas das lojas</h2>
            <p className="t-lead">Sobre a cliente, os dados e o seu site.</p>
            <a className="link" href="/privacidade">
              Ler a nota de privacidade
            </a>
          </div>
          <div className="faq span-6 start-7">
            {FAQ.map((item) => (
              <div key={item.q} className="faq__item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pedido de demo (booking-form): the words on the left, the form on the right, sent by system.js. */
export function DemoRequest() {
  return (
    <section className="section contact" id="demo" aria-labelledby="demo-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-5">
            <h2 id="demo-h">Uma demo com as bases da sua loja</h2>
            <p className="t-lead">
              Conte sobre a sua loja. A gente responde em até dois dias úteis para marcar a conversa e mostrar a tone
              com as suas bases.
            </p>
            <ul className="demo-platforms" aria-label="Plataformas">
              <li>
                <img className="ic ic-32" src="/assets/icons/shopify.svg" alt="" width="28" height="32" />
                Shopify, por um app
              </li>
              <li>
                <img className="ic ic-32" src="/assets/icons/vtex.svg" alt="" width="38" height="32" />
                VTEX, por um script
              </li>
              <li>
                <img className="ic ic-32" src="/assets/icons/woocommerce.svg" alt="" width="53" height="32" />
                WooCommerce, por um script
              </li>
              <li>
                <img className="ic ic-32" src="/assets/icons/ui-code.svg" alt="" width="32" height="32" />
                Nuvemshop, Tray e outras, por um script
              </li>
            </ul>
          </div>
          <form
            className="form demo-form span-6 start-7"
            action="/api/piloto"
            method="post"
            data-endpoint="/api/piloto"
            data-sent="Pedido de demo recebido. A gente responde em até dois dias úteis."
            data-failed={FAILED}
            data-sending="Enviando"
            data-fix="{n} campos para corrigir."
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Seu nome</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required minLength={2} aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>
                Escreva o seu nome.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-email">E-mail de trabalho</label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-describedby="f-email-err"
              />
              <p className="field__error" id="f-email-err" hidden>
                Escreva um e-mail com @, como voce@sualoja.com.br.
              </p>
            </div>
            <div className="field field--full">
              <label htmlFor="f-store">Site da loja</label>
              <input
                id="f-store"
                name="store"
                type="text"
                inputMode="url"
                autoComplete="url"
                required
                minLength={4}
                aria-describedby="f-store-err"
              />
              <p className="field__error" id="f-store-err" hidden>
                Escreva o endereço da loja, como www.sualoja.com.br.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-platform">Plataforma</label>
              <select id="f-platform" name="platform" required defaultValue="" aria-describedby="f-platform-err">
                <option value="" disabled>
                  Escolha
                </option>
                {PLATFORMS.map((platform) => (
                  <option key={platform}>{platform}</option>
                ))}
              </select>
              <p className="field__error" id="f-platform-err" hidden>
                Escolha a plataforma da loja.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-traffic">Visitas por mês</label>
              <select id="f-traffic" name="traffic" required defaultValue="" aria-describedby="f-traffic-err">
                <option value="" disabled>
                  Escolha
                </option>
                {TRAFFIC.map((band) => (
                  <option key={band}>{band}</option>
                ))}
              </select>
              <p className="field__error" id="f-traffic-err" hidden>
                Escolha a faixa de visitas por mês.
              </p>
            </div>
            <div className="field field--full">
              <label htmlFor="f-whatsapp">WhatsApp, se preferir conversar por lá</label>
              <input id="f-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" />
            </div>
            {/* A field people never see and bots fill: the route drops an entry that has it. */}
            <div className="field" hidden>
              <label htmlFor="f-website">Não preencha</label>
              <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">
                Agende uma demo
              </button>
            </div>
            <p className="form__status" role="status" data-form-status />
          </form>
        </div>
      </div>
    </section>
  );
}

/** The close (close-word) and the footer columns, in one footer. */
export function SiteFooter() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Menos dúvida na hora de comprar na sua loja</h2>
              <p className="t-lead">Comece pela base: depois da demo, o piloto de 30 dias sem custo.</p>
            </div>
            <a className="btn btn--primary" href="#demo">
              Agende uma demo
              <Arrow />
            </a>
          </div>
          <p className="close__word" aria-hidden="true">
            tone
          </p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              {/* a plain link: a client navigation to this same page would re-render over what the kit changed */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="nav__logo" href="/" aria-label="tone, início">
                <ToneWordmark className="tone-logo" />
              </a>
              <p className="footer__lede">A recomendação certa, na página do produto.</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Produto</h3>
              <ul>
                <li>
                  <a href="#exemplos">Exemplos</a>
                </li>
                <li>
                  <a href="#produto">O que é</a>
                </li>
                <li>
                  <a href="#painel">Painel</a>
                </li>
                <li>
                  <a href="#medicao">Medição</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Preço</h3>
              <ul>
                <li>
                  <a href="#piloto">Piloto</a>
                </li>
                <li>
                  <a href="#instalacao">Instalação</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Perguntas</h3>
              <ul>
                <li>
                  <a href="#perguntas">Perguntas</a>
                </li>
                <li>
                  <a href="/demo">Loja de demonstração</a>
                </li>
                <li>
                  <a href="/privacidade">Privacidade</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              © 2026 tone · Feita em São Paulo, 2026. LUME, Casa Nota, Ponto Fio e as outras marcas, produtos e
              aparelhos nas telas desta página são fictícios.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
