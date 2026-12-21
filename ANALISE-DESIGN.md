# Análise de design — site da Britech Soluções

Fase 1 da repaginação. Nada do site foi alterado ainda: este documento é só o diagnóstico e o plano.
Medições feitas em 15/12/2026 no site no ar (https://britechsolucoes.com) e no código da branch `main`.

Prints do "antes" (home):

| Tela | Primeira dobra | Página inteira |
| --- | --- | --- |
| Desktop 1280 | [antes-home-desktop-1280.jpg](docs/prints/antes-home-desktop-1280.jpg) | [página inteira](docs/prints/antes-home-desktop-1280-pagina-inteira.jpg) |
| Celular 390 | [antes-home-celular-390.jpg](docs/prints/antes-home-celular-390.jpg) | [página inteira](docs/prints/antes-home-celular-390-pagina-inteira.jpg) |

---

## 0. Antes de tudo: o que encontrei diferente do briefing

O briefing descreve uma versão mais antiga do site. O código e o site no ar já estão um passo à frente em alguns pontos, e isso muda o tamanho de algumas tarefas.

| Item do briefing | O que encontrei | O que faço |
| --- | --- | --- |
| Restos do template Manus (`vite-plugin-manus-runtime`, `ManusDialog.tsx`, OAuth em `const.ts`, hosts `.manus.computer`) | **Já foram removidos** num commit anterior (`4a2440e`). Busca por "manus" no código e no site no ar: zero. | Nada a remover. Confirmo de novo na busca final. |
| `netlify.toml` velho | **Não existe** no repositório. Sobraram duas linhas sobre Netlify no `.gitignore` e uma regra no `_redirects` escrita no formato do Netlify (ver item do `www` abaixo). | Limpo essas sobras. |
| E-mail `contato@britech.com.br` | **Já está corrigido.** O código usa `contato@britechsolucoes.com` (um lugar só: `client/src/lib/contact.ts`). No site no ar, 0 ocorrências de `britech.com.br` nas 11 páginas. | Nada a trocar. Rodo a busca final no código e no `dist` e mostro o resultado. |
| Case Troca Fácil | **Já saiu do site** num commit anterior (`3528ffb`). Não existe mais no código. | Fica fora, a não ser que você queira de volta. |
| Case Previva | Existe, com link para o site da Datainfo. | Tiro o link. **Você decide se o case fica** (pergunta no fim). |
| Política de privacidade | **Já existe** (`/privacidade/`), mas descreve o formulário antigo, que não grava nada. | Reescrevo para o formulário novo, cookies e pixels. |
| "O `www` não existe no DNS" | **Daqui o `www.britechsolucoes.com` respondeu** (código 200) com o mesmo site, **sem redirecionar** para o endereço sem `www`. A regra que deveria redirecionar está no `_redirects`, mas o Cloudflare Pages não aceita redirecionar domínio por esse arquivo, então ela não faz nada. | Só anoto, como você pediu. Não mexi no Cloudflare. O conserto é uma regra de redirecionamento no painel do Cloudflare. |
| Stack com shadcn/ui e framer-motion | O projeto tem o `components.json` do shadcn, mas **nenhum componente instalado** e **não tem framer-motion**. As animações de hoje são CSS puro. | Instalo o que for usar (Motion + componentes do Cult UI). |
| Posicionamento | O site no ar hoje fala de **"consultoria para quem constrói SaaS e B2B" + "DAG" + produto "Razão"**. O briefing não cita o Razão e mal cita o DAG. | Proponho o que fazer com essas páginas na seção 4 e pergunto no fim. |

Outros dois achados que você precisa saber:

- **O vídeo do DAG mostra a Renke.** Por volta de 1:12 a 1:20 aparece na tela "Cliente · CRM Renke · jan–set 2026" com os números 16h → 194h. Como nada da Renke pode ficar, **o vídeo sai do site** (não dá para cortar só o trecho sem estragar a narração).
- **A Renke aparece em todas as 11 páginas** do site no ar (pelo menos no rodapé, que tem o link "Case CRM Renke"). A limpeza é maior que home, `/dag` e FAQ: inclui rodapé, Serviços, Sobre, Cases, textos de SEO e o README.

O que já está bom e eu não posso piorar:

- **Velocidade.** Lighthouse hoje: celular **98** de desempenho (100 acessibilidade, 96 boas práticas, 100 SEO) e desktop **99**. A página pesa 189 kB. Sua meta (85 celular, 95 desktop) é mais baixa que o estado atual; meu objetivo é ficar acima de 90 no celular mesmo com o fundo animado.
- **SEO técnico.** Cada página já sai em HTML pronto, com título, descrição, sitemap e dados estruturados. Mantenho essa base.
- **Acessibilidade.** Nota 100 na home (94 em Contato). Mantenho link de "pular para o conteúdo", rótulos e foco visível.

---

## 1. O que está ruim hoje

### Posicionamento

- A primeira frase do site é "Construímos software — para a sua empresa e para o mercado." Ela não diz **o que** a Britech faz, **para quem**, nem **o que a pessoa ganha**.
- O site fala com dois públicos que não são o seu foco: times de tecnologia que constroem SaaS (consultoria/DAG) e escritórios de contabilidade (Razão). O dono de pequena ou média empresa que precisa de um sistema, um site ou uma automação **não se reconhece em nenhuma tela**.
- A ideia mais forte que você tem ("IA que segue regra, não inventa e chama o time quando precisa") **não aparece**.
- A home divide a atenção em duas portas com o mesmo peso (Consultoria × Produtos). Quem chega precisa escolher antes de entender.
- A maior prova do site é o case da Renke, que vai sair. Sem ele, o site fica sem prova nenhuma até entrar o case do cliente da área médica (removido do site em 20/12/2026).

### Texto

- Muito jargão para quem não é de tecnologia: "DAG", "gates", "harness", "spec", "Playwright", "revert", "idempotência", "multi-tenant".
- Os botões não combinam entre si: "Fale conosco" no menu, "Agendar diagnóstico gratuito" no corpo, "Agendar pelo WhatsApp" no diagnóstico, "Enviar pelo WhatsApp" no formulário. São quatro nomes para a mesma ação.
- A palavra "grátis" não está no botão do menu, que é o mais visto.
- Travessões e frases de efeito nos títulos ("Não são os agentes, são os gates.") funcionam para quem já conhece o assunto, não para quem está chegando.
- Números no ar que eu não tenho como confirmar: "8+ anos", "8 empresas", "Banco Central", "fundada em 2023". Ficam marcados como [CONFIRMAR].

### Hierarquia

- A home tem **10,6 telas de altura no desktop e 14,9 no celular**. É longa demais para uma página que deveria levar a um formulário.
- Tudo é cartão: a classe de "cartão de vidro" aparece **40 vezes** no código. Quando tudo está numa caixa, nada se destaca.
- Quase todo título tem um trecho em degradê azul (24 vezes). O destaque virou padrão e deixou de destacar.
- O bloco de produtos da home tem uma coluna que termina com um vazio grande embaixo, sem função.

### Cores

- A paleta atual é azul-marinho `#0B1220` + azul `#0A84FF` + **ciano neon `#00D4FF`**, que está na sua lista de proibidos. O neon aparece 22 vezes só nos componentes.
- Há **orbs** borrados flutuando no fundo do topo, **brilho** em volta de botões e cartões (10 usos) e degradê no texto. Os três estão proibidos na direção nova.
- **82 cores escritas direto nos componentes** (`bg-[#0B1220]`, `text-[#25D366]`...), em vez de usar os nomes do tema. Trocar a paleta hoje exige caçar cor por cor.
- O fundo da página inteira tem um degradê fixo azul. Dá um ar de "template de startup", longe do editorial limpo que você quer.

### Tipografia

- Uma fonte só (Plus Jakarta Sans) para título, texto e detalhe. Falta contraste entre "voz de título", "voz de leitura" e "voz técnica".
- **Maiúsculas por todo lado** (20 usos): etiqueta do topo, chamadas de seção, títulos do rodapé, slogan do logo, selo dos cases. A direção nova pede o contrário.
- Títulos em peso 700/800, pesados. No celular o título principal quebra "soft-ware" com hífen.
- A fonte vem do Google Fonts. Ela é um dos arquivos que seguram a primeira pintura da tela (o Lighthouse estima cerca de 600 ms no conjunto) e avisa o Google de cada visita antes de qualquer aceite de cookies.

### Espaçamento

- Todas as seções têm o mesmo respiro (96 a 128 px) e a mesma estrutura (chamada, título, grade de cartões). A página não tem ritmo: nenhuma seção é mais densa ou mais aberta que a outra.
- No celular, os cartões empilham um por um e a página chega a quase 15 telas.
- Não há uma escala de espaços definida; cada componente escolhe os seus valores.

### Animações

- Dois orbs flutuando sem parar no topo e um "pulso" infinito no botão do WhatsApp. Movimento constante cansa e disputa atenção com o texto.
- Cartões sobem e imagens dão zoom ao passar o mouse. É decoração sem informação.
- Não existe uma animação de entrada pensada: a página simplesmente aparece.
- Ponto positivo: já respeita quem pede menos movimento no sistema. Mantenho.

### Celular

- Na primeira tela da home **não há botão de contato**, só o WhatsApp flutuante. O botão principal fica abaixo da dobra (a 903 px numa tela de 844 px).
- O botão "Fale conosco" fica escondido dentro do menu ☰.
- O botão flutuante do WhatsApp cobre o texto dos cartões enquanto a pessoa rola.
- De 15 a 23 links por página têm área de toque menor que 40 px (principalmente no rodapé).
- Chegar ao formulário em `/contato/` exige rolar 2 telas.

### Conversão

- **Só existe formulário em `/contato/`**, e ele começa 1,6 tela abaixo do topo no desktop e 2 telas abaixo no celular.
- **O formulário não envia nada.** Ele monta um texto e abre o WhatsApp; a mensagem só chega se a pessoa apertar "enviar" lá dentro. Se ela fechar a aba, o contato se perde e ninguém fica sabendo.
- Os campos estão invertidos em relação ao que você quer: hoje o **e-mail é obrigatório** e o **telefone é opcional**.
- A página `/diagnostico/`, que é o destino do botão principal, **não tem formulário**. Ela manda para o WhatsApp ou para `/contato/`.
- No topo de `/contato/`, o botão principal é "Ver como é o diagnóstico", que **leva a pessoa para fora** da página do formulário.
- **Não há rastreamento de origem.** Nenhuma UTM é lida ou guardada, não há pixel, não há evento de lead. Hoje é impossível saber de qual anúncio veio um contato.
- Não há aviso de cookies.

---

## 2. Cliques até o contato: hoje × depois

Como contei: cada clique ou toque conta 1. Rolar a tela e digitar não contam como clique, mas eu anoto quando é preciso rolar. "Enviar" significa a mensagem realmente sair para a Britech.

### Hoje

O caminho é igual em quase todas as páginas, porque o único formulário mora em `/contato/`.

| Caminho | Desktop | Celular |
| --- | --- | --- |
| Pelo menu: "Fale conosco" → rolar até o formulário → "Enviar pelo WhatsApp" → enviar dentro do WhatsApp | **4 a 5 cliques** (1 no menu, 1 no formulário, 1 ou 2 para o WhatsApp abrir a conversa no computador\*, 1 para enviar) + rolar 1,6 tela | **4 toques** (☰, "Fale conosco", "Enviar pelo WhatsApp", enviar no WhatsApp) + rolar 2 telas |
| Pelo botão principal do site: "Agendar diagnóstico gratuito" → "Preencher o formulário" → "Enviar pelo WhatsApp" → enviar no WhatsApp | **5 a 6 cliques**, passando por 3 páginas | **4 toques**, passando por 3 páginas |
| Pelo WhatsApp flutuante | 2 a 3 cliques\* | 2 toques |

\* No computador o link do WhatsApp costuma pedir "Continuar para a conversa" antes de abrir. Não testei essa parte; é o comportamento normal desse tipo de link.

Por página, o que muda é só o ponto de partida:

| Página | Tem botão de contato na primeira tela? (desktop / celular) | Cliques até **ver** um formulário (desktop / celular) | Cliques até **enviar** (desktop / celular) |
| --- | --- | --- | --- |
| Início | menu + WhatsApp / só WhatsApp | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Serviços (`/servicos/`) | sim / sim | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| DAG (`/dag/`) | sim / sim | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Produtos (`/produtos/`) | menu + WhatsApp / só WhatsApp | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Razão (`/produtos/assistente-de-lancamentos/`) | sim / sim | 1 + rolar / 1 + rolar | 4 a 5 / 3 |
| Cases (`/cases/`) | sim / sim | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Case Renke | sim / sim | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Sobre (`/sobre/`) | menu + WhatsApp / só WhatsApp. No corpo da página, o primeiro link de contato só aparece depois de 5 telas (7 no celular) | 1 + rolar / 2 + rolar | 4 a 5 / 4 |
| Diagnóstico (`/diagnostico/`) | sim, mas é WhatsApp. **Sem formulário** | 1 + rolar / 1 + rolar | 4 a 5 / 3 |
| Contato (`/contato/`) | o botão do topo leva para outra página | 0, mas rolar 1,6 tela / 2 telas | 3 a 4 / 2 |
| Privacidade | menu + WhatsApp / só WhatsApp | 1 + rolar / 2 + rolar | 4 a 5 / 4 |

### Depois

| Página | Cliques até **ver** o formulário | Cliques até **enviar** | Como |
| --- | --- | --- | --- |
| Início | **0** no desktop (formulário ao lado do título) · **1** no celular (botão rola até o formulário, que é o segundo bloco da página) | **1** desktop · **2** celular | O formulário está na própria home, sem trocar de página |
| Diagnóstico | **0** | **1** | Formulário no topo |
| Contato | **0** | **1** | Formulário no topo |
| Qualquer outra página | **1** (botão "Agendar diagnóstico grátis" fixo no topo; no celular, barra fixa embaixo) ou **0** rolando até o bloco de contato do fim da página | **2** | Um clique para chegar, um para enviar |
| WhatsApp, em qualquer página | — | **1** no site + enviar no WhatsApp | Botão flutuante no desktop, barra fixa no celular, com mensagem pronta e código de origem |

Resumo: de **4 a 6 cliques passando por até 3 páginas** para **1 ou 2 cliques na mesma tela**, e o envio passa a acontecer dentro do site, com confirmação.

---

## 3. Três referências do Refero

Como escolhi: abri as coleções dos nichos que você indicou em `styles.refero.design` (Dark mode, AI startup, Devtools e Editorial), li as fichas de dez candidatos e fiquei com três. Uso só **hierarquia, escala de letras, ritmo e estrutura**. Cores, fontes, textos e imagens são os seus.

Duas limitações, para ser transparente: a busca do Refero bloqueou acesso automático, então naveguei pelas páginas de cada nicho; e as imagens de capa ficam em outro endereço que a rede desta sessão não libera, então me baseei nas fichas escritas (cores, escala, espaçamento e regras), não nos prints.

### 3.1 Linear — "midnight precision instrument" (nichos Devtools e Dark mode)

https://styles.refero.design/style/90ce5883-bb24-4466-93f7-801cd617b0d1

O que aproveito:

- **Separar por linha fina, não por sombra.** Superfícies quase pretas, uma camada acima para cartões e bordas finíssimas. É exatamente o seu trio fundo `#090B10` / cartão `#11151E` / borda branca a 8%.
- **Uma cor de destaque para uma ação por tela.** No Linear o destaque só aparece no botão principal. Aqui o `#38BDF8` fica reservado para "Agendar diagnóstico grátis", foco de campo e links.
- **Escala de títulos com letras apertadas.** Degraus claros (72 / 48 / 32 / 24 / 20 / 16) e espaçamento entre letras negativo nos tamanhos grandes. Título ganha presença por tamanho e aperto, não por negrito pesado.
- **Escada curta de espaços** (8 / 12 / 24 / 96) e só três arredondamentos no sistema inteiro.

O que não aproveito: o verde-limão dele, as fontes dele e a densidade de produto (o seu site é de serviço, precisa de mais respiro).

### 3.2 Mercury — "alpine banking at blue hour" (nicho Dark mode)

https://styles.refero.design/style/3172cd4d-118a-4a16-a259-6b634d32322e

O que aproveito:

- **Tom calmo para quem decide, não para quem programa.** É um site escuro que fala com dono de empresa. Ajuda a tirar o ar de "painel de desenvolvedor" que o site atual tem.
- **Cartão um tom acima do fundo, com bastante espaço interno** (32 px) e sem sombra. Menos cartões, cada um com mais ar.
- **Peso de título intermediário.** Nada de 800. Uso Plus Jakarta Sans em 600.
- **Ritmo espaçoso e constante entre seções**, com uma única ação azul por página.

O que não aproveito: a foto de montanha em tela cheia, o azul-cobalto e os botões em pílula grandes.

### 3.3 Parallel Web Systems — "engineering journal at dawn" (nicho AI startup, linguagem editorial)

https://styles.refero.design/style/32845f27-6b24-48be-af25-8e664f826b30

O que aproveito:

- **Duas vozes de texto.** Uma fonte para ler e uma fonte monoespaçada para tudo que é "moldura": etiquetas, números de passo, detalhes técnicos. É o papel do JetBrains Mono no seu site (01, 02, 03, tags, "grátis · 30 min").
- **Estrutura de revista técnica.** Seções numeradas, divididas por linhas finas, com coluna de texto estreita e fácil de ler.
- **Um destaque por bloco.** A cor forte cai em exatamente um botão ou uma frase por agrupamento, nunca nos dois.

O que não aproveito: o fundo claro cor de papel, a fonte com serifa e o laranja. É um site claro; pego só o esqueleto.

Candidatos que descartei e por quê: **Axiom** (tudo em fonte monoespaçada, técnico demais para dono de PME), **Resend** e **Langbase** (dependem de roxo e de degradê multicolorido, ambos proibidos), **Minimal Collective** (depende de mosaico de fotos que não temos), **ORYZO AI** (tudo em maiúsculas).

---

## 4. Mapa novo do site

Menu do topo: **Serviços · Portfólio · Sobre · Contato** + botão **"Agendar diagnóstico grátis"** sempre visível.

| Página | Endereço | No menu? |
| --- | --- | --- |
| Início | `/` | logo |
| Serviços | `/servicos/` | sim |
| Diagnóstico | `/diagnostico/` | é o botão principal |
| Portfólio | `/cases/` (mantenho o endereço atual para não perder o que o Google já conhece; só o nome no menu muda) | sim |
| Sobre | `/sobre/` | sim |
| Contato | `/contato/` | sim |
| Política de privacidade | `/privacidade/` | rodapé e formulários |
| Página não encontrada | `404` | — |
| **Removida:** case Renke | `/cases/crm-renke/` → redirecionamento 301 para `/cases/`, fora do sitemap | — |
| **A decidir:** método DAG | `/dag/` | fora do menu (ver pergunta 2) |
| **A decidir:** Produtos e Razão | `/produtos/` e `/produtos/assistente-de-lancamentos/` | fora do menu (ver pergunta 2) |

Em **todas** as páginas: menu fixo no topo, barra fixa embaixo no celular ("Diagnóstico grátis" + "WhatsApp"), WhatsApp flutuante no desktop, bloco de contato no fim e rodapé.

### Início

1. **Topo.** Etiqueta "Software sob medida · Blumenau/SC". Título: "Sistemas, sites e automações com IA para a sua empresa." Apoio: "IA que segue regra, não inventa e chama o seu time quando precisa." Botões "Agendar diagnóstico grátis" e "Chamar no WhatsApp". **Formulário curto ao lado** (no celular, logo abaixo). Único lugar com o fundo animado.
2. **O que fazemos.** Três serviços numerados: 01 Sistemas sob medida · 02 Sites · 03 Automações com IA. Uma frase cada, em linguagem de dono de empresa.
3. **IA com regra.** Os três compromissos: segue as regras que você define, não inventa resposta, chama uma pessoa quando precisa. Com um exemplo ilustrado simples, marcado como exemplo.
4. **Como funciona.** 01 Diagnóstico grátis → 02 Proposta → 03 Implantação → 04 Acompanhamento mensal. Deixa claro que o diagnóstico não custa nada e não obriga a nada. Sem preço de diagnóstico.
5. **Portfólio.** Site do cliente da área médica (removido do site em 20/12/2026) como destaque + espaços marcados [A CONFIRMAR].
6. **Produto.** Lume, gerador de landing pages, com link para `lume.britechsolucoes.com`.
7. **Quem conduz.** Alexander, foto e três linhas.
8. **Perguntas frequentes.** Reescritas, sem Renke, incluindo "O diagnóstico é grátis mesmo?".
9. **Bloco de contato** + rodapé.

Meta de tamanho: cerca de metade da altura atual.

### Serviços

1. Topo com título, apoio e botão do diagnóstico.
2. Os três serviços em detalhe: para quem é, o que entrega, exemplos do dia a dia.
3. "IA que segue regra": como a regra é definida, o que a IA não faz, quando chama o time.
4. Como contratamos: diagnóstico grátis → implantação → mensalidade (sem valores).
5. Para quem é e para quem não é.
6. Perguntas frequentes de serviço.
7. Bloco de contato.

### Diagnóstico

1. **Topo com o formulário já visível** e o botão do WhatsApp ao lado. A palavra "grátis" no título, no botão e no formulário.
2. O que acontece na conversa (3 ou 4 itens).
3. O que você recebe no fim e o que vem depois, se fizer sentido seguir.
4. Perguntas rápidas ("Tem custo?", "Quanto tempo leva?", "Preciso preparar algo?").

### Portfólio

1. Topo curto.
2. Cases reais: **cliente da área médica (removido do site em 20/12/2026)** (site) em destaque, com print dentro de uma moldura de navegador. Demais posições como [A CONFIRMAR]. Previva só se você mantiver, e sem link.
3. Bloco de contato.

### Sobre

1. Topo: quem é a Britech em uma frase.
2. Alexander: foto, trajetória curta e jeito de trabalhar. Fatos numéricos ficam como [CONFIRMAR] até você validar.
3. Princípios (três), em linguagem simples.
4. Blumenau/SC e atendimento remoto.
5. Bloco de contato.

### Contato

1. **Topo com o formulário já visível** + canais diretos ao lado (WhatsApp, e-mail, telefone, LinkedIn).
2. Prazo de resposta: até 1 dia útil.

### Política de privacidade

Texto novo cobrindo: quais dados o formulário coleta e para quê, onde ficam guardados, dados de origem da visita (UTM), cookies e pixels de marketing (só depois do aceite), como retirar o consentimento, direitos do titular e contato do encarregado.

---

## 5. Componentes do Cult UI

Todos instalados pela CLI (`npx shadcn@latest add @cult-ui/<nome>`). O código vem para dentro do projeto, então dá para ajustar as cores. **Não uso** os blocos pagos "AI SDK Agents".

| Componente | Onde uso | Ajuste |
| --- | --- | --- |
| `border-beam-card` | Cartão do formulário no topo da home, de `/diagnostico/` e de `/contato/`. É o único elemento com borda animada por página. | Feixe em um tom só, puxado para `#38BDF8` (variante mono/ocean com matiz e saturação ajustados). Parado quando o usuário pede menos movimento. |
| `halo-field` + `halo-input` | Campos do formulário (nome, WhatsApp, empresa, desafio, e-mail), com lugar próprio para rótulo, dica e mensagem de erro. | **O contorno original é um degradê arco-íris com rosa e roxo.** Troco por carvão → `#38BDF8`. |
| `halo-notification` | Mensagem de sucesso ("Recebemos! Te chamo no WhatsApp em até 1 dia útil") e avisos de erro do formulário. | Mesmo ajuste de contorno. |
| `texture-card` | Cartões de serviço, passos do "Como funciona" e cases. | Bordas em camadas usando os tokens de borda (branco a 8%). |
| `text-animate` | Entrada do título principal de cada página (uma vez, ao carregar). | Só opacidade e deslocamento curto. |
| `mock-browser-window` (Browser Window) | Moldura dos prints no Portfólio (site do cliente da área médica) e do Lume. | Tema escuro com os tokens. |
| `neumorph-eyebrow` | Etiquetas pequenas acima dos títulos ("01 · Serviços"), em JetBrains Mono. | Sem maiúsculas forçadas, cor neutra. |
| `texture-overlay` | Textura estática bem leve (granulado) no topo e no bloco de contato. É CSS puro, sem animação. | Opacidade baixa. |

O que eu **não** vou usar, mesmo existindo no Cult UI: carrossel de logos e mural de tweets (não temos logos nem depoimentos reais), contadores animados (não há número confirmado para mostrar), heróis com shader próprios do Cult (o fundo animado já é o ShaderGradient, um por página), botões "cosmic/metal" (brilho) e títulos em degradê (proibidos).

Peças novas que vêm junto: `motion` (o novo nome do framer-motion), `@base-ui/react` (base dos campos Halo) e `border-beam`.

---

## 6. Plano de animação

Regra geral: **movimento só onde ajuda a entender ou a agir.** No máximo 3 destaques por página.

| Página | Destaques |
| --- | --- |
| Início | (1) fundo ShaderGradient no topo · (2) entrada do título · (3) borda animada no cartão do formulário |
| Diagnóstico | (1) entrada do título · (2) borda animada no cartão do formulário |
| Contato | (1) entrada do título · (2) borda animada no cartão do formulário |
| Serviços | (1) entrada do título · (2) os três serviços entram em sequência ao rolar |
| Portfólio | (1) entrada do título · (2) print do case revela ao rolar |
| Sobre | (1) entrada do título |
| Privacidade | nenhum |

**Fundo animado (ShaderGradient), só no topo da home:**

- Tipo "plano/onda", nunca "esfera", para não virar orb. Tons carvão (`#090B10`, `#11151E`) com um toque bem discreto de `#38BDF8`, movimento lento, sem brilho.
- A tela nasce com uma **imagem estática** (leve, feita com o mesmo degradê). O fundo animado só é carregado **depois** que o texto e o formulário já apareceram, em arquivo separado.
- Qualidade de 1 (celular) a 1,5 (desktop).
- **Fica só a imagem estática** quando: o aparelho é fraco (pouca memória ou poucos núcleos), não há WebGL, o usuário pediu menos movimento, ou está em modo de economia de dados.
- Pausa quando o topo sai da tela ou a aba fica em segundo plano.
- As outras páginas usam a versão estática.

**Microinterações (CSS, rápidas, 150 a 250 ms):**

- Botão principal: clareia e a seta anda 2 px.
- Cartões: a borda passa de 8% para 16% ao passar o mouse. Sem subir, sem zoom.
- Campos: contorno `#38BDF8` no foco; erro aparece embaixo do campo sem apagar o que foi digitado.
- Envio: botão mostra "Enviando…" e depois o aviso de sucesso entra no lugar do formulário.
- Barra fixa do celular: some quando o teclado abre, para não cobrir os campos.

**O que sai:** orbs flutuando, pulso infinito do WhatsApp, brilho, texto em degradê, cartões que sobem e imagens que dão zoom.

**Quem pede menos movimento no sistema** vê tudo parado: sem fundo animado, sem borda animada, sem entradas.

Não vou criar cenas Three.js próprias nem usar GSAP.

---

## 7. Cores e fontes como tokens

Tudo declarado uma vez no tema (Tailwind v4 + variáveis do shadcn). Nenhum componente recebe cor escrita à mão.

| Token | Valor | Uso |
| --- | --- | --- |
| `background` | `#090B10` | Fundo da página |
| `card` | `#11151E` | Cartões e campos |
| `border` | `rgba(255,255,255,0.08)` | Linhas e contornos |
| `primary` / `ring` | `#38BDF8` | Ação principal, foco, links |
| `primary-foreground` | `#090B10` | Texto sobre o botão azul |
| `foreground` | branco suave | Títulos e texto |
| `muted-foreground` | cinza claro (contraste de leitura acima de 7:1) | Texto de apoio |
| `destructive` | vermelho discreto | Só mensagem de erro de formulário |

Dois pontos de bom senso que fogem da "cor única" e que eu sinalizo:

- **Erro de formulário** precisa de uma cor de alerta para ser entendido. Uso um vermelho discreto, só no texto do erro.
- **WhatsApp:** deixo o botão neutro (cartão escuro, borda fina) e só o **ícone** no verde oficial, para a pessoa reconhecer sem quebrar a paleta. Se preferir o botão todo verde, é só dizer.

Fontes (hospedadas no próprio site, sem Google Fonts):

| Fonte | Uso | Peso |
| --- | --- | --- |
| Plus Jakarta Sans | Títulos, sempre em Sentence case | 600 |
| Inter | Texto e formulários | 400 e 500 |
| JetBrains Mono | Etiquetas, números de passo (01, 02…), detalhes técnicos | 500 |

Escala: título principal 64 px no desktop e 40 px no celular; títulos de seção 40 / 30; subtítulos 24 / 20; texto 16 a 18. Coluna de leitura com no máximo 65 caracteres por linha. Espaços numa escada fixa (8, 12, 16, 24, 32, 48, 64, 96, 128), com 96 a 128 px entre seções no desktop e 64 no celular. Três arredondamentos: 8 px (botões e campos), 12 px (cartões) e pílula (só etiquetas).

---

## 8. Formulário, contato e rastreamento (resumo do plano)

O detalhe completo vai no `RASTREAMENTO.md`, na Fase 2. Aqui só o desenho geral.

**Formulário (um componente só, usado em todos os lugares):**

- Campos: nome, WhatsApp, empresa, principal desafio. E-mail opcional. Sem cadastro e sem login.
- "Grátis" escrito no título e no botão. Aviso LGPD com link para a política.
- Erros em português simples, embaixo do campo, sem apagar nada.
- Depois de enviar, na mesma tela: "Recebemos! Te chamo no WhatsApp em até 1 dia útil" + botão para abrir o WhatsApp.
- Se o envio falhar, o texto digitado fica e aparece o botão do WhatsApp com a mensagem já montada, para o contato não se perder.

**Envio:** o formulário manda os dados para uma função no próprio Cloudflare Pages (`/api/lead`). **Falta você me dizer para onde o lead vai depois** (pergunta 3).

**Rastreamento:**

- Leitura das UTMs e dos identificadores de anúncio em toda página; guardados por 90 dias em dois lugares (armazenamento do navegador e cookie do próprio site), com primeiro e último toque separados, página de entrada e de onde a pessoa veio.
- Todo envio leva esses dados em campos ocultos e ganha um identificador único.
- O evento de lead só dispara quando o servidor responde que recebeu. Recarregar ou voltar não dispara de novo.
- Meta Pixel + API de Conversões (mesmo identificador, e-mail e telefone embaralhados com SHA-256), GA4 e Google Ads: tudo pronto e **desligado** até você preencher as variáveis (`META_PIXEL_ID`, `META_CAPI_TOKEN`, `GA4_ID`, `GADS_ID`, `GADS_LEAD_LABEL`).
- WhatsApp com mensagem pronta e um código curto de origem montado a partir da UTM; clique registrado como evento de contato.
- Aviso de cookies: pixels de marketing só carregam depois do aceite.

**Limpeza:** remoção da página e de todas as menções à Renke (com redirecionamento 301 e fora do sitemap), do vídeo do DAG, das sobras de Netlify e das cores soltas.

---

## 9. Ordem de trabalho da Fase 2 (um assunto por commit)

1. Limpeza das sobras (Netlify, código sem uso).
2. Tokens de cor e fontes hospedadas no site.
3. Instalação do Motion e dos componentes do Cult UI, com o degradê ajustado.
4. Estrutura comum: menu fixo, barra do celular, WhatsApp flutuante, bloco de contato, rodapé.
5. Formulário novo + função de recebimento do lead.
6. Rastreamento: UTMs, identificador do envio, aviso de cookies, pixels e API de Conversões.
7. Home nova (com o fundo animado e a imagem estática de reserva).
8. Serviços, Diagnóstico, Portfólio, Sobre e Contato (um commit cada).
9. Política de privacidade nova.
10. Remoção da Renke: página, redirecionamento, sitemap e menções.
11. SEO: títulos, descrições e dados estruturados do novo posicionamento.
12. `RASTREAMENTO.md`, README e prints do "depois".
13. Verificação final: build e pré-renderização sem erro, Lighthouse (celular ≥ 85, desktop ≥ 95) e busca por "britech.com.br" e "renke" no código e no `dist`.

Depois abro o PR. Não faço merge nem publico.

---

## 10. Perguntas e pendências

### Preciso da sua decisão (3 perguntas)

1. **Previva (Datainfo):** mantenho o case no Portfólio, sem link? O Troca Fácil já não está no site; deixo fora?
   *Se você não disser nada:* Previva fica sem link e marcado [CONFIRMAR]; Troca Fácil continua fora.
2. **Páginas que o briefing não cita:** `/dag/` (método), `/produtos/` e a página do Razão.
   *Minha recomendação:* manter as três **fora do menu**, só no rodapé. `/dag/` vira "Como trabalhamos com IA", em linguagem simples, sem Renke e sem o vídeo. O Razão continua como está hoje, marcado "em validação", apenas com o visual novo. O Lume entra em `/produtos/` e na home.
   *Alternativa:* remover as três e redirecionar para Serviços.
3. **Para onde vão os leads do formulário?** Sem um destino, o site não tem como confirmar o envio.
   *Minha recomendação:* e-mail para `contato@britechsolucoes.com` (pelo serviço Resend, precisa de uma chave) **e** um endereço de webhook opcional, que serve para planilha, n8n, Make ou o seu CRM. Você preenche as chaves no Cloudflare; sem elas o formulário mostra o botão do WhatsApp no lugar.

### Marcadores que vão ficar no site até você preencher

- **[CONFIRMAR] Case cliente da área médica (removido do site em 20/12/2026):** endereço do site, o que a Britech fez (2 ou 3 linhas) e autorização para mostrar um print.
- **[A CONFIRMAR] Outros cases reais** para o Portfólio.
- **[CONFIRMAR] Lume:** uma frase sobre o que faz, para quem é (a tela de entrada fala em "conta da agência") e se já está aberto para novos cadastros.
- **[CONFIRMAR] Fatos da página Sobre:** "8+ anos", "8 empresas", "fundada em 2023", "sistemas regulados pelo Banco Central", "pagamentos" e "SaaS de saúde". Hoje estão no ar; só mantenho o que você confirmar.
- **[CONFIRMAR] Dados da política de privacidade:** razão social, CNPJ e nome do encarregado de dados.
- **[CONFIRMAR] WhatsApp:** o número continua (47) 99619-9446?
- **[FOTO DO ALEXANDER]:** já existe uma foto no site. Uso a mesma, a não ser que você mande outra.
- **Preços:** nenhum valor no site (nem diagnóstico, nem implantação, nem mensalidade).

### Só para registro (não vou mexer)

- `www.britechsolucoes.com` responde com o mesmo site, sem redirecionar para o endereço principal. O conserto é no painel do Cloudflare.
- O Cloudflare troca os e-mails da página por uma versão protegida e injeta um script pequeno para isso. Não atrapalha, só registro.
