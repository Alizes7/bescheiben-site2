"use client";

import { Target, BarChart3, Megaphone, Shield, Zap, Globe } from "lucide-react";

const pillars = [
  {
    icon: Target,
    color: "#1E88E5",
    title: "Posicionamento estratégico",
    description:
      "Definimos o seu lugar único no mercado. Comunicação que diferencia, não que imita. Sua proposta de valor deixa de ser genérica e passa a ser irrecusável.",
  },
  {
    icon: Globe,
    color: "#60A5FA",
    title: "Presença digital de autoridade",
    description:
      "Site, SEO e conteúdo construídos para ser encontrado por quem decide comprar. Visibilidade onde o seu cliente ideal pesquisa.",
  },
  {
    icon: Megaphone,
    color: "#E67E22",
    title: "Geração de demanda qualificada",
    description:
      "Estratégias de Inbound e Account-Based Marketing que atraem prospects com perfil ideal — não volume, mas qualidade.",
  },
  {
    icon: BarChart3,
    color: "#34D399",
    title: "Pipeline previsível",
    description:
      "Construímos um funil de vendas com fluxo constante de oportunidades. Fim da dependência de indicações e sazonalidade.",
  },
  {
    icon: Zap,
    color: "#A78BFA",
    title: "Conteúdo que educa e converte",
    description:
      "Artigos, cases e materiais ricos que educam seu mercado, constroem confiança e reduzem o ciclo de vendas.",
  },
  {
    icon: Shield,
    color: "#F472B6",
    title: "Dados e decisões inteligentes",
    description:
      "Dashboards claros, relatórios que fazem sentido e otimização contínua baseada em resultados reais — não em achismos.",
  },
];

export default function HowWeHelpSection() {
  return (
    <section className="relative section-padding overflow-hidden bg-[#020B18]">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute right-0 top-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(30,136,229,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="tag-badge mb-5 inline-flex">A Solução</div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Como transformamos{" "}
            <span className="gradient-text">expertise em crescimento</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Uma abordagem integrada que leva sua empresa de invisível a referência
            de mercado — com estratégia, consistência e dados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-2xl glass-card cursor-default overflow-hidden"
                style={{ transition: "all 0.4s ease" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${item.color}30`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                }}
              >
                {/* Corner gradient */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 100% 0%, ${item.color}10 0%, transparent 70%)`,
                  }}
                />

                {/* Number */}
                <div
                  className="text-6xl font-bold absolute top-4 right-5 leading-none select-none"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: `${item.color}08`,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}20`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>

                <h3
                  className="text-white font-semibold text-base mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
