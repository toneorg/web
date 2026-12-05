# Copy da página principal

Fonte da copy de `/` (a home B2B, toneorg/tone#33). Desde 02/12/2026 a tone é o "Sizebay para base": a home fala com marcas de maquiagem com loja própria. `/lojas` redireciona para `/`; `/lojas/simulacao` virou `/demo`, a loja fictícia com a tone de verdade (toneorg/tone#34).

O vocabulário segue `CONTEXT.md` do `toneorg/tone` (Loja, Lojista, Cliente, Linha, Tom, Âncora, Quiz, Recomendação, Grupo de controle, Faixa, Piloto). Na página, os termos vão em minúscula ("grupo de controle", "faixa", "piloto").

Regras:

- Português do Brasil, frases curtas, sem jargão. "IA" nunca em título. A Cliente é "ela" ("a cliente" na primeira menção); a tone é chamada pelo nome, para não confundir as duas.
- Nenhuma escala, amostra ou cor de pele, nenhum rosto. Um Tom aparece pelo nome (25N), nunca pintado.
- Nenhum logo, depoimento ou nome de cliente antes de um cliente de verdade. Lojas, Linhas e marcas dos exemplos são fictícias (LUME, Base Segunda Pele, Brisa Matte, Aurora Cobertura, Sol Sérum) e a página diz isso.
- Nenhum número sem fonte. Número de fora do Brasil diz que é de fora. Valores das Faixas não aparecem até serem decididos.

---

Desde 05/12/2026 a home vende a tone como **recomendação de produto na página da loja**: cada decisão de compra ganha uma tela própria. Hoje a tone vende a de base; perfume e carregador aparecem como as próximas categorias e dizem isso (a regra do produto continua: só base). A página responde, nesta ordem, o que um lojista pergunta: o que a cliente vive, qual a dúvida, o que a tone põe na página, como chega à loja, como fica em outros produtos, o que a loja ganha, quanto custa e como começa.

A página é desenhada com o kit do tasteskill (uma seção por tela, desenhos da loja, do Widget e do painel em HTML). A ordem e as palavras abaixo são as da página; mude aqui e em `src/landing/home` juntos.

**Título da aba:** tone: recomendação de produto na página da sua loja, a começar pelo tom de base
**Descrição:** A cliente conta o que já usa e do que gosta, e a tone indica o produto certo na página do produto, com o porquê. Hoje, o tom de base, medido contra um grupo de controle.

### Navegação
tone · Produto · Exemplos · Ganhos · Preço · Perguntas · **Agende uma demo**

### Abertura
- Título: **Recomendação de produto na página da sua loja**
- Texto: A cliente conta o que já usa e do que gosta, e a tone indica o produto certo para ela, com o porquê. Começa pelo tom de base, com piloto de 30 dias sem custo.
- Botões: **Agende uma demo** · Experimente numa loja (`/demo`)
- Linha: Na Shopify ou em qualquer plataforma. Sem foto e sem câmera.
- Desenho animado (loja fictícia LUME), em quatro passos que se repetem, com botão de pausa e cada passo clicável: 1 Botão (Ela toca em Descubra seu tom) · 2 Pergunta (Diz a base que já usa) · 3 Resposta (Recebe o tom, com o porquê) · 4 Carrinho (Compra no tom certo).

### O problema (`#problema`, o título em letra que se move)
- Título: **Na dúvida sobre o tom da base, ela não compra**
- Texto: Numa pesquisa no Reino Unido, 81% disseram que base é a maquiagem mais difícil de comprar online, e 40% já jogaram fora maquiagem na cor errada.¹ No Brasil, o piloto mede na sua loja.
- Nota: ¹ Pesquisa da WUNDER2, Reino Unido, 2021. São números de fora do Brasil.
- Desenho, a mesma compra lado a lado. **Sem a tone:** Qual desses oito tons é o meu? · Compara fotos em outra aba · Leva dois tons, ou nenhum · ✕ Troca, ou fecha a página. **Com a tone:** Qual base você já usa? Brisa Matte 220 · Seu tom nesta base: 25N · Confiança alta, mesmo subtom · ✓ 25N no carrinho.

### O que é (`#produto`)
- Título: **O que a tone coloca na página do produto**
- Texto: Três peças, na sua loja e com a cara dela. A cliente não sai da página nem cria conta.
- 1 **Um botão na página do produto.** Ao lado da escolha de tom, com as cores e a fonte da sua loja. Se algo falhar, ele some e a loja segue igual.
- 2 **Perguntas a partir do que ela já usa.** Ela diz uma base de qualquer marca que conhece. Quem não usa base responde perguntas em palavras.
- 3 **A resposta, com o porquê.** O tom da sua linha, o motivo em uma frase e o botão de comprar. Se nenhum tom serve, a tone diz isso.
- Desenho: a página da Base Segunda Pele com as três peças numeradas; apontar um item acende a peça.

### Como funciona (`#como-funciona`, os passos ficam presos enquanto a página rola)
- Título: **Do seu catálogo à tela no ar**
1. **A tone lê o catálogo e estuda a escolha.** Importa os seus produtos e pesquisa como um especialista escolhe cada um: no caso da base, a referência, a profundidade e o subtom.
2. **Monta a tela e você aprova.** As perguntas certas, na ordem certa, com a cara da sua loja. Nada entra no ar sem a sua aprovação.
3. **Entra no ar, medida contra um grupo de controle.** O botão aparece na página do produto. Uma parte dos visitantes não o vê, para a tone mostrar o que mudou.

### Exemplos (`#exemplos`, abas que só trocam no clique)
- Título: **Uma tela própria para cada decisão de compra**
- Texto: Base, perfume e acessório pedem perguntas diferentes. Experimente as três: hoje a tone vende a de base.
- **Base** (Disponível hoje): O tom de base pela base que ela já usa. Demo: a base que ela usa (Brisa Matte, Aurora Cobertura, Sol Sérum), o tom dela, como fica (Clara, Na medida, Escura) e o tom da Segunda Pele com o porquê, a confiança e a posição na linha, sem cor. Nos extremos da linha, confiança baixa e o aviso.
- **Perfume** (Próxima categoria): O perfume pelas notas de que ela gosta. Demo da Casa Nota: famílias de notas e intensidade, o perfume indicado, o perfil por família e as notas.
- **Carregador** (Próxima categoria): A compatibilidade antes da compra. Demo da Ponto Fio: o notebook dela, o veredito (compatível, carrega devagar, não serve), conector, protocolo e potência, e o que serve.

### Ganhos (`#ganhos`)
- Título: **O que a sua loja ganha.** Cada ganho, medido na sua loja.
- **Vende mais, e você vê quanto.** Conversão e receita por visitante de quem vê a tone, contra um grupo de controle.
- **Menos compra no tom errado.** Ela leva o tom indicado, e uma pergunta depois da compra confirma se acertou.
- **Sabe o que as clientes procuram.** As bases que elas citam e os tons pedidos sem estoque, linha por linha.

### O que a loja vê (`#painel`)
- Título: **No painel, o que acontece com cada tom**
- Texto: Os tons mais recomendados por linha, os pedidos de tons sem estoque e as marcas de onde vêm as suas clientes. Tudo agregado: o painel mostra padrões, nunca quem é ela. · Ver como a tone mede
- Desenho: o painel da LUME em "Tons e âncoras": a lista das linhas (tom mais recomendado, âncora mais citada, estoque) e, aberta, a Base Segunda Pele com as barras dos tons mais recomendados (relativas, sem números), "Pedido sem estoque" no 30N e as bases que as clientes citam.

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
- **Menos dúvida na hora de comprar na sua loja** · Comece pela base: depois da demo, o piloto de 30 dias sem custo. · [Agende uma demo] · a palavra "tone" grande.
- tone · A recomendação certa, na página do produto. · Produto, Preço e Perguntas com os links da página, Loja de demonstração, Privacidade · © 2026 tone · Feita em São Paulo, 2026. · LUME, Casa Nota, Ponto Fio e as outras marcas, produtos e aparelhos nas telas desta página são fictícios.
