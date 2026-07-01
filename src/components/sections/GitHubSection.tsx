"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink, Code2, Calendar, Loader2, AlertCircle } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ScrollReveal, StaggerReveal, staggerItem } from "@/components/ui/ScrollReveal";
import { useGitHub } from "@/hooks/useGitHub";
import { config } from "@/lib/config";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  Java: "#B07219",
  HTML: "#E34F26",
  CSS: "#1572B6",
  default: "#7C5CFF",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("pt-BR", { month: "short", year: "numeric" });
}

export function GitHubSection() {
  const { user, repos, languageStats, loading, error } = useGitHub();

  return (
    <section id="github" className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#7C5CFF]/5 blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#7C5CFF] text-sm font-medium mb-4 uppercase tracking-widest">
            <div className="section-line" />
            GitHub
            <div className="section-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
            Open Source
          </h2>
          <p className="text-[#94A3B8] max-w-xl mx-auto text-base">
            Dados carregados em tempo real direto da API pública do GitHub.
          </p>
        </ScrollReveal>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-[#94A3B8]">
            <Loader2 size={32} className="animate-spin mb-4 text-[#7C5CFF]" />
            <p className="text-sm">Carregando dados do GitHub...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex flex-col items-center justify-center py-20 text-[#94A3B8]">
            <AlertCircle size={32} className="mb-4 text-red-400" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Profile card + Language stats */}
            <div className="grid lg:grid-cols-3 gap-5 mb-8">
              {/* Profile */}
              {user && (
                <ScrollReveal className="lg:col-span-1">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-2xl border border-white/[0.08] bg-[#0B1220] h-full"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#7C5CFF]/30 flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={config.avatar}
                          alt="André Roza — GitHub"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[#F8FAFC] text-sm">@Andre-roza</p>
                        <p className="text-[#94A3B8] text-xs">André Roza</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: "Repos", value: user.public_repos },
                        { label: "Seguidores", value: user.followers },
                        { label: "Seguindo", value: user.following },
                      ].map(({ label, value }) => (
                        <div key={label} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <p className="text-[#F8FAFC] font-bold text-xl">{value}</p>
                          <p className="text-[#94A3B8] text-xs mt-0.5">{label}</p>
                        </div>
                      ))}
                    </div>

                    <a
                      href={config.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-white/[0.1] text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/[0.2] transition-all"
                    >
                      <GithubIcon size={14} />
                      Ver perfil
                      <ExternalLink size={11} />
                    </a>
                  </motion.div>
                </ScrollReveal>
              )}

              {/* Languages */}
              <ScrollReveal delay={0.1} className="lg:col-span-2">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl border border-white/[0.08] bg-[#0B1220] h-full"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Code2 size={16} className="text-[#7C5CFF]" />
                    <h3 className="font-semibold text-[#F8FAFC] text-sm">Linguagens utilizadas</h3>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(languageStats)
                      .sort(([, a], [, b]) => b - a)
                      .map(([lang, count]) => {
                        const total = Object.values(languageStats).reduce((s, v) => s + v, 0);
                        const pct = Math.round((count / total) * 100);
                        const color = LANG_COLORS[lang] || LANG_COLORS.default;
                        return (
                          <div key={lang}>
                            <div className="flex items-center justify-between mb-1.5 text-xs">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                  style={{ background: color }}
                                />
                                <span className="text-[#94A3B8]">{lang}</span>
                              </div>
                              <span className="text-[#94A3B8]/60">{pct}%</span>
                            </div>
                            <div className="skill-bar">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: color }}
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: pct / 100 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </motion.div>
              </ScrollReveal>
            </div>

            {/* Recent repos */}
            <ScrollReveal className="mb-5">
              <h3 className="text-[#F8FAFC] font-semibold text-base flex items-center gap-2">
                <Calendar size={15} className="text-[#7C5CFF]" />
                Repositórios recentes
              </h3>
            </ScrollReveal>

            <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.slice(0, 6).map((repo) => (
                <motion.a
                  key={repo.id}
                  variants={staggerItem}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-xl border border-white/[0.08] bg-[#0B1220] hover:border-[#7C5CFF]/30 transition-all duration-200 group block"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GithubIcon size={14} className="text-[#94A3B8] group-hover:text-[#7C5CFF] transition-colors" />
                      <span className="text-[#F8FAFC] text-sm font-medium truncate group-hover:text-[#7C5CFF] transition-colors">
                        {repo.name}
                      </span>
                    </div>
                    <ExternalLink size={11} className="text-[#94A3B8]/40 group-hover:text-[#94A3B8] transition-colors flex-shrink-0" />
                  </div>

                  <p className="text-[#94A3B8] text-xs mb-3 line-clamp-2 leading-relaxed">
                    {repo.description || "Repositório sem descrição"}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-[#94A3B8]/60">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: LANG_COLORS[repo.language] || LANG_COLORS.default }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="flex items-center gap-1">
                        <Star size={10} />
                        {repo.stargazers_count}
                      </span>
                    )}
                    <span className="flex items-center gap-1 ml-auto">
                      <Calendar size={10} />
                      {formatDate(repo.updated_at)}
                    </span>
                  </div>
                </motion.a>
              ))}
            </StaggerReveal>
          </>
        )}
      </div>
    </section>
  );
}
