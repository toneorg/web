"use client";
// The store's side of /lojas/simulacao: the gain measured against the control
// group, the report of questions and gaps, and the question map with the product
// sheets waiting for review. Every number here is an illustration.
import type { ReactNode } from "react";
import { FICHA_REVISAO, MAPA_DUVIDAS, VEREDITOS_DADOS } from "./catalogo";
import { type Aba, type Atualizar, CONFIG_INICIAL, type Config, type Estado } from "./estado";
import { Marca } from "./partes";

const ABAS: { id: Aba; nome: string }[] = [
  { id: "resultado", nome: "Resultado" },
  { id: "duvidas", nome: "Relatório de dúvidas" },
  { id: "vereditos", nome: "Vereditos" },
  { id: "mapa", nome: "Mapa e fichas" },
  { id: "config", nome: "Configurações" },
];

export function Painel({ estado, atualizar }: { estado: Estado; atualizar: Atualizar }) {
  return (
    <div className="@container flex h-full flex-col bg-paper text-ink">
      <div className="flex flex-wrap items-center gap-3 border-b border-rule bg-surface px-5 py-3">
        <p className="text-small font-medium">
          Lume <span className="font-normal text-graphite">· tone para lojas</span>
        </p>
        <p className="ms-auto text-caption text-graphite">Piloto, semana 6 de 8</p>
      </div>
      <div role="tablist" aria-label="Seções do painel" className="flex gap-1 overflow-x-auto border-b border-rule bg-surface px-3">
        {ABAS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={estado.aba === a.id}
            onClick={() => atualizar({ aba: a.id, destaque: undefined })}
            className={`my-2 inline-flex min-h-10 shrink-0 items-center rounded-full px-4 text-caption font-medium ${
              estado.aba === a.id ? "bg-accent-soft text-accent-text" : "text-graphite hover:bg-sunken"
            }`}
          >
            {a.nome}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-5" data-rolagem>
        {estado.aba === "resultado" ? <Resultado estado={estado} /> : null}
        {estado.aba === "duvidas" ? <Duvidas estado={estado} /> : null}
        {estado.aba === "vereditos" ? <Vereditos estado={estado} /> : null}
        {estado.aba === "mapa" ? <Mapa estado={estado} atualizar={atualizar} /> : null}
        {estado.aba === "config" ? <Configuracoes estado={estado} atualizar={atualizar} /> : null}
        <p className="mt-6 text-caption text-graphite">Números ilustrativos, para mostrar o formato do painel.</p>
      </div>
    </div>
  );
}

function Cartao({ titulo, children, className = "" }: { titulo: string; children: ReactNode; className?: string }) {
  return (
    <section className={`flex flex-col gap-4 rounded-panel bg-surface p-5 shadow-raised ${className}`}>
      <h4 className="text-small font-medium text-ink">{titulo}</h4>
      {children}
    </section>
  );
}

function Resultado({ estado }: { estado: Estado }) {
  return (
    <div className="grid gap-4 @3xl:grid-cols-2">
      <Marca id="ganho" estado={estado} className="@3xl:col-span-2">
        <Cartao titulo="Receita por visita, grupo com a tone contra grupo de controle">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="font-display text-[3rem] leading-none text-ink tabular-nums">
              +15<span className="text-accent-text">%</span>
            </p>
            <p className="pb-1 text-small text-graphite">Intervalo de 95%: de +6% a +24%. 41 mil visitas no piloto.</p>
          </div>
          <Barra rotulo={`Grupo de controle (${estado.config.holdout}% das visitas)`} valor="R$ 2,41" largura="62%" />
          <Barra rotulo={`Com a tone (${100 - estado.config.holdout}% das visitas)`} valor="R$ 2,78" largura="72%" forte />
          <p className="text-caption text-graphite">
            O ganho é a diferença entre os grupos. Não contamos como nossa toda venda de quem tocou no botão.
          </p>
        </Cartao>
      </Marca>
      <Cartao titulo="Por ponto de entrada">
        <table className="w-full text-small">
          <thead>
            <tr className="text-caption text-graphite">
              <th className="pb-2 text-start font-normal">Entrada</th>
              <th className="pb-2 text-end font-normal">Usos</th>
              <th className="pb-2 text-end font-normal">Conversão</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr className="border-t border-rule">
              <td className="py-2">Veredito na página do produto</td>
              <td className="py-2 text-end">3.120</td>
              <td className="py-2 text-end">6,8%</td>
            </tr>
            <tr className="border-t border-rule">
              <td className="py-2">Me ajuda a escolher</td>
              <td className="py-2 text-end">940</td>
              <td className="py-2 text-end">9,1%</td>
            </tr>
          </tbody>
        </table>
        <p className="text-caption text-graphite">Venda atribuída em 7 dias: R$ 48.300. Mostrada à parte; não é o ganho.</p>
      </Cartao>
      <Cartao titulo="Uso e confiança">
        <ul className="flex flex-col gap-3">
          <Metrica nome="Visitas a páginas de base que abriram o veredito" valor="18%" />
          <Metrica nome="Quem viu o veredito e usou “Lembrar de mim”" valor="12%" />
          <Metrica nome="Acerto de tom informado depois da compra" valor="89%" />
          <Metrica nome="Vereditos “ainda sem certeza”" valor="7%" />
        </ul>
      </Cartao>
    </div>
  );
}

function Barra({ rotulo, valor, largura, forte = false }: { rotulo: string; valor: string; largura: string; forte?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-caption">
        <span className="text-graphite">{rotulo}</span>
        <span className="font-medium text-ink tabular-nums">{valor}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-sunken">
        <div className={`h-full rounded-full ${forte ? "bg-accent" : "bg-control"}`} style={{ width: largura }} />
      </div>
    </div>
  );
}

function Metrica({ nome, valor }: { nome: string; valor: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-t border-rule pt-3 first:border-0 first:pt-0">
      <span className="text-small text-graphite">{nome}</span>
      <span className="text-subheading text-ink tabular-nums">{valor}</span>
    </li>
  );
}

const PERGUNTAS = [
  { q: "Qual é o meu tom na Lume?", n: 520, nota: "Respondida pela tradução de tom" },
  { q: "Oxida?", n: 312, nota: "Respondida pelas avaliações" },
  { q: "Transfere na máscara?", n: 254, nota: "Respondida pela ficha" },
  { q: "Tem fragrância?", n: 188, nota: "Sem resposta em 14 produtos", lacuna: true },
  { q: "Serve para pele madura?", n: 141, nota: "Respondida pelas avaliações" },
];

function Duvidas({ estado }: { estado: Estado }) {
  const maior = PERGUNTAS[0].n;
  return (
    <div className="grid gap-4 @3xl:grid-cols-2">
      <Cartao titulo="O que mais perguntaram nesta semana" className="@3xl:col-span-2">
        <ul className="flex flex-col gap-3">
          {PERGUNTAS.map((p) => (
            <li key={p.q} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[1.125rem] text-ink italic">{p.q}</span>
                <span className="text-caption text-graphite tabular-nums">{p.n}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-sunken">
                <div className={`h-full rounded-full ${p.lacuna ? "bg-accent" : "bg-control"}`} style={{ width: `${(p.n / maior) * 100}%` }} />
              </div>
              <span className={`text-caption ${p.lacuna ? "text-accent-text" : "text-graphite"}`}>{p.nota}</span>
            </li>
          ))}
        </ul>
      </Cartao>
      <Marca id="lacunas" estado={estado}>
        <Cartao titulo="O que falta nas suas páginas">
          <ul className="flex flex-col gap-2.5 text-small">
            <li>Fragrância não informada em 14 de 22 produtos de pele.</li>
            <li>Duração sem número em 9 bases.</li>
            <li>Nenhuma foto da cor aplicada na pele para 31 tons.</li>
            <li>Lista de ingredientes ausente em 6 produtos de skincare.</li>
          </ul>
          <p className="text-caption text-graphite">
            A primeira versão deste relatório foi feita só com o site público, antes do piloto.
          </p>
        </Cartao>
      </Marca>
      <Cartao titulo="Onde o catálogo não alcança">
        <p className="text-small text-ink">
          7% de quem informou a base que usa hoje não encontrou equivalente na Segunda Pele: o tom mais profundo da cartela
          é o 60Q.
        </p>
        <p className="text-small text-ink">
          A Hidra Cremosa recebeu “melhor outra opção” em 61% dos vereditos: quase todo o público dela tem pele oleosa ou
          mista.
        </p>
      </Cartao>
      <Cartao titulo="Quem está decidindo (agregado)" className="@3xl:col-span-2">
        <div className="grid gap-5 @2xl:grid-cols-2">
          <Distribuicao
            titulo="Base que usam hoje"
            itens={[
              ["Aurora Matte", 34],
              ["Bela Pele Fluida", 21],
              ["Outras", 31],
              ["Não usam base", 14],
            ]}
          />
          <Distribuicao
            titulo="Tipo de pele"
            itens={[
              ["Oleosa", 41],
              ["Mista", 33],
              ["Seca", 14],
              ["Não sei", 12],
            ]}
          />
        </div>
        <p className="text-caption text-graphite">Só grupos com 20 pessoas ou mais. Nenhuma pessoa aparece sozinha.</p>
      </Cartao>
    </div>
  );
}

function Distribuicao({ titulo, itens }: { titulo: string; itens: [string, number][] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-caption text-graphite">{titulo}</p>
      {itens.map(([nome, pct]) => (
        <div key={nome} className="grid grid-cols-[8.5rem_1fr_2.5rem] items-center gap-2 text-caption">
          <span className="text-ink">{nome}</span>
          <span className="h-2 overflow-hidden rounded-full bg-sunken">
            <span className="block h-full rounded-full bg-control" style={{ width: `${pct}%` }} />
          </span>
          <span className="text-end text-graphite tabular-nums">{pct}%</span>
        </div>
      ))}
    </div>
  );
}

function Mapa({ estado, atualizar }: { estado: Estado; atualizar: Atualizar }) {
  return (
    <div className="grid gap-4">
      <Marca id="mapa" estado={estado}>
        <Cartao titulo="Mapa de dúvidas: bases">
          <p className="text-caption text-graphite">
            Montado com o Google, perguntas de varejistas, avaliações e Reclame Aqui, e somado às perguntas da sua loja.
            Atualizado todo mês.
          </p>
          <ul className="flex flex-col divide-y divide-rule">
            {MAPA_DUVIDAS.map((d) => (
              <li key={d.grupo} className="grid gap-2 py-3 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] @2xl:items-center">
                <div className="flex flex-col gap-1.5">
                  <span className="text-small text-ink">{d.grupo}</span>
                  <span className="h-1.5 w-full overflow-hidden rounded-full bg-sunken">
                    <span className="block h-full rounded-full bg-control" style={{ width: `${d.peso}%` }} />
                  </span>
                </div>
                <span className="text-caption text-graphite">
                  Responde com: <span className="text-ink">{d.liga}</span>
                  <br />
                  Fontes: {d.fontes}
                </span>
                <span
                  className={`inline-flex min-h-6 items-center self-start rounded-tag px-2 text-caption @2xl:self-center ${
                    d.tipo === "Lacuna da loja" ? "bg-accent-soft text-accent-text" : "bg-sunken text-graphite"
                  }`}
                >
                  {d.tipo}
                </span>
              </li>
            ))}
          </ul>
        </Cartao>
      </Marca>
      <Cartao titulo="Fichas esperando revisão">
        <ul className="flex flex-col divide-y divide-rule">
          {[
            ["Base Hidra Cremosa", "Subtom estimado só pela foto (confiança baixa)"],
            ["Base Glow Sérum, tom 33Q", "Equivalência com a Bela Pele Fluida estimada"],
            ["Skin Tint FPS 30", "Duração: a ficha diz 8h, as avaliações dizem 4h"],
          ].map(([nome, motivo]) => (
            <li key={nome} className="flex flex-wrap items-center gap-3 py-3">
              <span className="flex flex-1 flex-col">
                <span className="text-small text-ink">{nome}</span>
                <span className="text-caption text-graphite">{motivo}</span>
              </span>
              <button
                type="button"
                onClick={() => atualizar({ fichaAberta: nome === FICHA_REVISAO.produto ? !estado.fichaAberta : true, destaque: undefined })}
                className="inline-flex min-h-9 items-center rounded-full bg-surface px-4 text-caption font-medium text-ink shadow-raised hover:bg-paper"
              >
                {estado.fichaAberta && nome === FICHA_REVISAO.produto ? "Fechar" : "Revisar"}
              </button>
            </li>
          ))}
        </ul>
      </Cartao>
      {estado.fichaAberta ? <Ficha estado={estado} atualizar={atualizar} /> : null}
    </div>
  );
}

const CONFIANCA: Record<string, string> = {
  alta: "bg-sunken text-graphite",
  média: "bg-sunken text-ink",
  baixa: "bg-accent-soft text-accent-text",
  lacuna: "bg-accent-soft text-accent-text",
};

function Ficha({ estado, atualizar }: { estado: Estado; atualizar: Atualizar }) {
  const pendentes = FICHA_REVISAO.atributos.filter((a) => a.confianca === "baixa" || a.confianca === "lacuna");
  return (
    <Marca id="ficha" estado={estado}>
      <Cartao titulo={`Ficha de decisão: ${FICHA_REVISAO.produto}`}>
        <p className="text-caption text-graphite">
          Cada atributo responde a uma dúvida do mapa. A tone só usa no veredito o que estiver aprovado; o resto vira “a loja não
          informa”.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-small">
            <thead>
              <tr className="text-caption text-graphite">
                <th className="pb-2 text-start font-normal">Atributo</th>
                <th className="pb-2 text-start font-normal">Valor</th>
                <th className="pb-2 text-start font-normal">Fonte</th>
                <th className="pb-2 text-start font-normal">Confiança</th>
                <th className="pb-2" />
              </tr>
            </thead>
            <tbody>
              {FICHA_REVISAO.atributos.map((a) => {
                const precisa = a.confianca === "baixa" || a.confianca === "lacuna";
                const aprovado = estado.aprovados.includes(a.nome);
                return (
                  <tr key={a.nome} className="border-t border-rule align-middle">
                    <td className="py-2.5 pe-3 text-ink">{a.nome}</td>
                    <td className="py-2.5 pe-3 text-ink">{a.valor}</td>
                    <td className="py-2.5 pe-3 text-caption text-graphite">{a.fonte}</td>
                    <td className="py-2.5 pe-3">
                      <span className={`inline-flex rounded-tag px-2 py-0.5 text-caption ${CONFIANCA[a.confianca]}`}>{a.confianca}</span>
                    </td>
                    <td className="py-2.5 text-end">
                      {precisa ? (
                        <button
                          type="button"
                          onClick={() =>
                            atualizar((s) => ({
                              aprovados: aprovado ? s.aprovados.filter((x) => x !== a.nome) : [...s.aprovados, a.nome],
                            }))
                          }
                          className={`inline-flex min-h-8 items-center rounded-full px-3 text-caption font-medium ${
                            aprovado ? "bg-ink text-on-ink" : "bg-surface text-ink shadow-raised"
                          }`}
                        >
                          {aprovado ? "Corrigido" : a.confianca === "lacuna" ? "Preencher" : "Confirmar"}
                        </button>
                      ) : (
                        <span className="text-caption text-graphite">Aprovado</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-caption text-graphite">
          {pendentes.filter((a) => !estado.aprovados.includes(a.nome)).length
            ? `${pendentes.filter((a) => !estado.aprovados.includes(a.nome)).length} atributos esperando você. Enquanto isso, o veredito desta base mostra confiança média.`
            : "Ficha completa. O veredito desta base volta a ter confiança alta."}
        </p>
      </Cartao>
    </Marca>
  );
}

function Vereditos({ estado }: { estado: Estado }) {
  return (
    <Marca id="vereditos" estado={estado}>
      <Cartao titulo="O que a tone disse em nome da Lume">
        <p className="text-caption text-graphite">
          Para você auditar o que a tone fala dos seus produtos. Sessões anônimas: sem nome, e-mail ou telefone, e o perfil só em
          resumo.
        </p>
        <ul className="flex flex-col divide-y divide-rule">
          {VEREDITOS_DADOS.map((v) => (
            <li key={v.quando} className="grid gap-2 py-3.5 @2xl:grid-cols-[7rem_minmax(0,1fr)_auto] @2xl:items-center">
              <span className="text-caption text-graphite tabular-nums">{v.quando}</span>
              <span className="flex flex-col gap-0.5">
                <span className="text-small text-ink">
                  {v.produto} · <span className="font-medium">{v.veredito}</span>
                </span>
                <span className="text-caption text-graphite">
                  {v.perfil} · perguntou: {v.perguntas}
                </span>
              </span>
              <span
                className={`inline-flex min-h-6 items-center self-start rounded-tag px-2 text-caption @2xl:self-center ${
                  v.fim.startsWith("Saiu") ? "bg-sunken text-graphite" : "bg-accent-soft text-accent-text"
                }`}
              >
                {v.fim}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-caption text-graphite">Viu algo errado? Marque o veredito e a ficha do produto volta para revisão.</p>
      </Cartao>
    </Marca>
  );
}

const TEXTOS_BOTAO = ["Me ajuda a escolher", "Qual é o meu tom?", "Combina comigo?"];
const TEMAS = [
  { tema: "Gravidez e amamentação", regra: "Responde só com o rótulo e manda ao médico. Não guarda." },
  { tema: "Acne, rosácea, melasma", regra: "Fala de indicação do rótulo, nunca de tratamento." },
  { tema: "Promessas de resultado", regra: "Nunca promete o que a marca não declara." },
  { tema: "Concorrentes", regra: "Usa outras marcas só como referência de tom, nunca recomenda." },
];

function Configuracoes({ estado, atualizar }: { estado: Estado; atualizar: Atualizar }) {
  const c = estado.config;
  const mudar = (m: Partial<Config>) => atualizar((s) => ({ config: { ...s.config, ...m } }));
  return (
    <Marca id="config" estado={estado} className="grid gap-4 @3xl:grid-cols-2">
      <Cartao titulo="Botão na loja">
        <div className="flex flex-col gap-2">
          <p className="text-caption text-graphite">Texto</p>
          <div className="flex flex-wrap gap-2">
            {TEXTOS_BOTAO.map((t) => (
              <Opcao key={t} ativa={c.botaoTexto === t} onClick={() => mudar({ botaoTexto: t })}>
                {t}
              </Opcao>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-caption text-graphite">Lado da tela</p>
          <div className="flex gap-2">
            <Opcao ativa={c.lado === "esquerda"} onClick={() => mudar({ lado: "esquerda" })}>
              Esquerda
            </Opcao>
            <Opcao ativa={c.lado === "direita"} onClick={() => mudar({ lado: "direita" })}>
              Direita
            </Opcao>
          </div>
        </div>
        <Chave
          rotulo="Abordagem proativa"
          ajuda="A tone aparece sozinha quando ela vai e volta entre tons."
          ligada={c.proativa}
          alternar={() => mudar({ proativa: !c.proativa })}
        />
        <p className="text-caption text-graphite">O botão sempre leva “por tone”. Mude aqui e volte à loja para ver.</p>
      </Cartao>
      <Cartao titulo="Medição">
        <label className="flex flex-col gap-2">
          <span className="flex justify-between text-caption text-graphite">
            Grupo de controle <span className="font-medium text-ink tabular-nums">{c.holdout}% das visitas</span>
          </span>
          <input
            type="range"
            min={5}
            max={30}
            step={5}
            value={c.holdout}
            onChange={(e) => mudar({ holdout: Number(e.target.value) })}
            className="accent-ink"
          />
        </label>
        <p className="text-caption text-graphite">
          Com {c.holdout}% no controle, o resultado do piloto fica confiável em cerca de {Math.round(90 / Math.sqrt(c.holdout / 15))} mil
          visitas.
        </p>
        <div className="flex flex-col gap-2">
          <p className="text-caption text-graphite">Subcategorias com veredito</p>
          <div className="flex flex-wrap gap-2">
            {CONFIG_INICIAL.subcategorias.map((sub) => {
              const ativa = c.subcategorias.includes(sub);
              return (
                <Opcao
                  key={sub}
                  ativa={ativa}
                  onClick={() => mudar({ subcategorias: ativa ? c.subcategorias.filter((x) => x !== sub) : [...c.subcategorias, sub] })}
                >
                  {sub}
                </Opcao>
              );
            })}
          </div>
        </div>
      </Cartao>
      <Cartao titulo="Temas sensíveis" className="@3xl:col-span-2">
        <ul className="flex flex-col divide-y divide-rule">
          {TEMAS.map((t) => (
            <li key={t.tema} className="grid gap-1 py-3 @2xl:grid-cols-[14rem_1fr]">
              <span className="text-small text-ink">{t.tema}</span>
              <span className="text-small text-graphite">{t.regra}</span>
            </li>
          ))}
        </ul>
      </Cartao>
    </Marca>
  );
}

function Opcao({ ativa, onClick, children }: { ativa: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={onClick}
      className={`inline-flex min-h-9 items-center rounded-full px-3.5 text-caption ${
        ativa ? "bg-ink text-on-ink" : "bg-surface text-ink shadow-raised hover:bg-paper"
      }`}
    >
      {children}
    </button>
  );
}

function Chave({ rotulo, ajuda, ligada, alternar }: { rotulo: string; ajuda: string; ligada: boolean; alternar: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="flex flex-col">
        <span className="text-small text-ink">{rotulo}</span>
        <span className="text-caption text-graphite">{ajuda}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={ligada}
        aria-label={rotulo}
        onClick={alternar}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150 ${ligada ? "bg-accent" : "bg-control"}`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-surface shadow-raised transition-[left] duration-150 ${ligada ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
}
