// Data for /lojas/simulacao: an invented beauty store ("Lume") with the products,
// shades and reviews the simulation shows. Product colors are data (DESIGN.md, "Cor
// que é dado"), so this is the only file in the simulation that writes a color.
// Every brand and product name here is invented.

export type Veredito = "combina" | "ressalva" | "outra" | "incerto";

export type Pergunta = {
  id: string;
  texto: string;
  resposta: string;
  fonte: string;
  /** The store does not say: the answer is honest and the question goes to the report. */
  lacuna?: boolean;
};

export type Motivo = { a_favor: boolean; texto: string };

export type Produto = {
  id: string;
  categoria: "base" | "skincare" | "perfume" | "complemento";
  nome: string;
  linha: string;
  preco: string;
  nota: string;
  avaliacoes: number;
  forma: "frasco" | "conta-gotas" | "perfume" | "pote";
  /** Color of the product in the drawing. Data. */
  cor: string;
  veredito: Veredito;
  selo: string;
  resumo: string;
};

export const LOJA = {
  nome: "LUME",
  categorias: ["Pele", "Skincare", "Cabelo", "Perfumes", "Boca e olhos"],
  /** The invented store's own brand colors: data about the store, not tone's interface. */
  cores: {
    fundo: "#f5f1ea",
    tinta: "#1e2a25",
    marca: "#27443a",
    sobreMarca: "#f5f1ea",
    suave: "#e6ebe4",
    detalhe: "#a8834f",
  },
};

export const TONS_BASE: { nome: string; cor: string }[] = [
  { nome: "10F", cor: "#f2d6c4" },
  { nome: "15N", cor: "#ecc9b0" },
  { nome: "20Q", cor: "#e4bb98" },
  { nome: "25N", cor: "#d9aa86" },
  { nome: "30F", cor: "#c99a7c" },
  { nome: "32Q", cor: "#c28d62" },
  { nome: "35N", cor: "#b07c58" },
  { nome: "40Q", cor: "#9c6943" },
  { nome: "45N", cor: "#865638" },
  { nome: "50Q", cor: "#6e4428" },
  { nome: "55N", cor: "#5a3622" },
  { nome: "60Q", cor: "#45291a" },
];

export const TOM_INDICADO = "32Q";

export const PRODUTOS: Produto[] = [
  {
    id: "segunda-pele",
    categoria: "base",
    nome: "Base Segunda Pele",
    linha: "Matte natural, 30 ml",
    preco: "R$ 89,90",
    nota: "4,6",
    avaliacoes: 41,
    forma: "frasco",
    cor: "#c28d62",
    veredito: "combina",
    selo: "Combina",
    resumo: "Matte natural, segura a oleosidade e não transfere.",
  },
  {
    id: "cobertura-total",
    categoria: "base",
    nome: "Base Cobertura Total",
    linha: "Alta cobertura, 30 ml",
    preco: "R$ 99,90",
    nota: "4,5",
    avaliacoes: 63,
    forma: "frasco",
    cor: "#b9845c",
    veredito: "combina",
    selo: "Combina",
    resumo: "Cobre manchas sem craquelar. Mais pesada que a Segunda Pele.",
  },
  {
    id: "glow",
    categoria: "base",
    nome: "Base Glow Sérum",
    linha: "Luminosa, 30 ml",
    preco: "R$ 94,90",
    nota: "4,7",
    avaliacoes: 28,
    forma: "conta-gotas",
    cor: "#c9966b",
    veredito: "ressalva",
    selo: "Combina, com ressalva",
    resumo: "O brilho pode aparecer na testa no fim do dia.",
  },
  {
    id: "skin-tint",
    categoria: "base",
    nome: "Skin Tint FPS 30",
    linha: "Cobertura leve, 40 ml",
    preco: "R$ 74,90",
    nota: "4,4",
    avaliacoes: 52,
    forma: "frasco",
    cor: "#cf9f78",
    veredito: "ressalva",
    selo: "Combina, com ressalva",
    resumo: "Leve demais se você quer cobrir manchas.",
  },
  {
    id: "hidra",
    categoria: "base",
    nome: "Base Hidra Cremosa",
    linha: "Acabamento acetinado, 30 ml",
    preco: "R$ 84,90",
    nota: "4,3",
    avaliacoes: 19,
    forma: "pote",
    cor: "#c69470",
    veredito: "outra",
    selo: "Melhor outra opção",
    resumo: "Feita para pele seca. Em pele oleosa, tende a brilhar.",
  },
  {
    id: "po-solto",
    categoria: "complemento",
    nome: "Pó Solto Translúcido",
    linha: "Matificante, 20 g",
    preco: "R$ 59,90",
    nota: "4,8",
    avaliacoes: 87,
    forma: "pote",
    cor: "#efe6de",
    veredito: "combina",
    selo: "Combina",
    resumo: "Segura a oleosidade do meio-dia por cima da base.",
  },
  {
    id: "serum-c",
    categoria: "skincare",
    nome: "Sérum Vitamina C 10%",
    linha: "Antioxidante, 30 ml",
    preco: "R$ 119,90",
    nota: "4,6",
    avaliacoes: 74,
    forma: "conta-gotas",
    cor: "#f0b35a",
    veredito: "ressalva",
    selo: "Combina, com um cuidado",
    resumo: "Textura em gel, para pele oleosa. Não use junto do retinol.",
  },
  {
    id: "ambar-noir",
    categoria: "perfume",
    nome: "Âmbar Noir",
    linha: "Eau de parfum, 50 ml",
    preco: "R$ 229,90",
    nota: "4,5",
    avaliacoes: 26,
    forma: "perfume",
    cor: "#b5733a",
    veredito: "incerto",
    selo: "Ainda sem certeza",
    resumo: "Amadeirado com âmbar. Doce na primeira hora.",
  },
];

