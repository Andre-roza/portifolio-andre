import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Tag, CheckCircle, Lightbulb } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projects } from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Projeto não encontrado" };
  return {
    title: `${project.title} | André Roza`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const TAG_COLORS: Record<string, string> = {
    TypeScript: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    JavaScript: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    Java: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    Python: "text-yellow-300 bg-yellow-300/10 border-yellow-300/20",
    HTML5: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    CSS3: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    default: "text-[#94A3B8] bg-white/[0.05] border-white/10",
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#94A3B8] text-sm hover:text-[#F8FAFC] transition-colors mb-10 mt-6"
          >
            <ArrowLeft size={15} />
            Voltar aos projetos
          </Link>

          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {project.featured && (
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#7C5CFF]/20 text-[#7C5CFF] border border-[#7C5CFF]/30">
                  Destaque
                </span>
              )}
              <span className="text-[#94A3B8] text-xs">{project.year}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] mb-4 leading-tight">
              {project.title}
            </h1>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-white/[0.1] bg-white/[0.04] text-[#F8FAFC] hover:bg-white/[0.08] transition-all"
                aria-label={`GitHub — ${project.title}`}
              >
                <GithubIcon size={15} />
                Ver no GitHub
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-[#7C5CFF] text-white hover:bg-[#9B7FFF] transition-all"
                  aria-label={`Demo — ${project.title}`}
                >
                  <ExternalLink size={15} />
                  Ver Demo
                </a>
              )}
            </div>
          </div>

          {/* Project image area */}
          <div className="h-64 sm:h-80 rounded-2xl border border-white/[0.08] bg-[#0B1220] mb-10 flex items-center justify-center overflow-hidden">
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background: `radial-gradient(ellipse at center, rgba(124,92,255,0.15) 0%, transparent 70%)`,
              }}
            >
              <span className="text-[#94A3B8]/30 text-sm">Preview do projeto</span>
            </div>
          </div>

          {/* Long description */}
          <div className="p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220] mb-6">
            <h2 className="text-[#F8FAFC] font-semibold text-lg mb-4">Sobre o projeto</h2>
            <p className="text-[#94A3B8] leading-relaxed">{project.longDescription}</p>
          </div>

          {/* Tags */}
          <div className="p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220] mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Tag size={15} className="text-[#7C5CFF]" />
              <h2 className="text-[#F8FAFC] font-semibold text-lg">Tecnologias</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${
                    TAG_COLORS[tag] || TAG_COLORS.default
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {/* Challenges */}
            <div className="p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220]">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="text-[#7C5CFF]" size={15} />
                <h2 className="text-[#F8FAFC] font-semibold">Desafios</h2>
              </div>
              <ul className="space-y-2.5">
                {project.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                    <span className="text-[#7C5CFF] mt-0.5 flex-shrink-0">▸</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Learnings */}
            <div className="p-7 rounded-2xl border border-white/[0.08] bg-[#0B1220]">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="text-[#00E5FF]" size={15} />
                <h2 className="text-[#F8FAFC] font-semibold">Aprendizados</h2>
              </div>
              <ul className="space-y-2.5">
                {project.learnings.map((l) => (
                  <li key={l} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                    <span className="text-[#00E5FF] mt-0.5 flex-shrink-0">▸</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#94A3B8] text-sm hover:text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={15} />
            Ver todos os projetos
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
