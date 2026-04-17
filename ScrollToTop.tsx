"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Ricardo Almeida",
    role: "CEO, TechFlow Sistemas",
    segment: "SaaS B2B",
    quote:
      "Antes da Bescheiben, 100% dos nossos clientes vinham por indicação. Em 8 meses, 40% vêm do digital. O pipeline triplicou e, mais importante, a qualidade dos leads melhorou muito. Finalmente estamos falando com os decisores certos.",
    result: "+280% em leads qualificados",
    resultColor: "#34D399",
    initials: "RA",
    color: "#1E88E5",
  },
  {
    name: "Camila Ferreira",
    role: "Diretora de Marketing, Nexus Consultoria",
    segment: "Consultoria Empresarial",
    quote:
      "O reposicionamento de marca que a Bescheiben entregou transformou nossa percepção de mercado. Passamos a cobrar 30% mais e os clientes param de negociar preço porque entendem o valor. Isso não tem preço.",
    result: "+30% no ticket médio",
    resultColor: "#E67E22",
    initials: "CF",
    color: "#E67E22",
  },
  {
    name: "Marcos Oliveira",
    role: "Sócio-fundador, Argos Engenharia",
    segment: "Engenharia & Infraestrutura",
    quote:
      "Empresa técnica, mercado conservador — achei que marketing digital não funcionaria para nós. A Bescheiben provou que estava errado. Em 6 meses estávamos no topo do Google para as nossas palavras-chave mais importantes.",
    result: "#1 no Google em 6 meses",
    resultColor: "#60A5FA",
    initials: "MO",
    color: "#60A5FA",
  },
  {
    name: "Juliana Costa",
    role: "VP Comercial, DataBridge Analytics",
    segment: "Analytics & Data",
    quote:
      "A estratégia de ABM que desenvolveram para nós gerou 12 reuniões com contas que perseguíamos há 2 anos. A abordagem personalizada por conta muda completamente a qualidade da conversa.",
    result: "12 reuniões com contas-alvo",
    resultColor: "#A78BFA",
    initials: "JC",
    color: "#A78BFA",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="cases" className="relative section-padding overflow-hidden bg-[#020B18]">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(30,136,229,0.04) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="tag-badge mb-5 inline-flex">Resultados reais</div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            O que nossos clientes{" "}
            <span className="gradient-text">construíram</span>
          </h2>
        </div>

        {/* Main testimonial card */}
        <div
          className="relative p-8 md:p-10 rounded-2xl glass-card mb-8 overflow-hidden"
          style={{ borderColor: `${t.color}20` }}
        >
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 0% 0%, ${t.color}06 0%, transparent 60%)`,
            }}
          />

          {/* Quote icon */}
          <div
            className="absolute top-8 right-8 opacity-10"
            style={{ color: t.color }}
          >
            <Quote className="w-14 h-14" />
          </div>

          <div className="relative">
            {/* Result badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{
                background: `${t.resultColor}12`,
                border: `1px solid ${t.resultColor}25`,
                color: t.resultColor,
              }}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              {t.result}
            </div>

            <blockquote className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 font-light italic">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                style={{
                  background: `${t.color}20`,
                  border: `2px solid ${t.color}30`,
                  color: t.color,
                  fontFamily: "var(--font-display)",
                }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-white/40 text-xs">{t.role}</p>
                <p className="text-xs mt-0.5" style={{ color: `${t.color}70` }}>
                  {t.segment}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  background: i === current ? "#1E88E5" : "rgba(255,255,255,0.15)",
                }}
                aria-label={`Ir para depoimento ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow controls */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all duration-200"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all duration-200"
              aria-label="Próximo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-white/25 text-xs mt-6">
          * Nomes e empresas foram alterados para preservar a confidencialidade dos clientes.
        </p>
      </div>
    </section>
  );
}
