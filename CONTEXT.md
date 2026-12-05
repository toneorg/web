# tone (site)

Desde 02/12/2026 a tone é o "Sizebay para base": recomenda o tom certo de base na página de produto da loja da marca, a partir da base que a cliente já usa, e o lojista acompanha os resultados num painel. O B2C (chat, painéis, lista de espera) saiu deste site. Desde 05/12/2026 a página principal apresenta a tone como recomendação de produto na página da loja, com a base como a categoria vendida hoje; perfume e carregador aparecem só como demonstração das próximas categorias.

O glossário do produto (Loja, Lojista, Cliente, Linha, Tom, Âncora, Quiz, Recomendação, Grupo de controle, Faixa, Piloto…) mora no `CONTEXT.md` do repositório `toneorg/tone`. Este site usa aqueles termos; se precisar de um novo, proponha lá.

Termos só deste site:

**Página principal**:
A home (`/`). Vende a tone a lojas online com site próprio, a começar pelas de maquiagem e termina no pedido de demo. A copy está em `docs/copy/landing.md`.
_Avoid_: página B2B, página para lojas (`/lojas` agora redireciona para `/`)

**Pedido de demo**:
O formulário da página principal. Vai para `/api/piloto`, que repassa a entrada ao webhook de leads (`LEADS_WEBHOOK_URL`).
_Avoid_: lista de espera, cadastro
