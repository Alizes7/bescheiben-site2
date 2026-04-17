"use client";

import { useState } from "react";
import { Compass, FlaskConical, Rocket, BarChart2, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: Compass,
    phase: "Fase 01",
    title: "Diagnóstico & Estratégia",
    duration: "Semanas 1–2",
    color: "#1E88E5",
    description:
      "Auditoria completa da sua presença digital, entendimento do mercado, concorrentes e ICP. Entregamos um roadmap estratégico com prioridades claras e resultados esperados por fase.",
    actions: [
      "Entrevistas com stakeholders",
      "Auditoria digital completa",
      "Análise de concorrentes",
      "Definição de KPIs e metas",
    ],
  },
  {
    icon: FlaskConical,
    phase: "Fase 02",
    title: "Fundação & Posicionamento",
    duration: "Semanas 3–6",
    color: "#60A5FA",
    description:
      "Construção da base: posicionamento de marca, mensagem principal, identidade digital e estrutura técnica para escalar. Sem fundação sólida, nenhuma estratégia sustenta.",
    actions: [
      "Plataforma de marca",
      "Site otimizado para conversão",
      "Setup de analytics e CRM",
      "Criação de conteúdos âncora",
    ],
  },
  {
    icon: Rocket,
    phase: "Fase 03",
    title: "Execução & Geração de Demanda",
    duration: "Meses 2–4",
    color: "#E67E22",
    description:
      "Ativação de todos os canais definidos na estratégia. Conteúdo publicado, campanhas ativas, SEO em evolução e ABM em movimento. Aqui o pipeline começa a se formar.",
    actions: [
      "Produção e publicação de conteúdo",
      "Campanhas de geração de demanda",
      "ABM para contas prioritárias",
      "Otimização de funil de conversão",
    ],
  },
  {
    icon: BarChart2,
    phase: "Fase 04",
    title: "Otimização & Escala",
    duration: "Meses 4–6",
    color: "#34D399",
    description:
      "Análise contínua dos dados para entender o que gera mais resultado e dobrar a aposta. Reduzimos o CAC, aumentamos a qualidade dos leads e maximizamos o ROI.",
    actions: [
      "Análise de atribuição de leads",
      "Testes A/B em páginas e campanhas",
      "Expansão de canais vencedores",
      "Relatórios executivos mensais",
    ],
  },
  {
    icon: RefreshCw,
    phase: "Fase 05",
    title: "Crescimento Contínuo",
    duration: "A partir do mês 6",
    color: "#A78BFA",
    description:
      "Com a máquina rodando, focamos em expansão: novos mercados, novos conteúdos, novas campanhas. Sua empresa cresce de forma previsível com um motor de marketing sempre ativo.",
    actions: [
      "Planejamento trimestral de conteúdo",
      "Expansão para novos canais",
      "Programas de indicação estruturados",
      "Revisão estratégica trimestral",
    ],
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const active = steps[activeStep];
  const ActiveIcon = active.icon;

  return (
    <section id="processo" className="relative section-padding overflow-hidden bg-[#020B18]">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="tag-badge mb-5 inline-flex">Metodologia</div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Um processo <span className="gradient-text">sem achismos</span>,{" "}
            <br className="hidden md:block" />
            do diagnóstico ao crescimento
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Cada projeto segue uma metodologia estruturada que elimina desperdício
            de recursos e maximiza resultados em cada fase.
          </p>
        </div>

        {/* Step tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              style={
                activeStep === i
                  ? {
                      background: `${step.color}15`,
                      border: `1px solid ${step.color}30`,
                      color: step.color,
                    }
                  : {
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      color: "rgba(255,255,255,0.4)",
                    }
              }
            >
              <span
                className="text-xs font-bold"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="hidden sm:block">{step.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Active step content */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 rounded-2xl glass-card overflow-hidden relative"
          style={{ borderColor: `${active.color}20` }}
        >
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 0% 0%, ${active.color}08 0%, transparent 60%)`,
            }}
          />

          {/* Left: info */}
          <div className="relative">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: `${active.color}12`,
                  border: `1px solid ${active.color}20`,
                }}
              >
                <ActiveIcon className="w-5 h-5" style={{ color: active.color }} />
              </div>
              <div>
                <p
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: `${active.color}80`, fontFamily: "var(--font-mono)" }}
                >
                  {active.phase}
                </p>
                <p className="text-xs text-white/35">{active.duration}</p>
              </div>
            </div>

            <h3
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {active.title}
            </h3>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              {active.description}
            </p>

            {/* Progress bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${((activeStep + 1) / steps.length) * 100}%`,
                    background: `linear-gradient(90deg, ${active.color}, ${active.color}80)`,
                  }}
                />
              </div>
              <span className="text-xs text-white/30" style={{ fontFamily: "var(--font-mono)" }}>
                {activeStep + 1}/{steps.length}
              </span>
            </div>
          </div>

          {/* Right: actions */}
          <div className="relative">
            <h4 className="text-white/60 font-medium text-sm mb-5 uppercase tracking-wider">
              Atividades desta fase
            </h4>
            <ul className="space-y-3">
              {active.actions.map((action, j) => (
                <li
                  key={j}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
                    style={{
                      background: `${active.color}15`,
                      color: active.color,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {j + 1}
                  </div>
                  <span className="text-white/65 text-sm">{action}</span>
                </li>
              ))}
            </ul>

            {/* Nav buttons */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="flex-1 py-3 rounded-xl text-sm font-medium border border-white/[0.08] text-white/40 hover:text-white/70 hover:border-white/15 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← Anterior
              </button>
              <button
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                disabled={activeStep === steps.length - 1}
                className="flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{
                  background: `${active.color}15`,
                  border: `1px solid ${active.color}25`,
                  color: active.color,
                }}
              >
                Próxima →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
