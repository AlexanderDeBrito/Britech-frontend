# Rastreamento e destino dos leads

Este arquivo explica de onde vem cada lead, para onde ele vai e como testar
tudo antes de anunciar.

## Resumo

1. A pessoa chega com um link de anúncio (`utm_*`, `gclid`, `fbclid` etc.).
   O site guarda essa origem **por 90 dias**: o primeiro e o último contato.
2. Ela preenche o formulário. A origem segue junto em campos escondidos, com
   um `event_id` único por envio.
3. O formulário envia para `/api/lead` (função do Cloudflare). **O lead só
   conta quando a resposta é 2xx.** Erro não apaga o que foi digitado.
4. Se a resposta for 2xx, o navegador dispara `Lead` (Meta) e `generate_lead`
   (GA4) e a conversão do Google Ads, todos com o mesmo `event_id`. O servidor
   manda o mesmo evento pela API de Conversões da Meta (CAPI), com dados em
   hash. A Meta usa o `event_id` para não contar duas vezes.
5. Por decisão do Alexander, o formulário **também abre o WhatsApp** com a
   mensagem pronta (`LEAD_ABRIR_WHATSAPP` em `client/src/lib/contact.ts`).
6. Cliques em qualquer botão de WhatsApp disparam `Contact` (Meta) e
   `contact` (GA4), e a mensagem termina com um código de origem, por exemplo
   `(código: M-lancamento-home)` = Meta, campanha "lancamento", página inicial.
   Letras: `G` Google Ads, `M` Meta, `ORG` busca orgânica, `REF` outro site,
   `DIR` acesso direto; outras fontes usam as 6 primeiras letras do `utm_source`.
7. Cliques em "Agendar conversa" disparam `agendar_clique` (evento personalizado
   na Meta e no GA4), origem `site`.

**Nenhum pixel carrega antes do aceite no aviso de cookies (LGPD).** Sem
aceite, o lead chega igual (e-mail/webhook), mas não vai para Meta e Google.

## Variáveis de ambiente

Configurar no painel do Cloudflare Pages → Settings → Environment variables.

### Usadas no build (vão para o navegador; são IDs públicos)

| Variável | Exemplo | Para quê |
| --- | --- | --- |
| `META_PIXEL_ID` | `123456789012345` | Meta Pixel |
| `GA4_ID` | `G-XXXXXXXXXX` | Google Analytics 4 |
| `GADS_ID` | `AW-123456789` | Google Ads |
| `GADS_LEAD_LABEL` | `AbCdEf123` | Rótulo da conversão "lead" do Google Ads |

Um valor fora do formato é ignorado no build, o que evita colar algo errado.
**Se nenhuma delas estiver preenchida, o aviso de cookies nem aparece**
(não há o que pedir), e o link "Preferências de cookies" some do rodapé.
Depois de preencher, é preciso **publicar de novo** (são lidas no build).

### Usadas só no servidor (`functions/api/lead.ts`)

| Variável | Obrigatória? | Para quê |
| --- | --- | --- |
| `RESEND_API_KEY` | para e-mail | Envio do lead por e-mail (Resend) |
| `LEAD_EMAIL_TO` | para e-mail | Quem recebe (ex.: `contato@britechsolucoes.com`) |
| `LEAD_EMAIL_FROM` | para e-mail | Remetente, de um domínio verificado no Resend [CONFIRMAR] |
| `LEAD_WEBHOOK_URL` | não | Webhook do CRM. **Deixado sem destino por enquanto.** |
| `LEAD_WEBHOOK_SECRET` | não | Se preenchida, o webhook recebe a assinatura HMAC-SHA256 no cabeçalho `X-Britech-Signature` |
| `META_CAPI_TOKEN` | para CAPI | Token da API de Conversões. **Nunca no código nem no build.** Marque como "Encrypt". |
| `META_PIXEL_ID` | para CAPI | O mesmo ID do pixel |
| `META_TEST_EVENT_CODE` | só em teste | Faz os eventos aparecerem em "Testar eventos" no Gerenciador de Eventos. Apagar depois. |

### Usadas só no servidor (`functions/agendar.ts`)

`/agendar` leva para a página de agendamento (302) e registra o clique, sem
dado pessoal: só `quando`, `origem` (`site`, `ana`, `template` ou `outro`) e
`user-agent`. Todo GET gera uma linha `agendar_clique` no log do
Cloudflare; HEAD (`curl -I`, robôs de verificação) redireciona sem contar.

