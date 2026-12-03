import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LandingFooter, LandingNav } from "@/landing/chrome";
import { CheckMark } from "@/landing/icons";
import { Container } from "@/landing/ui";
import { CONTACT_EMAIL } from "@/lib/site";

/*
  The privacy note of tone, the "Sizebay para base", in plain Portuguese. The
  Widget links here from its consent line (toneorg/tone, apps/widget/src/textos.ts).
  It describes what the product does today, from toneorg/tone: docs/spec/mvp.md
  (G26, RF-201, RF-402, RF-404, RNF-07 to RNF-09) and docs/arquitetura.md
  (Privacidade na Shopify, Modelo de dados, Observabilidade). When the product
  changes what it keeps, where or for how long, this page changes with it.

  Not legal text yet. The legal bases, the consent wording, the store contract
  and the DPA are drafted in toneorg/tone#35 and wait for the lawyer's opinion
  in toneorg/tone#36. The parts that depend on it carry the `Pending` mark.
*/

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "O que a tone guarda quando ela descobre o tom de base numa loja, por quanto tempo, com quem, e como apagar.",
};

const UPDATED = "3 de dezembro de 2026";

const SUMMARY = [
  "Sem foto, sem câmera e sem cor de pele: a tone parte da base que ela já usa ou de perguntas em palavras.",
  "O Perfil só é guardado se ela aceitar, fica só naquela loja e sai depois de 180 dias sem uso.",
  "Ela apaga tudo a qualquer momento em “Apagar meus dados”, dentro da janela da tone.",
  "A tone não vende dados e não usa os dados de uma loja em outra.",
];

type Section = { id: string; title: string; pending?: boolean; body: ReactNode };

const contact = CONTACT_EMAIL ? (
  <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-ink underline underline-offset-4 hover:no-underline">
    {CONTACT_EMAIL}
  </a>
) : (
  // No contact e-mail set: the form on the home page reaches the tone team.
  <>
    o{" "}
    <Link href="/#demo" className="font-medium text-ink underline underline-offset-4 hover:no-underline">
      formulário da página inicial
    </Link>
  </>
);

