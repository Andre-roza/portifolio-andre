"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Code, Target } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { timeline } from "@/lib/data";
import type { TimelineItem } from "@/types";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<TimelineItem["type"], { icon: React.ComponentType<{ size?: number; className?: string }>; color: string; bg: string }> = {
  work: { icon: Briefcase, color: "#7C5CFF", bg: "#7C5CFF" },
  education: { icon: GraduationCap, color: "#00E5FF", bg: "#00E5FF" },
  project: { icon: Code, color: "#7C5CFF", bg: "#7C5CFF" },
  goal: { icon: Target, color: "#F59E0B", bg: "#F59E0B" },
};

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const cfg = TYPE_CONFIG[item.type];
  const Icon = cfg.icon;
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={cn("flex items-center gap-8", isLeft ? "flex-row" : "flex-row-reverse")}>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        whileHover={{ y: -3 }}
        className="flex-1 p-5 rounded-2xl border border-white/[0.08] bg-[#0B1220] card-glow max-w-sm"
      >
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ color: cfg.color, background: `${cfg.color}18` }}
          >
            {item.year}
          </span>
          {item.type === "goal" && (
            <span className="text-xs text-[#F59E0B] font-medium">🎯 Meta</span>
          )}
        </div>
        <h3 className="font-semibold text-[#F8FAFC] text-base mb-1">{item.title}</h3>
        <p className="text-[#7C5CFF] text-xs font-medium mb-2">{item.subtitle}</p>
        <p className="text-[#94A3B8] text-sm leading-relaxed">{item.description}</p>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
        className="relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center z-10"
        style={{ background: `${cfg.bg}15`, border: `2px solid ${cfg.bg}40` }}
      >
        <span style={{ color: cfg.color }}><Icon size={18} /></span>
        {/* Pulse for goal */}
        {item.type === "goal" && (
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-30"
            style={{ background: cfg.bg }}
          />
        )}
      </motion.div>

      {/* Spacer */}
      <div className="flex-1 max-w-sm hidden md:block" />
    </div>
  );
}

export function TimelineSection() {
  return (
    <section id="timeline" className="section-padding relative">
      <div className="absolute top-0 left-1/2 w-96 h-96 rounded-full bg-[#00E5FF]/4 blur-[120px] pointer-events-none -translate-x-1/2" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Trajetória
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Minha Jornada
          </h2>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-base">
            Da experiência prática em TI até a Engenharia de Software.
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#7C5CFF]/40 via-[#00E5FF]/20 to-[#F59E0B]/40 -translate-x-1/2 hidden md:block" aria-hidden="true" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <TimelineCard key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
