"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Wrench, TestTube, BarChart3, Globe } from "lucide-react";
import { ScrollReveal, StaggerReveal, staggerItem } from "@/components/ui/ScrollReveal";
import { skillCategories } from "@/lib/data";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Code2, Database, Wrench, TestTube, BarChart3, Globe,
};

function SkillBar({ level, delay = 0 }: { level: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="skill-bar">
      <motion.div
        className="skill-bar-fill"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: level / 100 } : { scaleX: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#7C5CFF]/5 blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Habilidades
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Stack & Tecnologias
          </h2>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-base">
            Tecnologias e ferramentas que estudo e aplico em projetos reais.
          </p>
        </ScrollReveal>

        {/* Grid de categorias */}
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => {
            const Icon = ICONS[cat.icon] || Code2;
            return (
              <motion.div
                key={cat.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl border border-white/[0.08] bg-[#0B1220] card-glow group"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#7C5CFF]/15 flex items-center justify-center group-hover:bg-[#7C5CFF]/25 transition-colors">
                    <Icon size={16} className="text-[#7C5CFF]" />
                  </div>
                  <h3 className="font-semibold text-[#F8FAFC] text-sm">{cat.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[#94A3B8] text-xs">{skill.name}</span>
                        <span className="text-[#7C5CFF] text-xs font-medium">{skill.level}%</span>
                      </div>
                      <SkillBar level={skill.level} delay={ci * 0.05 + si * 0.08} />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
