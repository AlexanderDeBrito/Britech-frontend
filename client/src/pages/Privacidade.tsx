import type { ReactNode } from 'react';
import { PageHero } from '@/components/PageHero';
import { ContactBlock } from '@/components/Section';
import { ADDRESS, CNPJ, CONTACT, LEGAL_NAME } from '@/lib/contact';
import { TRACKING_ENABLED } from '@/lib/tracking-config';
import { openConsentBanner } from '@/lib/consent';

const UPDATED_AT = '20 de dezembro de 2026';

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-10">
      <h2 id={id} className="mb-5 text-h3">
        {title}
      </h2>
      <div className="space-y-4 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}

const Email = () => (
  <a href={`mailto:${CONTACT.email}`} className="link">
    {CONTACT.email}
  </a>
);

export default function Privacidade() {
  return (
    <>
      <PageHero
        eyebrow="LGPD · Lei nº 13.709/2018"
        title="Política de Privacidade"
        description={
          <>
            <p>
              Em linguagem direta: quais dados pessoais a Britech Soluções recebe por este site e pelos seus canais de
              contato, para que usa, com quem compartilha e quais são os seus direitos.
            </p>
            <p className="font-mono text-sm">Última atualização: {UPDATED_AT}.</p>
          </>
        }
        actions="none"
      />

      <div className="container max-w-3xl space-y-10 pb-20">
        <Block id="controlador" title="1. Quem é o controlador">
          <p>
            O controlador dos dados é <strong>{LEGAL_NAME}</strong>
            {CNPJ ? <>, CNPJ {CNPJ},</> : null} que atua com o nome <strong>Britech Soluções</strong>: empresa de
            desenvolvimento de software com endereço na {ADDRESS.street}, {ADDRESS.district}, {ADDRESS.city}/
            {ADDRESS.region}, CEP {ADDRESS.postalCode}, Brasil.
          </p>
          <p>
            Canal de atendimento ao titular: para qualquer assunto sobre privacidade e dados pessoais, inclusive para
            exercer os seus direitos, escreva para <Email />.
          </p>
        </Block>

        <Block id="dados" title="2. Quais dados coletamos">
          <p>
            <strong>Formulário de diagnóstico e contato.</strong> Nome, WhatsApp, empresa, o principal desafio que você
            descreve e, se quiser, e-mail. Junto com o envio vão dados técnicos de origem: de qual página você enviou,
            os parâmetros de campanha do link pelo qual chegou ao site (por exemplo utm_source, utm_campaign, gclid e
            fbclid), a página de entrada, o site de onde veio e um código único do envio.
          </p>
          <p>
            <strong>Atendimento no WhatsApp com o Allegro IA.</strong> O nosso número oficial de WhatsApp é atendido
            primeiro pelo Allegro IA, o assistente de atendimento da Britech. Ele lê as mensagens que você envia para
            responder dúvidas dentro das regras da empresa, entender o que você precisa e passar a conversa para uma
            pessoa do time, com um resumo do que foi conversado.
          </p>
          <p>
            <strong>WhatsApp.</strong> Ao enviar o formulário, o site também abre o WhatsApp com uma mensagem pronta
            com o seu nome, a empresa e o desafio. Ela só chega até nós se você enviar. Os links de WhatsApp do site
            levam no fim um código curto de origem (por exemplo, a campanha e a página).
          </p>
          <p>
            <strong>Contato direto.</strong> Se você nos escreve por e-mail ou WhatsApp, recebemos o que decidir
            compartilhar na conversa, além do seu e-mail ou número.
          </p>
          <p>
            <strong>Navegação.</strong> Usamos o Cloudflare Web Analytics para medir visitas de forma agregada, sem
            cookies e sem identificar você. A hospedagem registra dados técnicos, como endereço IP e navegador, para
            segurança e funcionamento do site.
          </p>
          <p>Não coletamos dados sensíveis nem dados de crianças e adolescentes por este site.</p>
        </Block>

        <Block id="cookies" title="3. Cookies e armazenamento no navegador">
          <p>
            <strong>Necessários e de origem (sempre ativos).</strong> Ficam só no seu navegador e servem ao próprio
            site:
          </p>
          <ul>
            <li>
              <code className="font-mono text-sm text-foreground">bt_attr</code> (cookie próprio e armazenamento
              local, 90 dias): de onde veio a sua visita (campanha, página de entrada, site anterior), para sabermos
              qual canal trouxe o contato.
            </li>
            <li>
              <code className="font-mono text-sm text-foreground">bt_consent</code> (armazenamento local, 12 meses): a
              sua escolha sobre cookies de marketing.
            </li>
            <li>
              <code className="font-mono text-sm text-foreground">bt_leads_enviados</code> (armazenamento local): evita
              que o mesmo envio seja contado duas vezes.
            </li>
          </ul>
          <p>
            <strong>Marketing (só com o seu aceite).</strong> Pixel da Meta (cookies <code className="font-mono text-sm text-foreground">_fbp</code> e{' '}
            <code className="font-mono text-sm text-foreground">_fbc</code>), Google Analytics e Google Ads, usados para
            medir os resultados dos nossos anúncios. Eles só carregam se você clicar em &quot;Aceitar&quot; no aviso de
            cookies, e você pode mudar de ideia a qualquer momento
            {TRACKING_ENABLED ? (
              <>
                {' '}
                em{' '}
                <button type="button" onClick={openConsentBanner} className="link">
                  Preferências de cookies
                </button>
              </>
            ) : null}
            . Hoje esses pixels {TRACKING_ENABLED ? 'estão configurados' : 'não estão ativos no site'}.
          </p>
        </Block>

        <Block id="finalidade" title="4. Para que usamos os dados">
          <ul>
            <li>responder ao seu contato e agendar o diagnóstico ou outras conversas que você pediu;</li>
            <li>
              no WhatsApp, fazer o primeiro atendimento com o Allegro IA e passar a conversa para o time, com o resumo;
            </li>
            <li>preparar e negociar propostas, quando for o caso;</li>
            <li>saber por qual canal ou campanha você chegou, para investir melhor em divulgação;</li>
            <li>com o seu aceite, medir os resultados de anúncios na Meta e no Google;</li>
            <li>manter o histórico da relação comercial e cumprir obrigações legais;</li>
            <li>proteger o site contra abuso e ataques.</li>
          </ul>
          <p>Não vendemos dados pessoais.</p>
        </Block>

        <Block id="base-legal" title="5. Base legal">
          <ul>
            <li>
              <strong>Procedimentos preliminares a um contrato</strong>, a pedido do titular (art. 7º, V): responder ao
              contato, inclusive pelo Allegro IA no WhatsApp, agendar conversas e preparar propostas.
            </li>
            <li>
              <strong>Legítimo interesse</strong> (art. 7º, IX): registrar a origem do contato, métricas agregadas e
              segurança do site.
            </li>
            <li>
              <strong>Consentimento</strong> (art. 7º, I): cookies de marketing e o envio do evento de contato à Meta
              pela API de Conversões. Você pode revogar quando quiser.
            </li>
            <li>
              <strong>Cumprimento de obrigação legal</strong> (art. 7º, II) e <strong>execução de contrato</strong>{' '}
              (art. 7º, V), quando você se torna cliente.
            </li>
          </ul>
        </Block>

        <Block id="compartilhamento" title="6. Com quem compartilhamos">
          <p>Só com os fornecedores necessários para operar o site e o atendimento, na medida do serviço:</p>
          <ul>
            <li>
              <strong>Cloudflare</strong>: hospedagem do site, recebimento do formulário e métricas agregadas.
            </li>
            <li>
              <strong>Sistema de gestão de contatos (CRM)</strong>: guarda os dados do formulário e o histórico do
              atendimento, para o nosso time acompanhar cada contato.
            </li>
            <li>
              <strong>Provedores de modelos de inteligência artificial</strong> usados pelo Allegro IA: recebem o texto
              da conversa só para gerar a resposta e o resumo do atendimento.
            </li>
            <li>
              <strong>Resend</strong>: envio do aviso de novo contato por e-mail para a nossa equipe.
            </li>
            <li>
              <strong>Meta</strong>: WhatsApp, para a conversa; e, só com o seu aceite, Pixel e API de Conversões. Na
              API, e-mail e telefone vão criptografados de forma irreversível (hash SHA-256), junto com o código do
              envio.
            </li>
            <li>
              <strong>Google</strong>: Analytics e Ads, só com o seu aceite.
            </li>
          </ul>
          <p>
            Alguns desses fornecedores podem armazenar dados fora do Brasil; nesses casos, a transferência segue o que a
            LGPD permite (arts. 33 a 36). Também podemos compartilhar dados quando exigido por lei ou por ordem de
            autoridade competente.
          </p>
        </Block>

        <Block id="retencao" title="7. Por quanto tempo guardamos">
          <p>
            Dados de contato de quem não se torna cliente ficam guardados enquanto a conversa estiver ativa e por até 2
            (dois) anos depois do último contato, e então são excluídos. Dados de clientes ficam durante o contrato e
            pelo prazo exigido por lei (por exemplo, fiscal e contábil). Os dados de origem guardados no seu navegador
            expiram em 90 dias.
          </p>
        </Block>

        <Block id="direitos" title="8. Seus direitos">
          <p>Nos termos do art. 18 da LGPD, você pode, a qualquer momento:</p>
          <ul>
            <li>confirmar se tratamos seus dados e acessá-los;</li>
            <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
            <li>pedir anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
            <li>pedir a portabilidade dos dados;</li>
            <li>saber com quem compartilhamos os seus dados;</li>
            <li>se opor a um tratamento baseado em legítimo interesse;</li>
            <li>revogar o consentimento, quando ele for a base do tratamento.</li>
          </ul>
          <p>
            Para exercer qualquer direito, escreva para <Email />. Respondemos em até 15 dias. Se não ficar satisfeito,
            você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
          </p>
        </Block>

        <Block id="seguranca" title="9. Segurança">
          <p>
            Adotamos medidas técnicas e administrativas razoáveis: acesso restrito a quem precisa, contas com
            autenticação forte e conexões criptografadas (HTTPS). Se ocorrer um incidente que possa causar risco ou dano
            relevante, comunicaremos os titulares afetados e a ANPD, como prevê a lei.
          </p>
        </Block>

        <Block id="alteracoes" title="10. Alterações">
          <p>
            Esta política pode ser atualizada para refletir mudanças no site ou na lei. A data da última atualização
            fica sempre no topo desta página.
          </p>
        </Block>
      </div>

      <ContactBlock
        variant="compact"
        title="Dúvidas sobre os seus dados?"
        text={
          <>
            Escreva para {CONTACT.email} ou chame no WhatsApp.
          </>
        }
      />
    </>
  );
}