| Variável | Obrigatória? | Para quê |
| --- | --- | --- |
| `DOODLE_BOOKING_URL` | não | Página de agendamento (só `https://`). Sem ela, vale o endereço padrão do código. **Trocar de ferramenta de agenda é trocar esta variável no Cloudflare Pages.** |
| `AGENDAR_REGISTRO_URL` | não | Endereço que recebe cada clique (POST JSON `{quando, origem, userAgent}`). Só vale junto com o segredo. |
| `AGENDAR_REGISTRO_SECRET` | não | Assina o corpo: `X-Britech-Signature: sha256=<HMAC-SHA256 em hex>`. Marque como "Encrypt". |

Falha nesse registro nunca atrasa nem quebra o redirect: só aparece
`agendar_registro_falhou` no log.

### Sem destino para o lead

Sem nenhum destino configurado, `/api/lead` responde 200 e o lead segue
apenas pelo WhatsApp que o formulário abre. Com destino configurado e todos
falhando, responde 502 e o formulário mostra o erro sem apagar nada.

## O que fica guardado no navegador

| Nome | Onde | O quê | Quanto tempo |
| --- | --- | --- | --- |
| `bt_attr` | localStorage + cookie | Origem: primeiro e último contato (UTMs e ids de clique) | 90 dias |
| `bt_consent` | localStorage | Escolha no aviso de cookies | até a pessoa mudar |
| `bt_leads_enviados` | localStorage | `event_id`s já contados, para não contar duas vezes | — |
| `_fbp`, `_fbc`, `_ga*`, `_gcl*` | cookies | Meta e Google, **só depois do aceite** | regras de cada um |

## Roteiro de teste (antes de ligar anúncios)

Use uma aba anônima para cada rodada.

### 1. Origem guardada
1. Abra `https://britechsolucoes.com/?utm_source=teste&utm_medium=cpc&utm_campaign=lancamento&fbclid=ABC123`.
2. Navegue para outra página. No console do navegador:
   `JSON.parse(localStorage.bt_attr)` → `first` e `last` com os valores acima.
3. Abra de novo com `?utm_source=google&gclid=XYZ`. `first` continua `teste`;
   `last` passa a ser `google`.

### 2. Aviso de cookies
1. Com os IDs configurados, o aviso aparece embaixo. **Antes de aceitar**, na
   aba Rede (Network) não pode haver chamada para `facebook.net`,
   `googletagmanager.com` nem `google-analytics.com`.
2. Clique em **Recusar**: continua sem nenhuma dessas chamadas.
3. Pelo rodapé ("Preferências de cookies"), mude para **Aceitar**: os scripts
   carregam e sai um `PageView`.

### 3. Lead (com aceite)
1. Em "Testar eventos" do Gerenciador de Eventos da Meta, copie o código de
   teste e coloque em `META_TEST_EVENT_CODE`. Publique.
2. Envie o formulário com dados de teste.
3. Confira:
   - na aba Rede, `POST /api/lead` com resposta **200** e `event_id` no corpo;
   - a mensagem "Recebemos! Te chamo no WhatsApp em até 1 dia útil" e o botão
     do WhatsApp;
   - no "Testar eventos": um `Lead` do **Navegador** e um do **Servidor** com o
     **mesmo** ID do evento, marcados como "Desduplicado";
   - no GA4 (DebugView ou Tempo real): `generate_lead`;
   - no Google Ads: a conversão aparece em algumas horas;
   - o e-mail chegou em `LEAD_EMAIL_TO`, com a origem (UTMs) no corpo.
4. Clique de novo em enviar sem mudar nada: **não** pode surgir um segundo `Lead`
   (a resposta traz `duplicado: true`).

### 4. Erros
1. WhatsApp com poucos números → mensagem de erro no campo, nada é apagado,
   nenhum evento sai.
2. Simule queda (desligue a rede no DevTools) e envie → aviso de erro, os
   campos continuam preenchidos, nenhum `Lead` sai.

### 5. WhatsApp
1. Clique no botão flutuante (desktop) ou na barra de baixo (celular).
2. A mensagem do WhatsApp termina com o código de origem. Na rodada do
   passo 1 (link com `fbclid`), deve ser algo como `(código: M-lancamento-home)`.
3. Com aceite, sai `Contact` (Meta) e `contact` (GA4).

### 6. Sem JavaScript
Com o JavaScript desligado, o formulário ainda envia (POST normal para
`/api/lead`) e mostra uma página simples de "Recebemos!".

### Depois do teste
Apague `META_TEST_EVENT_CODE` e publique de novo.
