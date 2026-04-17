import Link from "next/link";
import { ExternalLink, Share2, Mail, ArrowRight, MapPin } from "lucide-react";

const services = [
  "Estratégia Digital B2B",
  "Geração de Demanda",
  "SEO & Autoridade",
  "Branding Corporativo",
  "Conteúdo & Inbound",
  "Analytics & Dados",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#020B18]">
      {/* Top CTA band */}
      <div className="border-b border-white/[0.06] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#1E88E5]/70 uppercase mb-2">
              Pronto para crescer?
            </p>
            <h2
              className="text-2xl md:text-3xl font-bold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Vamos construir sua presença{" "}
              <span className="gradient-text">de autoridade.</span>
            </h2>
          </div>
          <a
            href="#diagnostico"
            className="shrink-0 flex items-center gap-2 text-sm font-semibold text-white bg-[#E67E22] hover:bg-[#F39C12] px-6 py-3.5 rounded-lg transition-all duration-300 hover:shadow-[0_4px_20px_rgba(230,126,34,0.4)] hover:-translate-y-0.5"
          >
            Solicitar Diagnóstico
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-[#1E88E5] rounded-lg flex items-center justify-center">
                <span
                  className="text-white font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  B
                </span>
              </div>
              <span
                className="text-white font-bold text-xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Bescheiben<span className="text-[#1E88E5]">.</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Agência de marketing digital especializada em mercados B2B complexos.
              Transformamos expertise técnica em autoridade de mercado e crescimento
              sustentável.
            </p>
            <div className="flex items-center gap-1.5 mt-4 text-white/40 text-sm">
              <MapPin className="w-3.5 h-3.5" />
              <span>São Paulo, Brasil</span>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://linkedin.com/company/bescheiben"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-[#1E88E5] hover:border-[#1E88E5]/30 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/bescheiben"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-[#E67E22] hover:border-[#E67E22]/30 transition-all duration-200"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="mailto:contato@bescheibenagency.com.br"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-white font-semibold text-sm mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Serviços
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-white font-semibold text-sm mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-white/40">
              <li>
                <a
                  href="mailto:contato@bescheibenagency.com.br"
                  className="hover:text-white/80 transition-colors"
                >
                  contato@bescheibenagency.com.br
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/80 transition-colors"
                >
                  +55 11 9 9999-9999
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-[#1E88E5]/10 border border-[#1E88E5]/15">
              <p className="text-xs text-[#93C5FD] font-medium mb-1">
                Diagnóstico Gratuito
              </p>
              <p className="text-xs text-white/40">
                Análise completa da sua presença digital sem custo.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Bescheiben Digital Agency. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacidade" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacidade
            </a>
            <a href="/termos" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Termos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