export const produto = (id: string) => PRODUTOS.find((p) => p.id === id) ?? PRODUTOS[0];

/** What tone says on the product page, per product. */
export const VEREDITOS: Record<
  string,
  { titulo: string; motivos: Motivo[]; confianca: string; perguntas: Pergunta[]; alternativas: string[] }
> = {
  "segunda-pele": {
    titulo: "O 32Q é o seu tom nesta base.",
    motivos: [
      { a_favor: true, texto: "Equivale ao tom 230 da Aurora Matte, que você usa: mesma profundidade, fundo dourado." },
      { a_favor: true, texto: "Acabamento matte natural, feito para pele oleosa." },
      { a_favor: true, texto: "Não transfere: 29 de 41 avaliações dizem que não mancha a máscara." },
      { a_favor: false, texto: "Pode escurecer um pouco em pele oleosa (6 de 41 avaliações). Entre dois tons, fique com o mais claro." },
    ],
    confianca: "Confiança alta: tom traduzido pela cartela das duas marcas e por 41 avaliações.",
    perguntas: [
      {
        id: "oxida",
        texto: "Oxida?",
        resposta:
          "Um pouco, em pele oleosa: 6 de 41 avaliações dizem que escurece depois de uma hora. Nenhuma avaliação de pele seca cita isso.",
        fonte: "Avaliações da loja",
      },
      {
        id: "transfere",
        texto: "Transfere na máscara?",
        resposta:
          "Pouco. A marca diz que fixa em 3 minutos, e 29 de 41 avaliações dizem que não mancha a máscara nem a gola.",
        fonte: "Ficha do produto e avaliações",
      },
      {
        id: "dura",
        texto: "Dura o dia todo em pele oleosa?",
        resposta:
          "A marca promete 16 horas. Entre quem tem pele oleosa, 14 de 18 avaliações dizem que dura o expediente com pó por cima.",
        fonte: "Ficha do produto e avaliações",
      },
      {
        id: "madura",
        texto: "Serve para pele madura?",
        resposta:
          "Pode marcar linhas em camada grossa: 4 avaliações de pele madura pedem hidratante antes. A Glow Sérum costuma ir melhor nesse caso.",
        fonte: "Avaliações da loja",
      },
      {
        id: "fragrancia",
        texto: "Tem fragrância?",
        resposta:
          "A loja não informa, e a lista de ingredientes não está na página. Prefiro não chutar. Essa dúvida foi para o relatório da Lume.",
        fonte: "Sem fonte",
        lacuna: true,
      },
    ],
    alternativas: ["cobertura-total", "glow"],
  },
  "serum-c": {
    titulo: "Combina com a sua pele, com um cuidado na rotina.",
    motivos: [
      { a_favor: true, texto: "Textura em gel e não comedogênico, bom para pele oleosa." },
      { a_favor: true, texto: "Vitamina C a 10%: concentração de entrada, boa para começar." },
      { a_favor: false, texto: "Você usa retinol à noite. Passe este de manhã e o retinol só à noite, nunca juntos." },
    ],
    confianca: "Confiança alta: ficha da marca e regra de combinação de ativos revisada.",
    perguntas: [
      {
        id: "dia",
        texto: "Posso usar de dia?",
        resposta: "Pode, e é o melhor horário para ele. Use protetor solar por cima.",
        fonte: "Ficha do produto",
      },
      {
        id: "espinha",
        texto: "Pode dar espinha?",
        resposta:
          "Em 5 de 74 avaliações, a pele ficou com mais espinhas nas duas primeiras semanas e depois melhorou. Se arder ou coçar, pare.",
        fonte: "Avaliações da loja",
      },
      {
        id: "gravidez",
        texto: "Posso usar na gravidez?",
        resposta:
          "Isso quem responde é o seu médico. A embalagem não traz restrição. Eu não guardo essa pergunta nem a sua resposta.",
        fonte: "Rótulo",
      },
    ],
    alternativas: [],
  },
  "ambar-noir": {
    titulo: "Parecido com o que você ama, mais doce no começo.",
    motivos: [
      { a_favor: true, texto: "Fundo amadeirado com âmbar, a mesma família do perfume que você ama." },
      { a_favor: true, texto: "Fixa bem: 19 de 26 avaliações falam em mais de 8 horas na pele." },
      { a_favor: false, texto: "É doce na primeira hora: 11 de 26 avaliações dizem “adocicado” na saída." },
    ],
    confianca: "Confiança média: perfume depende da pele. Se puder, prove a miniatura de 10 ml antes.",
    perguntas: [
      {
        id: "fixa",
        texto: "Fixa o dia todo?",
        resposta: "Na pele, sim: 19 de 26 avaliações falam em mais de 8 horas. Na roupa, dura mais.",
        fonte: "Avaliações da loja",
      },
      {
        id: "projeta",
        texto: "Projeta muito?",
        resposta:
          "Projeção média: quem está perto sente nas primeiras horas, depois fica mais junto da pele. Fixação e projeção são coisas diferentes.",
        fonte: "Avaliações da loja",
      },
      {
        id: "calor",
        texto: "Dá para usar no calor?",
        resposta: "Pode pesar no calor de dia. 7 avaliações dizem que preferem à noite ou no frio.",
        fonte: "Avaliações da loja",
      },
    ],
    alternativas: [],
  },
};

