"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FolderOpen, Cpu, Clock, BookOpen } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useCounter } from "@/hooks/useScrollSpy";
import { config } from "@/lib/config";

interface StatItem {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: number;
  suffix: string;
  color: string;
}

const stats: StatItem[] = [
  { icon: FolderOpen, label: "Projetos no GitHub", value: config.stats.projects, suffix: "+", color: "#7C5CFF" },
  { icon: Cpu, label: "Tecnologias", value: config.stats.technologies, suffix: "+", color: "#00E5FF" },
  { icon: Clock, label: "Horas de estudo", value: config.stats.studyHours, suffix: "+", color: "#7C5CFF" },
  { icon: BookOpen, label: "Cursos concluídos", value: config.stats.courses, suffix: "", color: "#00E5FF" },
];

function StatCard({ item, index }: { item: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const count = useCounter(item.value, 1800, isInView);
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220] card-glow text-center overflow-hidden group"
    >
      {/* Background glow */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        style={{ background: `${item.color}20` }}
        aria-hidden="true"
      />

      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
        style={{ background: `${item.color}15` }}
      >
        <span style={{ color: item.color }}><Icon size={22} /></span>
      </div>

      <div className="text-4xl font-bold text-[#F8FAFC] mb-2 tabular-nums">
        {count}
        <span style={{ color: item.color }}>{item.suffix}</span>
      </div>

      <p className="text-[#94A3B8] text-sm">{item.label}</p>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section id="stats" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-gradient-to-r from-[#7C5CFF]/10 via-[#00E5FF]/5 to-[#7C5CFF]/10 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Números
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Em Números
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item, i) => (
            <StatCard key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
