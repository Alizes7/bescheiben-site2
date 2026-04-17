"use client";

import { useState } from "react";
import {
  Search, FileText, Globe, BarChart3,
  Layers, Megaphone, X, ArrowRight, CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    color: "#1E88E5",
    tag: "Fundação",
    title: "Estratégia Digital B2B",
    shortDesc: "Diagnóstico completo e plano de ação customizado para o seu mercado.",
    fullDesc:
      "Antes de executar, entendemos. Mapeamos seu ICP, auditamos sua presença atual, analisamos concorrentes e construímos um roadmap estratégico com prioridades claras e métricas de sucesso definidas.",
    deliverables: [
      "Diagnóstico de presença digital",
      "Mapa de ICP e Buyer Personas",
      "Análise competitiva aprofundada",
      "Roadmap estratégico 90/180 dias",
      "KPIs e metas por fase",
    ],
    cta: "Ver detalhes",
  },
  {
    icon: Search,
    color: "#60A5FA",
    tag: "Visibilidade",
    title: "SEO & Autoridade Orgânica",
    shortDesc: "Apareça no topo quando seu cliente ideal pesquisa soluções.",
    fullDesc:
      "SEO técnico, de conteúdo e de autoridade integrados. Construímos uma máquina orgânica que gera tráfego qualificado de forma crescente — sem depender de anúncios pagos.",
    deliverables: [
      "Auditoria técnica de SEO",
      "Pesquisa e clusterização de palavras-chave",
      "Otimização on-page e off-page",
      "Link building editorial",
      "Relatórios mensais de performance",
    ],
    cta: "Ver detalhes",
  },
  {
    icon: FileText,
    color: "#E67E22",
    tag: "Conteúdo",
    title: "Conteúdo & Inbound Marketing",
    shortDesc: "Conteúdo que educa, posiciona e gera demanda de verdade.",
    fullDesc:
      "Produzimos conteúdo estratégico em todas as etapas do funil: artigos de autoridade, cases de sucesso, whitepapers, newsletters e landing pages que convertem.",
    deliverables: [
      "Estratégia editorial completa",
      "Artigos de autoridade otimizados",
      "Cases e materiais ricos",
      "Email marketing e nurturing",
      "Landing pages de conversão",
    ],
    cta: "Ver detalhes",
  },
  {
    icon: Megaphone,
    color: "#34D399",
    tag: "Geração de Demanda",
    title: "Account-Based Marketing",
    shortDesc: "Marketing cirúrgico direcionado às contas que você quer fechar.",
    fullDesc:
      "ABM para empresas B2B que perseguem contas específicas de alto valor. Identificamos, engajamos e convertemos decisores nas empresas certas — com personalização em escala.",
    deliverables: [
      "Seleção e qualificação de contas-alvo",
      "Conteúdo personalizado por conta",
      "Campanhas multi-canal sincronizadas",
      "Score de engajamento por conta",
      "Inteligência de intenção de compra",
    ],
    cta: "Ver detalhes",
  },
  {
    icon: Layers,
    color: "#A78BFA",
    tag: "Identidade",
    title: "Branding & Posicionamento",
    shortDesc: "Construa uma marca que cobra o que vale e inspira confiança.",
    fullDesc:
      "Do reposicionamento estratégico à identidade visual completa. Criamos marcas B2B que comunicam expertise, geram confiança e justificam ticket premium.",
    deliverables: [
      "Plataforma de marca e posicionamento",
      "Identidade visual corporativa",
      "Mensagem e tom de voz",
      "Templates e brand guidelines",
      "Apresentação institucional",
    ],
    cta: "Ver detalhes",
  },
  {
    icon: BarChart3,
    color: "#F472B6",
    tag: "Inteligência",
    title: "Analytics & Performance",
    shortDesc: "Dados que guiam decisões — não relatórios que coletam poeira.",
    fullDesc:
      "Implementação de tracking completo, dashboards executivos e análise contínua. Você sabe exatamente o que está funcionando, o ROI real de cada canal e onde investir mais.",
    deliverables: [
      "Setup completo de GA4 e Tag Manager",
      "Dashboard executivo personalizado",
      "Atribuição multi-touch de leads",
      "Relatórios mensais com insights",
      "Reuniões de revisão estratégica",
    ],
    cta: "Ver detalhes",
  },
];

export default function ServicesSection() {
  const [activeModal, setActiveModal] = useState<number | null>(null);

  return (
    <section id="servicos" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(30,136,229,0.04) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="tag-badge mb-5 inline-flex">Serviços</div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            O que entregamos para{" "}
            <span className="gradient-text">escalar seu negócio</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Serviços integrados desenhados especificamente para empresas B2B que
            buscam crescimento previsível e posicionamento de mercado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-2xl glass-card cursor-pointer overflow-hidden"
                style={{ transition: "all 0.35s ease" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${service.color}25`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${service.color}10`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
                onClick={() => setActiveModal(i)}
              >
                {/* Glow bg on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(ellipse at 0% 0%, ${service.color}08 0%, transparent 60%)`,
                  }}
                />

                {/* Top bar */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: `${service.color}90` }}
                  >
                    {service.tag}
                  </span>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{
                      background: `${service.color}12`,
                      border: `1px solid ${service.color}20`,
                    }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: service.color, width: 18, height: 18 }} />
                  </div>
                </div>

                <h3
                  className="text-white font-bold text-lg mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                <button
                  className="flex items-center gap-2 text-sm font-medium transition-all duration-300 group/btn"
                  style={{ color: service.color }}
                >
                  {service.cta}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-white/40 text-sm mb-4">
            Não sabe por onde começar?
          </p>
          <a href="#diagnostico" className="btn-primary">
            Receba um diagnóstico personalizado
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Service Modal */}
      {activeModal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(2,11,24,0.85)", backdropFilter: "blur(12px)" }}
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl p-8 glass-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{
              border: `1px solid ${services[activeModal].color}20`,
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            {/* Close */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-lg glass flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{
                background: `${services[activeModal].color}15`,
                border: `1px solid ${services[activeModal].color}25`,
              }}
            >
              {(() => {
                const Icon = services[activeModal].icon;
                return <Icon className="w-5 h-5" style={{ color: services[activeModal].color }} />;
              })()}
            </div>

            <span
              className="text-xs font-semibold tracking-widest uppercase mb-2 block"
              style={{ color: `${services[activeModal].color}80` }}
            >
              {services[activeModal].tag}
            </span>
            <h3
              className="text-white font-bold text-2xl mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {services[activeModal].title}
            </h3>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              {services[activeModal].fullDesc}
            </p>

            <div className="mb-8">
              <h4 className="text-white/80 font-semibold text-sm mb-4">
                O que está incluso:
              </h4>
              <ul className="space-y-3">
                {services[activeModal].deliverables.map((d, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0"
                      style={{ color: services[activeModal].color }}
                    />
                    <span className="text-white/65 text-sm">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#diagnostico"
              onClick={() => setActiveModal(null)}
              className="btn-primary w-full justify-center"
            >
              Falar sobre este serviço
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