/** What the verdict says when she picks another shade than the one tone found. */
export function vereditoDoTom(tom: string): { veredito: Veredito; texto: string } {
  const i = TONS_BASE.findIndex((t) => t.nome === tom);
  const alvo = TONS_BASE.findIndex((t) => t.nome === TOM_INDICADO);
  const d = i - alvo;
  if (d === 0) return { veredito: "combina", texto: `O ${tom} é o seu tom nesta base.` };
  if (Math.abs(d) === 1)
    return {
      veredito: "ressalva",
      texto: `O ${tom} fica meio tom ${d > 0 ? "mais escuro" : "mais claro"} que o seu. ${
        d > 0 ? "Como esta base escurece um pouco em pele oleosa, eu ficaria no 32Q." : "Pode funcionar se você gosta de um acabamento mais leve no rosto."
      }`,
    };
  return {
    veredito: "outra",
    texto: `O ${tom} fica ${Math.abs(d)} tons ${d > 0 ? "mais escuro" : "mais claro"} que o 230 da Aurora Matte. O seu aqui é o 32Q.`,
  };
}

/** The rest of a real product page: description, use, ingredients, reviews. */
export const PAGINA_BASE = {
  migalhas: ["Início", "Pele", "Bases"],
  parcelas: "ou 3x de R$ 29,97 sem juros",
  pix: "R$ 85,40 no Pix (5% off)",
  frete: "Frete grátis acima de R$ 149",
  troca: "Troca de tom grátis em 30 dias, mesmo aberta",
  descricao:
    "A Segunda Pele é uma base líquida de cobertura média e acabamento matte natural. Controla a oleosidade por até 16 horas sem pesar e não transfere depois de fixar.",
  modoDeUso: "Aplique sobre a pele hidratada com pincel ou esponja úmida, do centro do rosto para fora. Construa em camadas finas.",
  ingredientes: "Aqua, Cyclopentasiloxane, Dimethicone, Isododecane, Titanium Dioxide, Iron Oxides, Silica, Niacinamide…",
  distribuicao: [
    [5, 68],
    [4, 22],
    [3, 6],
    [2, 2],
    [1, 2],
  ] as [number, number][],
  avaliacoes: [
    { nome: "Carla M.", pele: "Pele oleosa", nota: 5, texto: "Segura o brilho até o fim do expediente. Usei o 32Q e ficou perfeito." },
    { nome: "Júlia R.", pele: "Pele mista", nota: 4, texto: "Escurece um pouquinho depois de uma hora. Se ficar entre dois, vá no mais claro." },
    { nome: "Patrícia S.", pele: "Pele madura", nota: 4, texto: "Bonita, mas marca as linhas se passar muito. Hidratante antes faz diferença." },
  ],
};

