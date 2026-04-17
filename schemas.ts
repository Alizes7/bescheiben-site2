"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Quanto tempo leva para ver resultados com marketing digital B2B?",
    answer:
      "Depende do canal. Em estratégias de conteúdo e SEO, resultados orgânicos consistentes aparecem entre 3 e 6 meses. Campanhas de geração de demanda (ABM, paid) podem gerar leads já nas primeiras semanas. Nossa abordagem combina ações de curto prazo (quick wins) com construção de ativos de longo prazo — você vê movimento desde o início, e crescimento composto ao longo do tempo.",
  },
  {
    question: "Vocês atendem empresas de todos os tamanhos?",
    answer:
      "Trabalhamos principalmente com empresas B2B entre R$ 1M e R$ 100M+ de faturamento anual. Não exigimos um tamanho mínimo, mas nossos resultados são mais expressivos em empresas que já têm produto ou serviço validado, time comercial e capacidade para absorver o crescimento de pipeline que geramos.",
  },
  {
    question: "Como funciona o diagnóstico gratuito?",
    answer:
      "Você preenche o formulário com informações sobre sua empresa e principal desafio. Em até 24 horas, um estrategista sênior nosso entra em contato para agendar uma sessão de 45-60 minutos. Nessa sessão, fazemos uma análise da sua presença digital atual, identificamos as principais oportunidades e apresentamos um plano de ação inicial — sem custo e sem compromisso de contratação.",
  },
  {
    question: "Vocês trabalham com contrato de longo prazo?",
    answer:
      "Oferecemos projetos pontuais (diagnóstico, branding, site) e contratos de retainer mensal. Nos contratos mensais, trabalhamos com um mínimo de 6 meses — não por obrigação contratual rígida, mas porque marketing B2B de qualidade leva tempo para maturar e resultados prematuros prejudicam a estratégia. Após 6 meses, você pode revisar a parceria a qualquer momento.",
  },
  {
    question: "Qual a diferença entre vocês e uma agência generalista?",
    answer:
      "Agências generalistas criam posts bonitos. Nós construímos sistemas de geração de demanda. A diferença está no foco: entendemos ciclos de vendas longos, múltiplos decisores, propostas de valor complexas e mercados técnicos. Nossa equipe tem experiência trabalhando dentro de empresas B2B — não só prestando serviços para elas. Isso muda completamente a profundidade da estratégia.",
  },
  {
    question: "Como é feito o acompanhamento e a comunicação?",
    answer:
      "Cada cliente tem um estrategista responsável e acesso a dashboards em tempo real. Realizamos reuniões quinzenais de revisão de resultados e alinhamento estratégico, além de comunicação diária via canal dedicado (Slack ou WhatsApp Business). Você sempre sabe o que está sendo feito, por que e qual o resultado esperado.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative section-padding overflow-hidden">
      {/* Schema.org FAQ markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(30,136,229,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="tag-badge mb-5 inline-flex">Perguntas frequentes</div>
          <h2
            className="text-3xl md:text-4xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Dúvidas comuns antes de{" "}
            <span className="gradient-text">começar</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="rounded-xl overflow-hidden transition-all duration-300"
                style={{
                  background: isOpen
                    ? "rgba(30,136,229,0.06)"
                    : "rgba(255,255,255,0.03)",
                  border: isOpen
                    ? "1px solid rgba(30,136,229,0.2)"
                    : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-start justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className="text-white/80 font-medium text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {faq.question}
                  </span>
                  <span className="shrink-0 mt-0.5">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#60A5FA]" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/30" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5">
                    <div className="h-px bg-white/[0.06] mb-4" />
                    <p className="text-white/50 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">
          Ainda tem dúvidas?{" "}
          <a
            href="#contato"
            className="text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
          >
            Manda uma mensagem →
          </a>
        </p>
      </div>
    </section>
  );
}
