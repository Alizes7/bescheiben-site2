"use client";

import { AlertTriangle, TrendingDown, Users, Search } from "lucide-react";

const challenges = [
  {
    icon: Search,
    title: "Invisibilidade digital",
    description:
      "Sua empresa tem anos de expertise, mas quando o cliente pesquisa, encontra o concorrente. O Google não conhece o seu valor.",
  },
  {
    icon: Users,
    title: "Dependência de indicações",
    description:
      "O pipeline depende 100% de indicações e relacionamento. Funciona — até parar. Escalabilidade zero.",
  },
  {
    icon: TrendingDown,
    title: "Conteúdo que não converte",
    description:
      "Há investimento em posts e artigos, mas sem estratégia por trás. Engajamento vazio, pipeline estagnado.",
  },
  {
    icon: AlertTriangle,
    title: "Posicionamento genérico",
    description:
      "A comunicação não diferencia. No mercado B2B, parecer igual ao concorrente é competir só por preço.",
  },
];

export default function ChallengeSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(230,126,34,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <div className="tag-badge mb-5">O Diagnóstico</div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Empresas B2B excepcionais{" "}
            <span className="text-[#E67E22]">invisíveis</span>{" "}
            para os clientes certos
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Você constrói soluções complexas, entrega valor real, tem cases
            impressionantes — mas sua presença digital não reflete isso. Reconhece
            algum desses cenários?
          </p>
        </div>

        {/* Challenge cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {challenges.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-2xl glass-card hover:border-[#E67E22]/20 transition-all duration-400 cursor-default"
                style={{ transition: "all 0.4s ease" }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 20% 50%, rgba(230,126,34,0.04) 0%, transparent 70%)",
                  }}
                />

                <div className="flex gap-5">
                  <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-[#E67E22]/10 border border-[#E67E22]/15 group-hover:bg-[#E67E22]/15 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#E67E22]" />
                  </div>
                  <div>
                    <h3
                      className="text-white font-semibold text-base mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bridge statement */}
        <div className="max-w-3xl mx-auto text-center p-8 rounded-2xl relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.04) 100%)",
            border: "1px solid rgba(30,136,229,0.15)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(30,136,229,0.1) 0%, transparent 60%)",
            }}
          />
          <p className="relative text-lg md:text-xl text-white/80 leading-relaxed font-light">
            O problema não é a qualidade do que você entrega.
            <br />
            <strong className="text-white font-semibold">
              É que os clientes certos ainda não sabem que você existe.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