/** Attributes for the side-by-side comparison of bases. */
export const COMPARACAO: { atributo: string; valores: Record<string, string>; vence?: string }[] = [
  { atributo: "Acabamento", valores: { "segunda-pele": "Matte natural", "cobertura-total": "Matte", glow: "Luminoso", "skin-tint": "Natural", hidra: "Acetinado" } },
  { atributo: "Cobertura", valores: { "segunda-pele": "Média", "cobertura-total": "Alta", glow: "Média", "skin-tint": "Leve", hidra: "Média" } },
  { atributo: "Transfere?", valores: { "segunda-pele": "Pouco (29 de 41)", "cobertura-total": "Pouco", glow: "Sim, um pouco", "skin-tint": "Sim", hidra: "Sim" }, vence: "segunda-pele" },
  { atributo: "Em pele oleosa", valores: { "segunda-pele": "Segura o dia", "cobertura-total": "Segura o dia", glow: "Brilha na testa", "skin-tint": "Brilha à tarde", hidra: "Brilha cedo" }, vence: "segunda-pele" },
  { atributo: "Oxida?", valores: { "segunda-pele": "Um pouco", "cobertura-total": "Não citado", glow: "Não citado", "skin-tint": "Não citado", hidra: "Um pouco" } },
  { atributo: "Preço", valores: { "segunda-pele": "R$ 89,90", "cobertura-total": "R$ 99,90", glow: "R$ 94,90", "skin-tint": "R$ 74,90", hidra: "R$ 84,90" } },
];

/** Typed questions the open chat knows how to answer in the simulation. */
export const CHAT_RESPOSTAS: { chave: RegExp; resposta: string }[] = [
  { chave: /oxid|escurec/i, resposta: "Um pouco, em pele oleosa: 6 de 41 avaliações dizem que escurece depois de uma hora. Por isso eu fiquei no 32Q e não no 35N." },
  { chave: /calor|praia|suor/i, resposta: "No calor ela segura melhor com o Pó Solto por cima. 9 avaliações de quem mora no Nordeste dizem que dura até o almoço sem pó e o dia todo com ele." },
  { chave: /esponja|pincel|aplica/i, resposta: "Com esponja úmida o acabamento fica mais natural e a cobertura mais leve. Com pincel, cobre mais. A marca recomenda camadas finas." },
  { chave: /melasma|mancha/i, resposta: "Ela cobre manchas leves. Para melasma mais marcado, a Cobertura Total no mesmo 32Q cobre mais, sem craquelar segundo 21 avaliações." },
  { chave: /vegan|cruelty|animal/i, resposta: "A loja não informa se é vegana. Prefiro não chutar. Essa dúvida foi para o relatório da Lume." },
];
export const CHAT_SUGESTOES = ["E no calor, segura?", "Cobre melasma?", "É vegana?"];

