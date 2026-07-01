"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { config } from "@/lib/config";

// Substitua pelo seu endpoint Formspree: https://formspree.io/
const FORMSPREE_ID = "xpwqqrlg"; // Placeholder — crie em formspree.io e substitua

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const SOCIAL_LINKS = [
  {
    icon: Mail,
    label: "Email",
    value: config.email,
    href: `mailto:${config.email}`,
    color: "#7C5CFF",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: config.linkedinDisplay,
    href: config.linkedin,
    color: "#0A66C2",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/Andre-roza",
    href: config.github,
    color: "#F8FAFC",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: config.whatsappDisplay,
    href: `https://wa.me/${config.whatsapp}?text=Olá%20André%2C%20vi%20seu%20portfólio%20e%20gostaria%20de%20conversar!`,
    color: "#25D366",
  },
];

export function ContactSection() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!form.email.trim()) newErrors.email = "Email é obrigatório";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Email inválido";
    if (!form.subject.trim()) newErrors.subject = "Assunto é obrigatório";
    if (!form.message.trim()) newErrors.message = "Mensagem é obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border bg-white/[0.03] text-[#F8FAFC] text-sm placeholder-[#94A3B8]/50 outline-none transition-all duration-200 focus:bg-white/[0.05] ${
      errors[field]
        ? "border-red-500/40 focus:border-red-500/60"
        : "border-white/[0.08] focus:border-[#7C5CFF]/50"
    }`;

  return (
    <section id="contato" className="section-padding relative">
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-[#7C5CFF]/6 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Contato
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Vamos Conversar
          </h2>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-base">
            Estou disponível para estágio e oportunidades em tecnologia. Entre em contato!
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Social links */}
          <div className="lg:col-span-2 space-y-4">
            <ScrollReveal direction="left">
              <p className="text-[#F8FAFC] font-semibold text-sm mb-5">Outras formas de contato</p>
            </ScrollReveal>

            {SOCIAL_LINKS.map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.label} direction="left" delay={i * 0.08}>
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, scale: 1.01 }}
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.08] bg-[#0B1220] hover:border-white/[0.15] transition-all duration-200 group"
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}18` }}
                    >
                      <span style={{ color: item.color }}><Icon size={18} /></span>
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">{item.label}</p>
                      <p className="text-[#F8FAFC] text-sm font-medium group-hover:text-[#7C5CFF] transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Form */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-3">
            <div className="p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220]">
              <h3 className="font-semibold text-[#F8FAFC] text-base mb-6">Enviar mensagem</h3>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-[#F8FAFC] font-semibold text-lg">Mensagem enviada!</p>
                      <p className="text-[#94A3B8] text-sm mt-1">Responderei em breve. Obrigado!</p>
                    </div>
                    <button
                      onClick={() => setStatus("idle")}
                      className="text-[#7C5CFF] text-sm hover:underline"
                    >
                      Enviar outra mensagem
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="text-[#94A3B8] text-xs mb-1.5 block">
                          Nome *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Seu nome"
                          autoComplete="name"
                          className={inputClass("name")}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="text-[#94A3B8] text-xs mb-1.5 block">
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="seu@email.com"
                          autoComplete="email"
                          className={inputClass("email")}
                        />
                        {errors.email && (
                          <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="text-[#94A3B8] text-xs mb-1.5 block">
                        Assunto *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Proposta de estágio, parceria..."
                        className={inputClass("subject")}
                      />
                      {errors.subject && (
                        <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-[#94A3B8] text-xs mb-1.5 block">
                        Mensagem *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Sua mensagem aqui..."
                        className={`${inputClass("message")} resize-none`}
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                      )}
                    </div>

                    {status === "error" && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        <AlertCircle size={15} />
                        Erro ao enviar. Tente via email ou WhatsApp.
                      </div>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#7C5CFF] text-white hover:bg-[#9B7FFF] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Enviar mensagem
                        </>
                      )}
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
