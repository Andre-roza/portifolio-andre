"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Target, Cpu } from "lucide-react";
import { ScrollReveal, StaggerReveal, staggerItem } from "@/components/ui/ScrollReveal";
import { config } from "@/lib/config";

const highlights = [
  {
    icon: Briefcase,
    title: "Jovem Aprendiz",
    desc: "Experiência em Help Desk e suporte de TI",
    color: "#7C5CFF",
  },
  {
    icon: GraduationCap,
    title: "UNISA",
    desc: "Eng. de Software — Em andamento",
    color: "#00E5FF",
  },
  {
    icon: Cpu,
    title: "Multidisciplinar",
    desc: "Dev, QA, Dados e Suporte técnico",
    color: "#7C5CFF",
  },
  {
    icon: Target,
    title: "Objetivo",
    desc: "Estágio em tecnologia",
    color: "#00E5FF",
  },
];

export function AboutSection() {
  const exp = config.experience[0];

  return (
    <section id="sobre" className="section-padding relative">
      {/* Background blur */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#00E5FF]/4 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Sobre mim
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Quem é André Roza
          </h2>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-base leading-relaxed">
            Estudante de Engenharia de Software apaixonado por tecnologia, com experiência prática em TI e foco em criar soluções reais.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Texto */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <p className="text-[#94A3B8] leading-relaxed text-base">
                Sou <span className="text-[#F8FAFC] font-medium">André Roza</span>, estudante de Engenharia de Software na <span className="text-[#7C5CFF] font-medium">UNISA</span>, com experiência prática em TI como Jovem Aprendiz. Atuei em help desk, suporte técnico e infraestrutura — desenvolvendo uma visão sólida de como a tecnologia funciona na prática.
              </p>
              <p className="text-[#94A3B8] leading-relaxed text-base">
                Minha jornada combina teoria acadêmica com prática real: desenvolvo projetos pessoais em <span className="text-[#F8FAFC] font-medium">TypeScript, Python e Java</span>, estudo banco de dados, QA e desenvolvimento web, sempre buscando entender como construir software de qualidade.
              </p>
              <p className="text-[#94A3B8] leading-relaxed text-base">
                Busco minha primeira oportunidade de estágio para aplicar meus conhecimentos em um ambiente profissional, aprender com equipes experientes e contribuir com projetos reais que geram impacto.
              </p>

              {/* Experiência */}
              <div className="p-5 rounded-xl border border-white/[0.08] bg-[#0B1220]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#7C5CFF]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Briefcase size={18} className="text-[#7C5CFF]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                      <div>
                        <h3 className="font-semibold text-[#F8FAFC] text-sm">{exp.role}</h3>
                        <p className="text-[#94A3B8] text-xs">{exp.period}</p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full border border-green-500/30 text-green-400 bg-green-500/10">
                        Concluído
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {exp.activities.map((act) => (
                        <li key={act} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                          <span className="text-[#7C5CFF] mt-0.5 flex-shrink-0">▸</span>
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Cards de destaque */}
          <ScrollReveal direction="right" delay={0.15}>
            <StaggerReveal className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, title, desc, color }) => (
                <motion.div
                  key={title}
                  variants={staggerItem}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-5 rounded-xl border border-white/[0.08] bg-[#0B1220] card-glow cursor-default"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: `${color}18` }}
                  >
                    <span style={{ color }}><Icon size={18} /></span>
                  </div>
                  <h3 className="font-semibold text-[#F8FAFC] text-sm mb-1">{title}</h3>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </StaggerReveal>

            {/* Formação card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-4 p-5 rounded-xl border border-[#00E5FF]/20 bg-[#00E5FF]/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/15 flex items-center justify-center">
                  <GraduationCap size={18} className="text-[#00E5FF]" />
                </div>
                <div>
                  <p className="text-[#F8FAFC] font-semibold text-sm">{config.education.institution}</p>
                  <p className="text-[#94A3B8] text-xs">{config.education.course} · {config.education.start} – {config.education.end}</p>
                </div>
                <span className="ml-auto text-xs px-2.5 py-1 rounded-full border border-[#00E5FF]/30 text-[#00E5FF] bg-[#00E5FF]/10">
                  {config.education.status}
                </span>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
