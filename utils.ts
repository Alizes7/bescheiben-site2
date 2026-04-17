"use client";

const segments = [
  "Tecnologia & SaaS",
  "Consultoria Empresarial",
  "Indústria & Manufatura",
  "Saúde & Healthtech",
  "Logística",
  "Fintechs",
  "Educação Corporativa",
  "Engenharia",
];

export default function TrustBar() {
  return (
    <section className="relative py-10 border-y border-white/[0.05] overflow-hidden bg-[#020B18]/80">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .marquee-track { animation: marquee 30s linear infinite; }
      ` }} />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, #020B18 0%, transparent 15%, transparent 85%, #020B18 100%)",
          zIndex: 2,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 mb-5">
        <p className="text-center text-white/25 text-xs font-medium tracking-widest uppercase">
          Segmentos B2B que atendemos
        </p>
      </div>

      <div className="relative overflow-hidden" style={{ zIndex: 1 }}>
        <div className="marquee-track flex gap-6 whitespace-nowrap" style={{ width: "max-content" }}>
          {[...segments, ...segments, ...segments].map((seg, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full shrink-0"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#1E88E5] opacity-60" />
              <span className="text-white/40 text-sm font-medium">{seg}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
