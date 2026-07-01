"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Code2, Globe, Gamepad2, GraduationCap, Server } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import Link from "next/link";
import { ScrollReveal, StaggerReveal, staggerItem } from "@/components/ui/ScrollReveal";
import { projects } from "@/lib/data";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  web: Globe,
  game: Gamepad2,
  backend: Server,
  academic: GraduationCap,
  data: Code2,
  mobile: Code2,
};

const CATEGORY_LABELS: Record<string, string> = {
  web: "Web",
  game: "Game",
  backend: "Backend",
  academic: "Acadêmico",
  data: "Dados",
  mobile: "Mobile",
};

const TAG_COLORS: Record<string, string> = {
  "Next.js": "text-[#F8FAFC] bg-white/10",
  "TypeScript": "text-blue-400 bg-blue-400/10",
  "React": "text-cyan-400 bg-cyan-400/10",
  "Java": "text-orange-400 bg-orange-400/10",
  "HTML5": "text-orange-500 bg-orange-500/10",
  "CSS3": "text-blue-500 bg-blue-500/10",
  "Python": "text-yellow-400 bg-yellow-400/10",
  "default": "text-[#94A3B8] bg-white/[0.05]",
};

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const CatIcon = CATEGORY_ICONS[project.category] || Globe;

  return (
    <motion.div
      variants={staggerItem}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={cn(
        "relative group rounded-2xl border border-white/[0.08] bg-[#0B1220] overflow-hidden transition-all duration-300",
        "hover:border-[#7C5CFF]/30 hover:shadow-[0_0_40px_rgba(124,92,255,0.08)]"
      )}
    >
      {/* Image area */}
      <div className="relative h-44 overflow-hidden bg-[#0f1a2e]">
        <motion.div
          animate={hovered ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full h-full"
        >
          {/* Placeholder gradient por categoria */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${
                project.category === "game"
                  ? "#0f0a2a, #1a0f3a"
                  : project.category === "backend"
                  ? "#0a1a0f, #0f2a1a"
                  : "#0a0f2a, #0f1a3a"
              })`,
            }}
          >
            <CatIcon size={40} className="text-white/10" />
          </div>
        </motion.div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-[#7C5CFF]/20 text-[#7C5CFF] border border-[#7C5CFF]/30">
            Destaque
          </div>
        )}

        {/* Category */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs glass text-[#94A3B8]">
          <CatIcon size={10} />
          {CATEGORY_LABELS[project.category]}
        </div>

        {/* Hover overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-[#F8FAFC] text-base leading-tight group-hover:text-[#7C5CFF] transition-colors">
            {project.title}
          </h3>
          <span className="text-[#94A3B8]/50 text-xs flex-shrink-0 ml-2">{project.year}</span>
        </div>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={cn("badge text-xs", TAG_COLORS[tag] || TAG_COLORS.default)}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="badge text-xs text-[#94A3B8]/60">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub — ${project.title}`}
            className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <GithubIcon size={13} />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demo — ${project.title}`}
              className="flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#00E5FF] transition-colors"
            >
              <ExternalLink size={13} />
              Demo
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Ver detalhes — ${project.title}`}
            className="ml-auto flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#7C5CFF]/10 text-[#7C5CFF] hover:bg-[#7C5CFF]/20 transition-all"
          >
            Detalhes
            <ArrowUpRight size={11} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projetos" className="section-padding relative">
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-[#7C5CFF]/5 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            Portfólio
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Projetos Reais
          </h2>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-base">
            Repositórios reais do GitHub — aplicações, estudos e projetos acadêmicos.
          </p>
        </ScrollReveal>

        {/* Projects grid */}
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </StaggerReveal>

        {/* GitHub CTA */}
        <ScrollReveal className="text-center mt-12">
          <a
            href="https://github.com/Andre-roza"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border border-white/[0.1] bg-white/[0.03] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/[0.2] hover:bg-white/[0.06] transition-all duration-200"
          >
            <GithubIcon size={15} />
            Ver todos os repositórios no GitHub
            <ArrowUpRight size={13} />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
