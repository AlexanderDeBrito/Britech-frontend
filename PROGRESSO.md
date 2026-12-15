# Progresso da repaginação

Arquivo de continuidade. Se a sessão cair, quem retomar começa por aqui.

- **Branch de trabalho:** `claude/ecstatic-carson-uiquil`
- **Regra:** um assunto por commit, PR aberto no fim, **sem merge e sem publicar**.
- **Última atualização:** 15/12/2026

## Onde estamos

**Fase 1 (análise) concluída. Parado, aguardando o "aprovado" do Alexander para começar a Fase 2.**

Nada do site foi alterado até aqui. Só entraram documentos e prints.

## Feito

- [x] Leitura do código inteiro e das 11 páginas do site no ar.
- [x] Prints do "antes" da home em 1280 e 390 → `docs/prints/antes-*.jpg`.
- [x] Lighthouse do site atual: celular 98 / desktop 99 (desempenho).
- [x] Contagem de cliques até o contato, página por página.
- [x] Três referências do Refero escolhidas: Linear, Mercury e Parallel Web Systems.
- [x] Lista de componentes do Cult UI definida.
- [x] `ANALISE-DESIGN.md` escrito.

## Aguardando resposta do Alexander

1. Previva fica no Portfólio (sem link)? Troca Fácil continua fora?
2. O que fazer com `/dag/`, `/produtos/` e a página do Razão (recomendado: manter fora do menu, com visual novo).
3. Para onde vão os leads do formulário (recomendado: e-mail via Resend + webhook opcional).

Sem resposta, valem os padrões descritos na seção 10 do `ANALISE-DESIGN.md`.

## Fase 2 — a fazer, nesta ordem

- [ ] 1. Limpeza das sobras (Netlify no `.gitignore` e no `_redirects`, código sem uso).
- [ ] 2. Tokens de cor e fontes hospedadas no site (Plus Jakarta Sans, Inter, JetBrains Mono).
- [ ] 3. Motion + componentes do Cult UI pela CLI, com o degradê ajustado para a paleta.
- [ ] 4. Estrutura comum: menu fixo, barra fixa do celular, WhatsApp flutuante, bloco de contato, rodapé.
- [ ] 5. Formulário novo + função `/api/lead` (Cloudflare Pages Function).
- [ ] 6. Rastreamento: UTMs (90 dias, primeiro e último toque), `event_id`, aviso de cookies, Meta Pixel + API de Conversões, GA4 e Google Ads.
- [ ] 7. Home nova (ShaderGradient só no topo, com imagem estática de reserva).
- [ ] 8. Serviços, Diagnóstico, Portfólio, Sobre e Contato (um commit cada).
- [ ] 9. Política de privacidade nova.
- [ ] 10. Remoção da Renke: página, 301 para `/cases/`, sitemap e todas as menções (inclui o vídeo do DAG).
- [ ] 11. SEO do novo posicionamento.
- [ ] 12. `RASTREAMENTO.md`, README e prints do "depois".
- [ ] 13. Verificação final: build + pré-renderização, Lighthouse (celular ≥ 85, desktop ≥ 95), busca por "britech.com.br" e "renke" no código e no `dist`.
- [ ] 14. Abrir o PR.

## Achados que mudam o trabalho

- Restos do Manus, `netlify.toml`, e-mail `britech.com.br` e o case Troca Fácil **já não existem** no código nem no site no ar.
- A Renke aparece nas 11 páginas (rodapé incluído) e **dentro do vídeo do DAG** (por volta de 1:12).
- O formulário atual não envia nada: só abre o WhatsApp.
- O projeto não tem framer-motion nem componentes shadcn instalados.
- `www.britechsolucoes.com` responde 200 com o mesmo site, sem redirecionar. Só registrar; não mexer no Cloudflare.

## Notas para quem continuar

- **Rede da sessão:** o ambiente bloqueia sites fora da lista. Já liberados: `britechsolucoes.com`, `www.britechsolucoes.com`, `lume.britechsolucoes.com`, `www.cult-ui.com`, `styles.refero.design`. A CLI do shadcn pode pedir mais algum (por exemplo `ui.shadcn.com`); se bloquear, pedir a liberação.
- **Prints:** o site carrega a fonte do Google, que a rede da sessão não libera. Para os prints ficarem fiéis, o script serve a mesma fonte de um arquivo local. Na Fase 2 as fontes passam a ser do próprio site e isso deixa de ser necessário.
- **Comandos:** `pnpm install`, `pnpm build` (build + pré-renderização), `pnpm check` (tipos).
- **Lighthouse:** rodar contra o `pnpm preview` local, celular e desktop, e comparar com os números do "antes" acima.
