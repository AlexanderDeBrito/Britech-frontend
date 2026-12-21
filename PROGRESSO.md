# Progresso da repaginação

Arquivo de continuidade. Se a sessão cair, quem retomar começa por aqui.

- **Branch de trabalho:** `claude/ecstatic-carson-uiquil`
- **Regra:** um assunto por commit, PR aberto no fim, **sem merge e sem publicar**.
- **Última atualização:** 16/12/2026

## Onde estamos

**Fase 2 concluída no código.** Build e pré-renderização sem erros; Lighthouse
100 nas 7 páginas principais (celular e desktop). Falta só:

1. Levar a branch para o GitHub (a conta conectada nesta sessão não tem
   permissão de push; o Alexander leva pela conta pessoal com o pacote gerado).
2. Abrir o PR (sem merge, sem publicar). Quem aprova é o Alexander.
3. Preencher os itens [CONFIRMAR].

## Decisões do Alexander (depois da Fase 1)

- O vídeo do DAG fica. O case CRM Renke (números e vídeo) fica.
- Previva e Troca Fácil saem.
- Produtos próprios no ar entram como cases do Portfólio (Lume), sem dizer
  que são da Britech. cliente da área médica (removido do site em 20/12/2026) e Lume confirmados.
- Leads: webhook do CRM **sem destino por enquanto**; e-mail via Resend; o
  formulário também abre o WhatsApp com a mensagem pronta.
- Público: dono de pequena e média empresa primeiro; times de tecnologia (DAG)
  e escritórios contábeis (Razão) como frentes secundárias.

## Feito na Fase 2

- [x] Limpeza das sobras do Netlify.
- [x] Paleta escura, tokens, fontes no próprio site.
- [x] Motion (carregado sob demanda) e Cult UI (halo-input, border-beam).
- [x] Menu fixo com CTA, barra fixa no celular, WhatsApp flutuante com código de origem.
- [x] Formulário novo em home, /diagnostico e /contato (topo), bloco de contato no fim de toda página.
- [x] `/api/lead` (Cloudflare Pages Function): e-mail, webhook opcional, Meta CAPI, sem duplicar.
- [x] Rastreamento: origem por 90 dias, `event_id`, aviso de cookies (LGPD), Pixel, GA4, Google Ads.
- [x] Todas as páginas refeitas; política de privacidade nova.
- [x] ShaderGradient só no topo da home (desktop, após interação) + imagem parada.
- [x] SEO do novo posicionamento.
- [x] `RASTREAMENTO.md`, README, prints do "depois" em `docs/prints/`.
- [x] Verificação: `pnpm check`, `pnpm build`, Lighthouse, busca por "britech.com.br" (0) e "renke" (só o case).

## Pendências [CONFIRMAR]

- cliente da área médica (removido do site em 20/12/2026): link do site, área de atuação, o que foi entregue, print e autorização.
- Lume: frase de apresentação.
- Privacidade: razão social e CNPJ, nome do encarregado (LGPD), nome do CRM.
- Sobre: conferir "2018", "8 empresas", "2023".
- Favicons PNG e `og-image.png` ainda com o degradê antigo (o `favicon.svg` já está novo).
- Resend: domínio verificado e remetente (`LEAD_EMAIL_FROM`).
- `www.britechsolucoes.com` responde sem redirecionar para o domínio sem www.
  Só registrar; configurar no painel do Cloudflare (Redirect Rules).

## Notas para quem continuar

- **Comandos:** `pnpm install`, `pnpm build` (build + pré-renderização), `pnpm check` (tipos), `pnpm preview`.
- **three fixado em 0.169:** versões novas quebram o ShaderGradient (erro `cube_uv_reflection_fragment`).
- **Aviso de cookies** só aparece com algum ID de pixel configurado no build (ver `RASTREAMENTO.md`).
- **Rede da sessão:** domínios fora da lista são bloqueados; já liberados `ui.shadcn.com`, `www.cult-ui.com` e o site.