export type Fim = "comprou" | "trocou" | "saiu";

/** Verdicts given last week, for the store to audit. Sessions are anonymous. */
export const VEREDITOS_DADOS: {
  quando: string;
  produto: string;
  perfil: string;
  nivel: Veredito;
  veredito: string;
  disse: string;
  perguntas: string[];
  fim: Fim;
  resultado: string;
}[] = [
  {
    quando: "Hoje, 14:32",
    produto: "Base Segunda Pele",
    perfil: "Usa Aurora Matte 230 · pele oleosa",
    nivel: "combina",
    veredito: "Combina · 32Q",
    disse: "O 32Q é o seu tom nesta base. Equivale ao 230 da Aurora Matte; matte natural para pele oleosa; pode escurecer um pouco, então entre dois tons fique no mais claro.",
    perguntas: ["Oxida?", "Transfere na máscara?"],
    fim: "comprou",
    resultado: "Comprou no 32Q",
  },
  {
    quando: "Hoje, 13:05",
    produto: "Base Hidra Cremosa",
    perfil: "Usa Bela Pele 7 · pele oleosa",
    nivel: "outra",
    veredito: "Melhor outra opção",
    disse: "Esta base foi feita para pele seca e tende a brilhar em pele oleosa. Para você, a Segunda Pele no 32Q segura o dia.",
    perguntas: ["Brilha no calor?"],
    fim: "trocou",
    resultado: "Levou a Segunda Pele",
  },
  {
    quando: "Hoje, 11:47",
    produto: "Âmbar Noir",
    perfil: "Ama amadeirados",
    nivel: "ressalva",
    veredito: "Combina, com ressalva",
    disse: "Parecido com o que você ama, mais doce na primeira hora. Fixa mais de 8 horas. Se puder, prove a miniatura antes.",
    perguntas: ["Fixa o dia todo?", "Projeta muito?"],
    fim: "trocou",
    resultado: "Levou a miniatura",
  },
  {
    quando: "Ontem, 22:10",
    produto: "Sérum Vitamina C 10%",
    perfil: "Pele oleosa · usa retinol à noite",
    nivel: "ressalva",
    veredito: "Combina, com um cuidado",
    disse: "Combina com a sua pele. Como você usa retinol à noite, passe este de manhã e nunca junto.",
    perguntas: ["Posso usar de dia?"],
    fim: "comprou",
    resultado: "Comprou",
  },
  {
    quando: "Ontem, 19:58",
    produto: "Base Segunda Pele",
    perfil: "Sem base de referência · pele seca",
    nivel: "incerto",
    veredito: "Ainda sem certeza",
    disse: "Sem uma base de referência eu não consigo dizer o tom com segurança. Perguntei qual base ela usa hoje; ela não respondeu.",
    perguntas: ["Tem fragrância?"],
    fim: "saiu",
    resultado: "Saiu sem comprar",
  },
];

export type Atributo = { nome: string; valor: string; fonte: string; confianca: "alta" | "média" | "baixa" | "lacuna" };

