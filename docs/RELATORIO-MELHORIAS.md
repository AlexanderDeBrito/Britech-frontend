# Relatório: melhorias do site (dezembro de 2026)

Tudo foi feito na branch `claude/ecstatic-carson-uiquil` e está num PR. Nada foi publicado sem a aprovação do Alexander.

## Fase 1: correções e cartas escondidas

| Página ou arquivo | O que mudou |
|---|---|
| `/privacidade/` (`pages/Privacidade.tsx`) | Saíram os 3 marcadores [CONFIRMAR]. O controlador agora é ALEXANDER L DE BRITO LTDA ("Britech Soluções"), com o endereço público. O canal do titular é contato@britechsolucoes.com. A política explica o atendimento do Allegro IA no WhatsApp: finalidade, base legal e os provedores de IA. O CRM aparece sem nome. Data atualizada. |
| Rodapé (`components/Footer.tsx`) | Inclui o endereço público (Rua República Argentina, 100, Ponta Aguda, Blumenau/SC, CEP 89050-100), o Instagram @britechsolucoes, o LinkedIn e uma coluna "Produtos": Allegro IA, Lume para agências, Escudo IA e Razão. O CNPJ entra sozinho quando a constante `CNPJ` for preenchida em `lib/contact.ts`. |
| Escudo IA | Link no rodapé, em `/produtos/` e na home, e a página entrou no sitemap. Ela continua sendo o app próprio dela, publicado fora deste projeto, por isso o link é comum, sem navegação interna. |
| `/produtos/allegro-ia/` (nova) | Oferta: persona humanizada, regras da empresa, triagem e qualificação, e o time chamado com o resumo. A prova é "o WhatsApp oficial da Britech é atendido pelo Allegro IA". Conversa marcada como exemplo ilustrativo. Sem cliente, número ou preço. |
| `/produtos/lume/` (nova) | Oferta para agências: para quem é, como funciona, recursos e link para o case. Sem preço e sem plano. |
| `/produtos/` | Lista Allegro IA, Lume, Razão e Escudo IA, cada um com o seu status. |
| SEO (`lib/seo.ts`) | Endereço completo, razão social e Instagram no JSON-LD. Páginas novas com Service ou SoftwareApplication. O sitemap tem 15 URLs. |

## Fase 2: hero e dor

- **Headline:** as 3 opções estão em `lib/content.ts` (`HEADLINES`). O site **continua com a headline atual** até você escolher. Para publicar, troque `HEADLINE_ATIVA` para `'a'`, `'b'` ou `'c'`.
  - **A.** "Quanto a sua empresa perde por mês com lead sem resposta e tarefa manual?" / "A gente encontra onde está o dinheiro parado e constrói o sistema, o site ou a automação que resolve. Com IA que segue regra, não inventa e chama o time quando precisa."
  - **B.** "Lead sem resposta e tarefa manual custam caro. A gente resolve os dois" / "Atendimento no WhatsApp na hora, follow-up que ninguém esquece e menos planilha na rotina. Sistemas, sites e automações com IA que segue regra, não inventa e chama o time quando precisa."
  - **C.** "Pare de perder venda por demora no WhatsApp e retrabalho na planilha" / "Cada lead esquecido e cada hora copiando dado de um lugar para outro sai do seu faturamento. A Britech automatiza isso com IA que segue regra, não inventa e chama o time quando precisa."
- **Painel de operação** (`components/OperationPanel.tsx`): não encontrei nenhuma fonte de números reais no código, então o painel mostra só tipos de evento, sem número nem horário, marcado como "Exemplo ilustrativo". Quando houver números aprovados e com fonte, eles entram em `PAINEL_METRICAS` e o painel passa a mostrar os números.
- **Segmentos** (`components/Segments.tsx`): clínicas, agências, distribuidoras e indústria, e serviços. Cada card traz a dor, o que a Britech faz e um WhatsApp com mensagem que cita o segmento.

## Fase 3: conversão e recorrência

- **Calculadora de ROI** (`components/RoiCalculator.tsx`, na home):
  - controles: pessoas, horas manuais, custo da hora, parte automatizável, leads sem resposta rápida, taxa de compra e valor da venda;
  - resultados: o custo mensal das tarefas manuais, o potencial de economia e as vendas que podem estar ficando na mesa;
  - as premissas e o aviso de estimativa ficam na tela;
  - os botões levam ao formulário de diagnóstico ou ao WhatsApp.
- **Método nomeado:** "Método Britech" (`lib/content.ts`), com 4 etapas: diagnóstico grátis, proposta por escrito, implantação em etapas e operação acompanhada. A mensalidade agora é descrita como operação acompanhada, não como manutenção. Aparece na home, em serviços e no diagnóstico.
- **Com ou sem API** (`components/IntegrationPaths.tsx`, na home e em serviços): quando o sistema tem API, a gente integra; quando não tem, opera na tela com monitoramento; quando o sistema não existe ou não serve, a Britech constrói.
- **Depoimentos** (`lib/testimonials.ts` + `components/Testimonials.tsx`): a estrutura está pronta, com o campo de autorização obrigatório. A lista está vazia, então a seção não aparece. Os cases continuam como estavam.

## Aguardando decisão do Alexander

1. Qual headline publicar (A, B ou C).
2. Que números reais podem aparecer no painel do hero, e de qual fonte.
3. Se o CNPJ vai para o rodapé e para a política: preencher `CNPJ` em `lib/contact.ts`.
4. Preços e planos da Lume e do Allegro IA: hoje não há nenhum no site.
5. Depoimentos: só de cliente real, com autorização por escrito.
6. O nome "Método Britech" é uma proposta. Pode trocar por outro.

## Dados que não consegui verificar

- O CNPJ não está no repositório.
- O nome do encarregado de dados: a política usa o canal contato@britechsolucoes.com, sem citar uma pessoa.
- O nome do CRM e dos provedores de IA usados pelo Allegro IA: a política fala deles de forma genérica. Vale nomear quando estiver confirmado.
- A conta do Instagram @britechsolucoes: não abri o perfil daqui porque a rede desta sessão bloqueia o instagram.com.
- O conteúdo do Escudo IA foi resumido a partir da página publicada, que está fora deste repositório.

## Verificação

- `pnpm check` e `pnpm build` passaram, com 15 URLs no sitemap.
- Prints no desktop e no celular de `/`, `/produtos/`, `/produtos/allegro-ia/`, `/produtos/lume/`, `/privacidade/` e `/servicos/`: sem erro no console e sem rolagem lateral.
- Lighthouse no celular:

| Página | Performance | Outras categorias |
|---|---|---|
| Home | 97 | 100 |
| Allegro IA | 100 | 100 |
| Lume | 100 | 100 |
| Produtos | 100 | 100 |

- Lighthouse no desktop: a home teve 100 em tudo.