const SECTIONS: Section[] = [
  {
    id: "quem-e-quem",
    title: "Quem é quem",
    pending: true,
    body: (
      <>
        <p>
          A tone é o botão “Descubra seu tom” que algumas marcas de maquiagem colocam na página de produto da própria loja.
          A cliente diz qual base já usa, ou responde algumas perguntas em palavras, e a tone indica o tom daquela base.
        </p>
        <p>
          A loja decide usar a tone e para quê: ela é a controladora dos dados. A tone trata os dados em nome da loja, como
          operadora, só para recomendar o tom e medir o resultado para aquela loja. O contrato entre a loja e a tone, ainda
          em revisão, põe isso por escrito.
        </p>
      </>
    ),
  },
  {
    id: "o-que-guardamos",
    title: "O que a tone guarda",
    body: (
      <>
        <Item title="Um código no navegador, por loja">
          Para reconhecer o mesmo navegador na próxima visita, a tone grava um código aleatório num cookie e no
          armazenamento do site da loja. O código não tem nome, e-mail nem telefone, e não vale em outra loja. Se ela está
          logada na loja, a tone guarda também o número de cliente que a loja dá a ela, para achar o Perfil e os pedidos dela.
        </Item>
        <Item title="O Perfil, só se ela aceitar">
          No primeiro passo da janela, ela escolhe se a loja pode guardar as respostas para a próxima visita. Se aceitar, a
          tone guarda a base que ela citou (marca, linha e tom), as respostas do quiz, se ela respondeu, as correções que
          ela fez depois de usar a base e a data do aceite. Se não aceitar, ela recebe a recomendação do mesmo jeito, e nada
          disso fica guardado.
        </Item>
        <Item title="As recomendações e o que ela fez com elas">
          Cada recomendação entregue: a linha, o tom indicado, as alternativas e a confiança. E o que aconteceu na loja: o
          botão visto, a janela aberta, o tom adicionado ao carrinho. A loja paga a tone pelas recomendações do mês, e é por
          estes registros que elas são contadas.
        </Item>
        <Item title="Os pedidos que a loja informa">
          O número do pedido, os produtos, os valores e a data de entrega, que a loja manda à tone pela plataforma dela. Com
          isso a tone sabe se ela comprou o tom recomendado. Se a loja informar uma troca ou devolução por causa do tom, a tone
          guarda o motivo: mais claro, mais escuro ou subtom.
        </Item>
        <Item title="Como ficou a base">
          Depois da entrega, a tone pode perguntar, num cartão no canto da loja, como ficou o tom que ela comprou. A resposta
          corrige o Perfil e ajuda a acertar as próximas recomendações.
        </Item>
      </>
    ),
  },
  {
    id: "o-que-nao-guardamos",
    title: "O que a tone não guarda",
    body: (
      <ul className="flex flex-col gap-3">
        <Bullet>Foto, selfie ou imagem da câmera. A tone não pede nenhuma.</Bullet>
        <Bullet>
          Cor, tom ou tipo de pele como rótulo. A tone guarda a base que ela citou e as respostas dela, nunca uma
          classificação da pele.
        </Bullet>
        <Bullet>Nome, e-mail, telefone ou endereço dela. Quando a plataforma da loja manda esses dados, a tone não os guarda.</Bullet>
        <Bullet>Um perfil que siga a cliente de uma loja para outra. Cada loja tem os próprios Perfis, separados.</Bullet>
      </ul>
    ),
  },
  {
    id: "grupo-de-controle",
    title: "O grupo de controle",
    body: (
      <p>
        Para medir se a tone ajuda de verdade, uma parte fixa dos visitantes de cada loja, sorteada pelo código do navegador
        (em geral 15%), não vê o botão. Os pedidos desse grupo também são registrados, com o grupo e sem recomendação, para a
        loja comparar a conversão de quem pode ver a tone com a de quem não pode. A loja vê esse resultado só em números
        agregados: o painel não mostra células com menos de 20 clientes.
      </p>
    ),
  },
  {
    id: "para-que",
    title: "Para que, e com que base legal",
    pending: true,
    body: (
      <ul className="flex flex-col gap-3">
        <Bullet>
          <strong className="font-medium text-ink">Guardar o Perfil:</strong> com o consentimento dela, dado no primeiro
          passo da janela, que ela retira quando quiser apagando os dados.
        </Bullet>
        <Bullet>
          <strong className="font-medium text-ink">Recomendar, contar e medir para a loja:</strong> as recomendações, os
          eventos, os pedidos e o grupo de controle servem ao serviço que a loja contratou.
        </Bullet>
        <Bullet>
          <strong className="font-medium text-ink">O que nunca fazemos:</strong> vender dados, usar para publicidade,
          misturar os dados de uma loja com os de outra ou deixar uma marca pagar para aparecer numa recomendação.
        </Bullet>
      </ul>
    ),
  },
  {
    id: "por-quanto-tempo",
    title: "Por quanto tempo",
    body: (
      <ul className="flex flex-col gap-3">
        <Bullet>Perfil: até 180 dias desde o último uso. Uma rotina diária apaga os vencidos.</Bullet>
        <Bullet>
          A base citada, dentro do registro de uma recomendação: também 180 dias. Depois disso, a recomendação fica só com o
          tom indicado.
        </Bullet>
        <Bullet>Recomendações, eventos e pedidos: enquanto a loja usar a tone, ou até ela pedir para apagar.</Bullet>
        <Bullet>
          Quando a loja deixa a tone (na Shopify, 48 horas depois de desinstalar o app): saem todos os códigos, Perfis,
          recomendações, eventos e pedidos daquela loja.
        </Bullet>
      </ul>
    ),
  },
  {
    id: "apagar",
    title: "Como apagar e pedir os dados",
    pending: true,
    body: (
      <>
        <ul className="flex flex-col gap-3">
          <Bullet>
            <strong className="font-medium text-ink">Apagar na hora:</strong> “Apagar meus dados”, dentro da janela da tone
            na loja. Sai o código do navegador com o Perfil, as recomendações e os eventos. Os pedidos ficam na loja, como
            sempre, mas na tone perdem qualquer ligação com ela e contam só no total do grupo.
          </Bullet>
          <Bullet>
            <strong className="font-medium text-ink">Refazer:</strong> “Refazer”, na mesma janela, troca a base citada ou as
            respostas.
          </Bullet>
          <Bullet>
            <strong className="font-medium text-ink">Pedir uma cópia ou que a loja apague tudo:</strong> o pedido vai para a
            loja, que é a controladora. Na Shopify, quando a loja apaga os dados de uma cliente, a tone apaga os dela no mesmo
            momento, e quando a loja pede uma cópia, a tone monta o que guarda dela para a loja entregar.
          </Bullet>
        </ul>
        <p>
          Pela LGPD (art. 18), ela pode saber se os dados dela são tratados, ter acesso, corrigir, pedir que sejam apagados,
          saber com quem foram compartilhados e retirar o consentimento. Se a loja não resolver, a tone ajuda: {contact}. Ela
          também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </>
    ),
  },
  {
    id: "com-quem",
    title: "Onde os dados ficam e quem os processa",
    body: (
      <>
        <p>Nenhum outro cliente ou loja recebe os dados. Estes serviços processam dados em nome da tone, só para isso:</p>
        <dl className="mt-1 divide-y divide-rule border-y border-rule">
          {[
            ["Servidor e banco de dados", "Fly.io e Supabase, em São Paulo."],
            [
              "Erros",
              "Sentry, nos Estados Unidos. Recebe o tipo e o local de cada erro. Os erros do botão e da janela na loja vão sem o código do navegador, sem o endereço da página, sem IP e sem nada do Perfil.",
            ],
            ["Este site e o painel das lojas", "Vercel."],
          ].map(([who, what]) => (
            <div key={who} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
              <dt className="text-ui text-ink">{who}</dt>
              <dd className="text-body text-graphite">{what}</dd>
            </div>
          ))}
        </dl>
        <p>
          A recomendação é feita por um cálculo de cor sobre o catálogo, dentro do servidor da tone. Nenhum modelo de
          linguagem recebe as respostas dela. A tone também compartilha dados se a lei ou uma ordem judicial exigir.
        </p>
      </>
    ),
  },
  {
    id: "este-site",
    title: "Neste site (heytone.app)",
    body: (
      <>
        <Item title="Se você pediu uma demo">
          O seu nome, e-mail, o site e a plataforma da loja, a faixa de visitas por mês e, se você informou, o seu WhatsApp.
          O site não guarda uma cópia: o pedido segue direto para a ferramenta onde a equipe da tone lê os pedidos, e é usado
          só para responder a você. Para apagar, fale com a tone: {contact}.
        </Item>
        <Item title="Como o site é usado">
          Contamos as visitas com o Vercel Analytics, que não usa cookies, e usamos o PostHog para saber quais partes do site
          funcionam e encontrar erros. O PostHog também grava a tela durante a visita, com tudo o que você digita mascarado:
          ficam só o desenho da página e os cliques. Seu nome e seu e-mail nunca vão para o PostHog.
        </Item>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Como protegemos",
    body: (
      <p>
        As conexões usam criptografia (HTTPS e TLS). Os dados de cada loja ficam separados no banco, e a loja só vê os da
        própria loja, agregados. As chaves de acesso às lojas ficam cifradas. Só a equipe da tone acessa o banco, e só quando
        precisa. Nenhum sistema é infalível: se acontecer um incidente que possa afetar alguém, a tone avisa as lojas
        afetadas e a ANPD.
      </p>
    ),
  },
  {
    id: "mudancas",
    title: "Quando esta página muda",
    body: (
      <p>
        Quando a tone passar a guardar algo novo, ou mudar onde ou por quanto tempo guarda, esta página muda junto, e a data
        no topo mostra a última versão. Para um uso novo do Perfil, a tone pede o consentimento de novo.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <LandingNav
        links={[{ href: "/#como-funciona", label: "Como funciona" }]}
        cta={{ href: "/#demo", label: "Agende uma demo" }}
      />

      <main id="conteudo" className="flex-1 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Nesta página" className="hidden flex-col gap-1 lg:flex">
              <p className="mb-2 text-caption font-medium text-graphite">Nesta página</p>
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="min-h-9 content-center text-small text-graphite underline-offset-4 hover:text-ink hover:underline"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="flex max-w-[42rem] flex-col gap-14">
            <header className="flex flex-col gap-5">
              <p className="text-caption text-graphite">Atualizada em {UPDATED}</p>
              <h1 className="display-lg text-ink">Privacidade</h1>
              <p className="lead text-graphite">
                O que acontece com os dados de quem usa a tone numa loja, em linguagem direta: o que guardamos, para quê,
                por quanto tempo e como apagar.
              </p>
              <ul className="mt-2 flex flex-col gap-3 rounded-card bg-surface p-6 shadow-raised sm:p-8">
                {SUMMARY.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-body text-ink">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                      <CheckMark className="size-3" />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <p className="rounded-panel bg-sunken p-5 text-small text-ink">
                <strong className="font-medium">Em revisão jurídica.</strong> Esta versão descreve o que o produto faz hoje.
                As partes marcadas com “Em revisão”, o texto do consentimento, o contrato com as lojas e o acordo de
                tratamento de dados ainda passam por um advogado antes do primeiro piloto e podem mudar.
              </p>
            </header>

            {SECTIONS.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titulo`} className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h2 id={`${section.id}-titulo`} className="display-sm text-ink">
                    {section.title}
                  </h2>
                  {section.pending ? <Pending /> : null}
                </div>
                <div className="flex flex-col gap-4 text-body text-graphite">{section.body}</div>
              </section>
            ))}

            <p className="border-t border-rule pt-8 text-small text-graphite">
              Dúvidas ou pedidos sobre a tone: {contact}.{" "}
              <Link href="/" className="font-medium text-ink underline underline-offset-4 hover:no-underline">
                Voltar para a página inicial
              </Link>
              .
            </p>
          </article>
        </Container>
      </main>

      <LandingFooter />
    </div>
  );
}

/** Marks a section whose legal wording waits for the lawyer (toneorg/tone#35, #36). */
function Pending() {
  return <span className="rounded-tag bg-sunken px-2 py-0.5 text-caption font-medium text-graphite">Em revisão</span>;
}

function Item({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-rule pt-5 first:border-0 first:pt-0">
      <h3 className="text-subheading text-ink">{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
      <span>{children}</span>
    </li>
  );
}
