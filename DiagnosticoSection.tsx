"use client";

import { useState } from "react";
import { ArrowRight, Mail, MapPin, MessageSquare, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const serviceOptions = [
  "Estratégia Digital B2B",
  "SEO & Autoridade Orgânica",
  "Conteúdo & Inbound",
  "Account-Based Marketing",
  "Branding & Posicionamento",
  "Analytics & Performance",
  "Não sei ainda — quero conversar",
];

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company || !form.message) {
      toast.error("Preencha os campos obrigatórios.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        toast.success("Mensagem enviada!");
      } else {
        toast.error(data.error || "Erro ao enviar.");
      }
    } catch {
      toast.error("Erro de conexão.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contato" className="relative section-padding overflow-hidden bg-[#020B18]">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(30,136,229,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left: info */}
          <div className="lg:col-span-2">
            <div className="tag-badge mb-6">Fale conosco</div>
            <h2
              className="text-3xl md:text-4xl font-bold text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Vamos conversar sobre{" "}
              <span className="gradient-text">seu crescimento</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              Tem uma dúvida, quer saber mais sobre algum serviço ou só quer entender
              se faz sentido trabalharmos juntos? Manda mensagem.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "contato@bescheibenagency.com.br",
                  href: "mailto:contato@bescheibenagency.com.br",
                },
                {
                  icon: MessageSquare,
                  label: "WhatsApp",
                  value: "+55 11 9 9999-9999",
                  href: "https://wa.me/5511999999999",
                },
                {
                  icon: MapPin,
                  label: "Localização",
                  value: "São Paulo, Brasil",
                  href: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4 p-4 rounded-xl glass-card group hover:border-[#1E88E5]/20 transition-all duration-200">
                    <div className="w-9 h-9 rounded-lg bg-[#1E88E5]/10 border border-[#1E88E5]/15 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#60A5FA]" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs mb-0.5">{item.label}</p>
                      <p className="text-white/75 text-sm group-hover:text-white transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {!success ? (
              <div className="p-8 rounded-2xl glass-card">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Nome *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="voce@empresa.com"
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Empresa *
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Nome da empresa"
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Telefone
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+55 11 9 0000-0000"
                        className="input-field"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Serviço de interesse
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="input-field"
                        style={{ appearance: "none" }}
                      >
                        <option value="" style={{ background: "#0F172A" }}>Selecione (opcional)</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} style={{ background: "#0F172A" }}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-white/40 mb-2 uppercase tracking-wider">
                        Mensagem *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Como posso ajudar?"
                        className="input-field resize-none"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 w-full flex items-center justify-center gap-2 btn-primary disabled:opacity-60 disabled:cursor-not-allowed justify-center"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensagem
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-12 rounded-2xl glass-card text-center"
                style={{ borderColor: "rgba(52,211,153,0.2)" }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.25)" }}
                >
                  <CheckCircle className="w-7 h-7 text-[#34D399]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  Mensagem recebida!
                </h3>
                <p className="text-white/50 text-sm">Retornamos em até 24 horas úteis.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
