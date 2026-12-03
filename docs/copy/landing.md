# Copy da página principal

Fonte da copy de `/` (a home B2B, toneorg/tone#33). Desde 02/12/2026 a tone é o "Sizebay para base": a home fala com marcas de maquiagem com loja própria. `/lojas` redireciona para `/`; `/lojas/simulacao` virou `/demo`, a loja fictícia com a tone de verdade (toneorg/tone#34).

O vocabulário segue `CONTEXT.md` do `toneorg/tone` (Loja, Lojista, Cliente, Linha, Tom, Âncora, Quiz, Recomendação, Grupo de controle, Faixa, Piloto). Na página, os termos vão em minúscula ("grupo de controle", "faixa", "piloto").

Regras:

- Português do Brasil, frases curtas, sem jargão. "IA" nunca em título. A Cliente é "ela" ("a cliente" na primeira menção); a tone é chamada pelo nome, para não confundir as duas.
- Nenhuma escala, amostra ou cor de pele, nenhum rosto. Um Tom aparece pelo nome (25N), nunca pintado.
- Nenhum logo, depoimento ou nome de cliente antes de um cliente de verdade. Lojas, Linhas e marcas dos exemplos são fictícias (LUME, Base Segunda Pele, Brisa Matte, Aurora Cobertura, Sol Sérum) e a página diz isso.
- Nenhum número sem fonte. Número de fora do Brasil diz que é de fora. Valores das Faixas não aparecem até serem decididos.

---

Desde 03/12/2026 a página é desenhada com o kit do tasteskill (uma seção por tela, desenhos da loja, do Widget e do painel em HTML). A ordem e as palavras abaixo são as da página; mude aqui e em `src/app/(home)/page.tsx` juntos.

**Título da aba:** tone: recomendação de tom de base para lojas online de maquiagem
**Descrição:** A tone indica o tom certo de base na página do produto da sua loja, a partir da base que a cliente já usa, e mede o resultado contra um grupo de controle.

### Navegação
tone · Produto · Painel · Preço · Perguntas · **Agende uma demo**

### Abertura
- Título: **Recomendação de tom de base para lojas online**
- Texto: A cliente diz qual base já usa, de qualquer marca, e a tone indica o tom da sua na página do produto. Piloto de 30 dias sem custo.
- Botões: **Agende uma demo** · Experimente numa loja (`/demo`)
- Linha: Na Shopify ou em qualquer plataforma. Sem foto e sem câmera.
- Desenho (loja fictícia): a página da Base Segunda Pele na LUME, "Escolha o tom" (10N a 45N), **Descubra seu tom** e Adicionar ao carrinho; ao lado, o cartão **Seu tom nesta base: 25N** · Confiança alta, cujas linhas chegam uma a uma: Mais perto da sua Brisa Matte 220 · Mesmo subtom: neutro · 25N no carrinho.

### Como funciona (`#como-funciona`, os passos ficam presos enquanto a página rola)
- Título: **Da base que ela usa ao tom no carrinho**
1. **Ela diz qual base já usa.** O botão "Descubra seu tom" pergunta a base de que ela gosta, de qualquer marca. Quem não usa base responde perguntas em palavras. (Desenho: *Qual base você já usa e gosta?*, a busca "Brisa Ma", Brisa Matte 220, Brisa Matte 230, Brisa Sérum 220, "Não achei a minha · Não uso base".)
2. **A tone indica o tom da linha.** O tom mais próximo, com o porquê em uma frase e até duas alternativas. Se nenhum tom serve, a tone diz isso. (Desenho: *Seu tom na Segunda Pele* **25N** · Confiança alta, o porquê e "Também pode servir: 20N".)
3. **Ela compra no tom certo.** O tom vai para o carrinho sem ela sair da página. Nas outras bases da loja, o tom dela já aparece. (Desenho: "Seu tom nesta base: 25N", "25N no carrinho", "Também na Base Sérum: 25N".)

### O que a loja vê (`#painel`)
- Título: **No painel, o que acontece com cada tom**
- Texto: Os tons mais recomendados por linha, os pedidos de tons sem estoque e as marcas de onde vêm as suas clientes. Tudo agregado: o painel mostra padrões, nunca quem é ela. · Ver como a tone mede
- Desenho: o painel da LUME em "Tons e âncoras": a lista das linhas (tom mais recomendado, âncora mais citada, estoque) e, aberta, a Base Segunda Pele com as barras dos tons mais recomendados (relativas, sem números), "Pedido sem estoque" no 30N e as bases que as clientes citam.

### O problema (`#problema`, o título em letra que se move)
- Título: **Base é difícil de comprar online**
- Texto: Numa pesquisa no Reino Unido, 81% disseram que base é a maquiagem mais difícil de comprar online, e 40% já jogaram fora maquiagem na cor errada.¹ No Brasil, ninguém mediu ainda: o piloto mede na sua loja.
- Nota: ¹ Pesquisa da WUNDER2, Reino Unido, 2021. São números de fora do Brasil. (`toneorg/tone`, `docs/pesquisa/concorrentes.md`)

### Medição (`#medicao`)
- Título: **Resultado na sua loja, medido contra um grupo de controle**
- Texto: Uma parte fixa dos visitantes não vê o botão. A tone compara a conversão e a receita por visitante dos dois grupos, com intervalo de confiança.
- 15% dos visitantes no grupo de controle, se você não mudar. · Venda de quem só tocou no botão não conta como da tone. · Com menos de 20 clientes, o painel diz "amostra pequena". (`docs/spec/mvp.md`, RF-105 e RF-805)
- Desenho: Receita por visitante, com a tone contra o grupo de controle, intervalo de 95%; Conversão e Tom certo com "Amostra pequena". Barras sem números.

### Preço e piloto (`#piloto`)
- Título: **Primeiro o piloto na sua loja, depois a mensalidade**
- Texto: Você vê o resultado na sua loja antes de pagar. Nos dois, o painel e o grupo de controle. · Ler as perguntas
- **Piloto de 30 dias** · Para ver a tone na sua loja · Sem custo · [Agende uma demo]: o catálogo e a cor de cada tom pelo time tone; o botão instalado com a cara da sua marca; a tone no ar com o grupo de controle desde o primeiro dia; o resultado no painel ao fim dos 30 dias; você decide se continua.
- **Mensalidade por faixa** · Depois do piloto, se você continuar · Por faixa · [Experimente numa loja]: cada faixa tem um teto de recomendações por mês; conta uma recomendação quando ela vê o tom indicado; recarregar a página no mesmo dia não conta de novo; você escolhe a faixa que cabe no movimento da loja; os valores, a gente mostra na demo.

### Instalação (`#instalacao`)
- Título: **A instalação fica com o time tone.** Você não precisa de time técnico.
- **Instala em qualquer loja.** Na Shopify, um app. Nas outras plataformas, um script que o time tone instala. (Diagrama: tone ao centro, Shopify, VTEX, WooCommerce, Nuvemshop e Outras lojas.)
- **Prepara o catálogo de bases.** O time tone importa as suas bases e define a cor, a profundidade e o subtom de cada tom. (Desenho: a lista "Preparação da LUME".)
- **Segue a cara da sua loja.** O botão e a janela usam as cores, a fonte e os textos da loja, com um "por tone" discreto.

### Perguntas (`#perguntas`)
- Título: **Perguntas das lojas** · Sobre a cliente, os dados e o seu site. · Ler a nota de privacidade
- **A tone pede foto ou selfie?** Não. Nem foto, nem câmera, nem escala de cor de pele. A tone parte da base que a cliente já usa ou de perguntas em palavras.
- **E se ela não usa base nenhuma?** Ela responde até cinco perguntas, cada uma com "não sei". A tone mostra os dois tons mais prováveis e avisa que a confiança é menor.
- **Minha loja precisa de time técnico?** Não. O time tone importa o catálogo, define a cor de cada tom, instala o botão e ajusta a aparência com você.
- **O botão deixa a loja mais lenta?** O script carrega depois do conteúdo e a janela só abre no toque. Se algo falhar, o botão some e a loja segue igual.
- **Que dados a tone guarda?** Só a base que ela citou e as respostas do quiz, com o consentimento dela, por até 180 dias. A loja é a controladora; a tone, a operadora.

### Formulário (`#demo`)
- Título: **Uma demo com as bases da sua loja**
- Texto: Conte sobre a sua loja. A gente responde em até dois dias úteis para marcar a conversa e mostrar a tone com as suas bases.
- Plataformas: Shopify, por um app · VTEX, por um script · WooCommerce, por um script · Nuvemshop, Tray e outras, por um script.
- Campos: Seu nome · E-mail de trabalho · Site da loja · Plataforma · Visitas por mês · WhatsApp, se preferir conversar por lá (opcional). Cada campo diz o que corrigir.
- Botão: **Agende uma demo**
- Enviado: Pedido de demo recebido. A gente responde em até dois dias úteis.
- Falha: Não deu para enviar agora. Tente de novo em instantes ou escreva para {e-mail de contato}.

### Fechamento e rodapé
- **Veja a tone com as bases da sua loja** · Depois da demo, o piloto de 30 dias sem custo. · [Agende uma demo] · a palavra "tone" grande.
- tone · O tom certo de base, na página do produto. · Produto, Preço e Perguntas com os links da página, Loja de demonstração, Privacidade · © 2026 tone · Feita em São Paulo, 2026. · LUME, Brisa e as outras marcas nas telas desta página são fictícias.
