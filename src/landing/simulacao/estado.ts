// State of /lojas/simulacao and the guided tour that drives it. The tour is a
// list of steps; each step sets the whole scene, so jumping to any step shows the
// same thing as walking to it. The person can also click freely inside the store.
// The store's tone settings (panel, "Configurações") survive the jumps, so a change
// there shows up in the store.

export type Cena = "home" | "vitrine" | "produto" | "sacola" | "pedido" | "pos-compra";
export type Aba = "resultado" | "duvidas" | "vereditos" | "mapa" | "config";
export type Mensagem = { de: "ela" | "tone"; texto: string };

export type Config = {
  /** "loja": tone's pieces take the store's color, corners and type; "tone": tone's own look. */
  estilo: "loja" | "tone";
  corAcao: "marca" | "detalhe";
  cantos: "loja" | "arredondados";
  botaoTexto: string;
  lado: "direita" | "esquerda";
  holdout: number;
  proativa: boolean;
  subcategorias: string[];
};

export type Estado = {
  visao: "loja" | "painel";
  cena: Cena;
  /** Question sheet: closed, or the step shown (0 anchor, 1 skin, 2 priorities). */
  folha: null | 0 | 1 | 2;
  ancora?: string;
  pele?: string;
  prioridades: string[];
  produtoId: string;
  tom: string;
  trocasDeTom: number;
  /** The proactive nudge next to the shade list. */
  empurrao: boolean;
  pergunta: string | null;
  chat: Mensagem[];
  comparar: string[];
  comparando: boolean;
  sacola: string[];
  lembrar: "fechado" | "aberto" | "salvo";
  rotina?: string;
  perfumeAncora?: string;
  feedback?: string;
  aba: Aba;
  vereditoSel: number;
  filtroVeredito: "todos" | "comprou" | "saiu" | "incerto";
  catalogo: "fichas" | "mapa";
  fichaSel: string;
  aprovados: string[];
  publicado: boolean;
  config: Config;
  /** The element the tour points at, by its data-marca. */
  destaque?: string;
};

export type Atualizar = (mudanca: Partial<Estado> | ((atual: Estado) => Partial<Estado>)) => void;

export const CONFIG_INICIAL: Config = {
  estilo: "loja",
  corAcao: "marca",
  cantos: "loja",
  botaoTexto: "Me ajuda a escolher",
  lado: "direita",
  holdout: 15,
  proativa: true,
  subcategorias: ["Base e pele", "Skincare", "Perfumes", "Cabelo", "Boca e olhos"],
};

const PERFIL = {
  ancora: "Aurora Matte, tom 230",
  pele: "Oleosa",
  prioridades: ["Não transferir", "Durar o dia todo"],
};

export const INICIAL: Estado = {
  visao: "loja",
  cena: "home",
  folha: null,
  prioridades: [],
  produtoId: "segunda-pele",
  tom: "32Q",
  trocasDeTom: 0,
  empurrao: false,
  pergunta: null,
  chat: [],
  comparar: [],
  comparando: false,
  sacola: [],
  lembrar: "fechado",
  aba: "resultado",
  vereditoSel: 0,
  filtroVeredito: "todos",
  catalogo: "fichas",
  fichaSel: "hidra",
  aprovados: [],
  publicado: true,
  config: CONFIG_INICIAL,
};

export type Passo = {
  titulo: string;
  texto: string;
  /** Requirement ids in the MVP document; "v2" marks what is beyond the MVP. */
  rf: string;
  cena: Partial<Estado>;
};

const naLoja = (cena: Partial<Estado>): Partial<Estado> => ({ visao: "loja", ...cena });
const comPerfil = (cena: Partial<Estado>): Partial<Estado> => naLoja({ ...PERFIL, ...cena });
const naPagina = (cena: Partial<Estado>): Partial<Estado> => comPerfil({ cena: "produto", produtoId: "segunda-pele", ...cena });
const noPainel = (aba: Aba, cena: Partial<Estado> = {}): Partial<Estado> => ({ ...PERFIL, visao: "painel", aba, ...cena });

