import { ArrowRight, Check, ClipboardList, MessageSquareText, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppLink';
import { buttonClass } from '@/components/Button';
import { ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';

/*
 * Regras desta página: sem cliente, número, métrica ou preço. A única prova é
 * a própria operação da Britech, que usa o Allegro IA no WhatsApp oficial.
 * O nome do produto é sempre "Allegro IA", nunca "Allegro" sozinho.
 */

const WHAT = [
  {
    icon: MessageSquareText,
    title: 'Atende com a voz da sua empresa',
    text: 'Uma persona humanizada, com o nome e o jeito de falar que você aprovar. Responde na hora, sem deixar o cliente esperando.',
  },
  {
    icon: ShieldCheck,
    title: 'Segue as regras que você definiu',
    text: 'Preços, prazos, regiões e políticas vêm da sua empresa. Quando a resposta não está nas regras, ele diz que vai confirmar, em vez de inventar.',
  },
  {
    icon: ClipboardList,
    title: 'Faz a triagem e qualifica',
    text: 'Entende o que a pessoa precisa e faz as perguntas que o seu time faria antes de assumir a conversa.',
  },
  {
    icon: UserRound,
    title: 'Chama o time com o resumo',
    text: 'Desconto, exceção, reclamação ou venda pronta vão para uma pessoa do time, com o resumo da conversa, para ninguém perguntar tudo de novo.',
  },
];

const STEPS = [
  {
    title: 'Diagnóstico grátis',
    text: 'Entendemos como o seu WhatsApp funciona hoje: o que mais perguntam, quem responde e onde a conversa trava.',
  },
  {
    title: 'Regras e persona',
    text: 'Escrevemos com você as regras de atendimento, o que ele pode e o que não pode responder, e quando chamar o time.',
  },
  {
    title: 'Teste antes de ir ao ar',
    text: 'Você conversa com o Allegro IA, aponta o que ajustar e só aprova quando estiver do jeito da sua empresa.',
  },
  {
    title: 'Operação acompanhada',
    text: 'Depois de ligado, acompanhamos as conversas e ajustamos as regras todo mês, conforme a sua empresa muda.',
  },
];

function ChatIllustration() {
  const bubble = 'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed';
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
        <span className="text-sm font-medium">WhatsApp da empresa</span>
        <span className="font-mono text-xs text-muted-foreground">Exemplo ilustrativo</span>
      </figcaption>
      <div className="flex flex-col gap-3">
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Oi, vocês fazem orçamento para instalar ar-condicionado?</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Oi! Fazemos, sim. Para eu passar o seu pedido certinho: é residencial ou comercial, e em qual cidade?
        </p>
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Residencial, em Blumenau. São 2 aparelhos.</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Anotado. O valor depende de uma visita técnica, então vou passar para o nosso time de orçamentos com o
          resumo do seu pedido.
        </p>
        <p className="mt-1 flex items-center gap-2 self-center rounded-full border border-primary/30 bg-primary-soft px-3 py-1 font-mono text-xs text-primary">
          <UserRound size={13} aria-hidden="true" />
          Passado para o time, com resumo
        </p>
      </div>
    </figure>
  );
}

export default function ProdutoAllegro() {
  return (
    <>
      <PageHero
        eyebrow="Produto · Allegro IA · atendimento no WhatsApp"
        title="Allegro IA: o WhatsApp da sua empresa respondido na hora, sem inventar nada"
        description="O Allegro IA atende e faz a triagem das conversas do WhatsApp com uma persona humanizada. Segue as regras da sua empresa, qualifica o contato e chama o time com o resumo da conversa quando precisa."
        whatsappMessage={WHATSAPP_MESSAGES.allegro}
        aside={<ChatIllustration />}
      >
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {['Segue regra', 'Não inventa', 'Chama o time quando precisa'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check size={16} aria-hidden="true" className="text-primary" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section labelledBy="faz-titulo">
        <SectionHeader
          id="faz-titulo"
          eyebrow="O que ele faz"
          title="O primeiro atendimento, do jeito que a sua empresa faria"
          lead="Ninguém fica esperando resposta, e o seu time só entra quando a conversa precisa de uma pessoa."
        />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {WHAT.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 80} className="flex flex-col bg-background p-7 md:p-8">
              <div className="mb-8 flex items-center justify-between">
                <StepNumber n={i + 1} />
                <Icon size={22} aria-hidden="true" className="text-muted-foreground" />
              </div>
              <h3 className="mb-3">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section labelledBy="prova-titulo">
        <div className="grid gap-10 rounded-2xl border border-border-strong bg-card p-7 md:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="mb-4 font-mono text-xs text-primary">Em operação na própria Britech</p>
            <h2 id="prova-titulo" className="mb-4 text-h2">
              Quer ver funcionando? Mande uma mensagem para a Britech
            </h2>
            <p className="text-lead text-muted-foreground">
              O WhatsApp oficial da Britech é atendido pelo Allegro IA. É a mesma conversa que o seu cliente teria:
              resposta na hora, dentro das regras, e uma pessoa do time assumindo quando precisa.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <WhatsAppLink message={WHATSAPP_MESSAGES.allegro} className={buttonClass('primary', 'lg')}>
              <WhatsAppIcon size={18} />
              Conversar com o Allegro IA
            </WhatsAppLink>
            <p className="text-sm text-muted-foreground">Abre o WhatsApp com uma mensagem pronta.</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="implanta-titulo">
        <SectionHeader
          id="implanta-titulo"
          eyebrow="Como implantamos"
          title="Do diagnóstico ao atendimento acompanhado"
          lead="O Allegro IA só vai ao ar depois que você testar e aprovar as respostas."
        />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-2 mt-4 text-lg">{s.title}</h3>
              <p className="text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-muted-foreground">
          Precisa que o atendimento consulte pedidos, agenda ou estoque? O Allegro IA pode se ligar ao sistema que
          você já usa, e, se esse sistema não existe, a Britech constrói.{' '}
          <Link href={ROUTES.servicos} className="inline-flex items-center gap-1 font-medium text-primary no-underline">
            Ver os serviços
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </Section>

      <ContactBlock
        formName="allegro-rodape"
        title="Quer o Allegro IA no WhatsApp da sua empresa?"
        text="No diagnóstico grátis a gente entende como o seu atendimento funciona hoje e mostra como o Allegro IA entraria nele, sem compromisso."
        whatsappMessage={WHATSAPP_MESSAGES.allegro}
      />
    </>
  );
}