/** The store's product sheets. The ones with open attributes wait for review. */
export const FICHAS: { id: string; produto: string; sub: string; motivo?: string; atributos: Atributo[] }[] = [
  {
    id: "hidra",
    produto: "Base Hidra Cremosa",
    sub: "Base",
    motivo: "Subtom estimado só pela foto; fragrância sem fonte",
    atributos: [
      { nome: "Acabamento", valor: "Acetinado", fonte: "Descrição da marca", confianca: "alta" },
      { nome: "Cobertura", valor: "Média", fonte: "Descrição da marca", confianca: "alta" },
      { nome: "Indicada para", valor: "Pele seca e normal", fonte: "Descrição e 12 avaliações", confianca: "alta" },
      { nome: "Subtom da cartela", valor: "Quente (estimado)", fonte: "Só a foto do produto", confianca: "baixa" },
      { nome: "Oxida?", valor: "Um pouco", fonte: "3 de 19 avaliações", confianca: "média" },
      { nome: "Fragrância", valor: "Não informada", fonte: "Sem fonte", confianca: "lacuna" },
    ],
  },
  {
    id: "glow",
    produto: "Base Glow Sérum",
    sub: "Base",
    motivo: "Equivalência com a Bela Pele Fluida estimada",
    atributos: [
      { nome: "Acabamento", valor: "Luminoso", fonte: "Descrição da marca", confianca: "alta" },
      { nome: "Equivalência 33Q ↔ Bela Pele 7", valor: "Mesmo tom (estimado)", fonte: "Cartela das duas marcas", confianca: "baixa" },
      { nome: "Em pele oleosa", valor: "Brilha na testa", fonte: "9 de 28 avaliações", confianca: "média" },
      { nome: "Fragrância", valor: "Sem fragrância", fonte: "Lista de ingredientes", confianca: "alta" },
    ],
  },
  {
    id: "skin-tint",
    produto: "Skin Tint FPS 30",
    sub: "Base",
    motivo: "Duração: a ficha diz 8 h, as avaliações dizem 4 h",
    atributos: [
      { nome: "Cobertura", valor: "Leve", fonte: "Descrição da marca", confianca: "alta" },
      { nome: "Duração", valor: "8 h (marca) · 4 h (avaliações)", fonte: "Ficha e 17 de 52 avaliações", confianca: "baixa" },
      { nome: "FPS", valor: "30", fonte: "Rótulo", confianca: "alta" },
    ],
  },
  { id: "segunda-pele", produto: "Base Segunda Pele", sub: "Base", atributos: [] },
  { id: "cobertura-total", produto: "Base Cobertura Total", sub: "Base", atributos: [] },
  { id: "po-solto", produto: "Pó Solto Translúcido", sub: "Pele", atributos: [] },
  { id: "serum-c", produto: "Sérum Vitamina C 10%", sub: "Skincare", atributos: [] },
  { id: "ambar-noir", produto: "Âmbar Noir", sub: "Perfume", atributos: [] },
];

/** Weekly gain over the control group during the pilot, with its 95% interval. */
export const GANHO_SEMANAS = [
  { semana: "S1", ganho: 4, min: -9, max: 17 },
  { semana: "S2", ganho: 9, min: -3, max: 21 },
  { semana: "S3", ganho: 12, min: 1, max: 23 },
  { semana: "S4", ganho: 14, min: 4, max: 24 },
  { semana: "S5", ganho: 16, min: 7, max: 25 },
  { semana: "S6", ganho: 15, min: 6, max: 24 },
];

export const MAPA_DUVIDAS = [
  { grupo: "Qual é o meu tom nesta marca?", peso: 100, fontes: "Google, perguntas da loja", liga: "Equivalência de tom", tipo: "Pergunta âncora" },
  { grupo: "Oxida / escurece no rosto?", peso: 64, fontes: "Google, avaliações", liga: "Oxidação (das avaliações)", tipo: "Pergunta pronta" },
  { grupo: "Transfere na máscara e na roupa?", peso: 52, fontes: "Google, avaliações", liga: "Transferência", tipo: "Filtro" },
  { grupo: "Craquela em pele madura ou seca?", peso: 41, fontes: "Google, Reclame Aqui", liga: "Textura e indicação", tipo: "Filtro" },
  { grupo: "Segura oleosidade o dia todo?", peso: 38, fontes: "Google, avaliações", liga: "Duração em pele oleosa", tipo: "Pergunta do perfil" },
  { grupo: "Tem fragrância?", peso: 22, fontes: "Perguntas da loja", liga: "Fragrância", tipo: "Lacuna da loja" },
];