export const PASSOS: Passo[] = [
  {
    titulo: "A loja, como ela é hoje",
    texto:
      "Uma loja de beleza na VTEX ou na Shopify, com a marca dela. A tone entra com um script: nada muda no tema, no checkout ou no catálogo.",
    rf: "RF-01, RF-02",
    cena: naLoja({ cena: "home" }),
  },
  {
    titulo: "O botão da tone",
    texto:
      "Discreto, no canto, assinado “por tone”. O texto e o lado da tela se configuram no painel. É uma das entradas; a outra é a página do produto.",
    rf: "RF-30, RF-64",
    cena: naLoja({ cena: "home", destaque: "botao" }),
  },
  {
    titulo: "A primeira pergunta é a âncora",
    texto:
      "Ela já carrega o perfil na cabeça, em tons de outras marcas. A tone traduz a base que ela usa hoje para os tons da Lume, sem escala de pele.",
    rf: "RF-10, RF-18",
    cena: naLoja({ cena: "home", folha: 0, destaque: "ancora" }),
  },
  {
    titulo: "Poucas perguntas, sempre com “não sei”",
    texto:
      "Tipo de pele e o que mais importa nessa base. As opções vêm do mapa de dúvidas da categoria: são as palavras que ela usa no Google.",
    rf: "RF-10, RF-12, RF-80",
    cena: naLoja({ cena: "home", folha: 2, ...PERFIL }),
  },
  {
    titulo: "Vitrine “pra você”",
    texto:
      "O catálogo reordenado pelo perfil, cada produto com o seu selo. Os filtros saem do mapa de dúvidas: “não transfere”, “para pele madura”.",
    rf: "RF-31, RF-87",
    cena: comPerfil({ cena: "vitrine", destaque: "filtros" }),
  },
  {
    titulo: "Comparar lado a lado",
    texto:
      "Ela marca duas ou três bases e a tone compara pelo que importa para o perfil dela, e diz qual levaria e por quê.",
    rf: "v2",
    cena: comPerfil({ cena: "vitrine", comparar: ["segunda-pele", "glow", "cobertura-total"], comparando: true, destaque: "comparacao" }),
  },
  {
    titulo: "A tone percebe a dúvida",
    texto:
      "Ela foi e voltou entre tons na cartela. Sem ninguém pedir, a tone aparece ao lado: “quer que eu diga qual é o seu?”. Dá para desligar no painel.",
    rf: "v2",
    cena: comPerfil({ cena: "produto", produtoId: "segunda-pele", pergunta: null, tom: "35N", trocasDeTom: 3, empurrao: true, prioridades: [], ancora: undefined, pele: undefined, destaque: "empurrao" }),
  },
  {
    titulo: "O veredito na página do produto",
    texto:
      "O coração do produto: o nível, o porquê ligado ao que ela disse, o grau de confiança e o tom certo já selecionado na cartela.",
    rf: "RF-20, RF-21",
    cena: naPagina({ destaque: "veredito" }),
  },
  {
    titulo: "Trocar de tom muda o veredito",
    texto: "Se ela escolhe outro tom, a tone diz o que muda: meio tom mais escuro, e por que ficaria no 32Q.",
    rf: "RF-20, RF-26",
    cena: naPagina({ tom: "35N", destaque: "veredito" }),
  },
  {
    titulo: "Perguntas prontas, com a fonte",
    texto:
      "As dúvidas mais comuns desta categoria, respondidas com a ficha e com contagem das avaliações. Nada de promessa sem fonte.",
    rf: "RF-24, RF-84",
    cena: naPagina({ pergunta: "oxida", destaque: "perguntas" }),
  },
  {
    titulo: "Quando a loja não informa",
    texto: "A tone diz que não sabe em vez de chutar. A dúvida vai para o relatório da marca, que completa a ficha.",
    rf: "RF-24, RF-85",
    cena: naPagina({ pergunta: "fragrancia", destaque: "perguntas" }),
  },
  {
    titulo: "Conversa aberta",
    texto:
      "Além das perguntas prontas, ela escreve a dúvida dela. A tone responde só com o que a loja e as avaliações dizem. Experimente escrever.",
    rf: "v2 (RF-26)",
    cena: naPagina({
      chat: [
        { de: "ela", texto: "E no calor, segura?" },
        {
          de: "tone",
          texto:
            "No calor ela segura melhor com o Pó Solto por cima. 9 avaliações de quem mora no Nordeste dizem que dura até o almoço sem pó e o dia todo com ele.",
        },
      ],
      destaque: "chat",
    }),
  },
  {
    titulo: "Alternativas e complemento",
    texto: "Se ela quiser outra coisa, as melhores opções da própria loja e um complemento que combina com o perfil dela.",
    rf: "RF-23, RF-25",
    cena: naPagina({ destaque: "alternativas" }),
  },
  {
    titulo: "Lembrar de mim",
    texto:
      "Depois do veredito, nunca antes: o convite para guardar o perfil e usá-lo em outras lojas com a tone. A resposta não depende disso.",
    rf: "RF-14, RF-15",
    cena: naPagina({ lembrar: "aberto", destaque: "lembrar" }),
  },
  {
    titulo: "Na sacola, antes de pagar",
    texto:
      "Ela pôs o 35N na sacola. A tone confere o tom antes do pagamento, lembra a troca de tom grátis da loja e sugere o complemento. Uma última dúvida a menos.",
    rf: "v2",
    cena: comPerfil({ cena: "sacola", sacola: ["segunda-pele|35N"], destaque: "sacola-tone" }),
  },
  {
    titulo: "Compatibilidade, não só pele",
    texto:
      "Muitas dúvidas são de combinação: “posso usar com retinol?”. A tone pergunta só o que falta para este produto e não guarda dado de saúde.",
    rf: "RF-12, RF-20, RNF-18",
    cena: comPerfil({ cena: "produto", produtoId: "serum-c", rotina: "Retinol à noite", destaque: "veredito" }),
  },
  {
    titulo: "Quando ela não tem certeza",
    texto:
      "Em perfume, sem âncora não há veredito. A tone pede um perfume que ela ama e responde com confiança média, sugerindo a miniatura.",
    rf: "RF-22, RF-18",
    cena: comPerfil({ cena: "produto", produtoId: "ambar-noir", destaque: "veredito" }),
  },
  {
    titulo: "Depois da compra",
    texto:
      "Na volta à loja, uma pergunta: o tom ficou certo? É o dado que nenhum concorrente coleta, e ele corrige o perfil e a tradução de tons.",
    rf: "RF-40, RF-41, RF-42",
    cena: comPerfil({ cena: "pos-compra", destaque: "retorno" }),
  },
  {
    titulo: "Painel: o ganho medido",
    texto:
      "Parte das visitas não vê a tone. A diferença de receita por visita entre os grupos é o ganho que conta. A venda atribuída aparece separada.",
    rf: "RF-50 a RF-53, RF-61",
    cena: noPainel("resultado", { destaque: "ganho" }),
  },
  {
    titulo: "Painel: relatório de dúvidas",
    texto:
      "O que perguntaram, o que a loja não responde e onde o sortimento não alcança. Sempre agregado, no mínimo 20 pessoas por grupo.",
    rf: "RF-62, RF-83",
    cena: noPainel("duvidas", { destaque: "lacunas" }),
  },
  {
    titulo: "Painel: o que a tone disse",
    texto:
      "Cada veredito dado em nome da marca, para auditar: o que a tone disse, o que ela perguntou e como terminou. Sessões anônimas, sem nome nem contato.",
    rf: "v2",
    cena: noPainel("vereditos", { destaque: "vereditos" }),
  },
  {
    titulo: "Painel: fichas e mapa de dúvidas",
    texto:
      "As fichas que a tone montou do catálogo. As que têm atributo com confiança baixa esperam revisão: cada atributo com fonte e confiança, para confirmar ou corrigir. Ao lado, o mapa de dúvidas da categoria.",
    rf: "RF-80, RF-81, RF-63",
    cena: noPainel("mapa", { fichaSel: "hidra", destaque: "ficha" }),
  },
  {
    titulo: "Painel: a tone com a cara da loja",
    texto:
      "Por padrão, os componentes da tone seguem a loja: cor, cantos e fonte lidos do tema, sempre com “por tone”. Dá para ajustar ou usar o visual da tone. Mude e volte à loja para ver.",
    rf: "RF-64",
    cena: noPainel("config", { destaque: "aparencia" }),
  },
];
