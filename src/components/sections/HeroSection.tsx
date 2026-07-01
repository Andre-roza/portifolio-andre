"use client";

import { motion } from "framer-motion";
import { Download, ArrowDown, MapPin, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import Image from "next/image";
import { ParticleField } from "@/components/ui/ParticleField";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { config } from "@/lib/config";

const textReveal = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const charVariant = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4 } },
};

function AnimatedName({ text }: { text: string }) {
  return (
    <motion.span variants={textReveal} initial="hidden" animate="visible" aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={charVariant} className="inline-block">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#7C5CFF]/8 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00E5FF]/6 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#7C5CFF]/4 blur-[150px]" />
      </div>

      {/* Particles */}
      <ParticleField />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#7C5CFF]/30 bg-[#7C5CFF]/10 text-sm text-[#94A3B8] mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Disponível para estágio
              <Sparkles size={12} className="text-[#7C5CFF]" />
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-4">
                <AnimatedName text="André" />
                <br />
                <span className="gradient-accent-text">
                  <AnimatedName text="Roza" />
                </span>
              </h1>
            </motion.div>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl sm:text-2xl text-[#94A3B8] font-light mb-4"
            >
              {config.title}
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-[#94A3B8]/70 text-base mb-6 max-w-lg mx-auto lg:mx-0"
            >
              {config.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-[#94A3B8]/60 text-sm leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {config.description}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.9 }}
              className="flex items-center gap-1.5 text-[#94A3B8]/50 text-sm mb-10 justify-center lg:justify-start"
            >
              <MapPin size={12} />
              {config.location}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#7C5CFF] text-white hover:bg-[#9B7FFF] transition-all duration-200 shadow-lg shadow-[#7C5CFF]/20"
              >
                Ver Projetos
              </MagneticButton>

              <MagneticButton
                href={config.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de André Roza"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-white/[0.1] bg-white/[0.04] text-[#F8FAFC] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
              >
                <GithubIcon size={15} />
                GitHub
              </MagneticButton>

              <MagneticButton
                href={config.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de André Roza"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-white/[0.1] bg-white/[0.04] text-[#F8FAFC] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </MagneticButton>

              <MagneticButton
                href={config.cvUrl}
                aria-label="Baixar currículo de André Roza"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-[#00E5FF]/20 bg-[#00E5FF]/5 text-[#00E5FF] hover:bg-[#00E5FF]/10 hover:border-[#00E5FF]/40 transition-all duration-200"
              >
                <Download size={14} />
                Currículo
              </MagneticButton>
            </motion.div>
          </div>

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#7C5CFF]/30 via-transparent to-[#00E5FF]/20 animate-spin"
                style={{ animationDuration: "8s" }} aria-hidden="true" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-tl from-[#00E5FF]/20 via-transparent to-[#7C5CFF]/30 animate-spin"
                style={{ animationDuration: "12s", animationDirection: "reverse" }} aria-hidden="true" />
              
              {/* Avatar container */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-[#7C5CFF]/30 shadow-2xl shadow-[#7C5CFF]/20">
                <Image
                  src={config.avatar}
                  alt={`Foto de ${config.name}`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -left-6 glass px-3 py-2 rounded-xl text-xs font-medium text-[#F8FAFC]"
              >
                🎓 UNISA — Eng. Software
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-6 glass px-3 py-2 rounded-xl text-xs font-medium text-[#F8FAFC]"
              >
                💻 Full Stack
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#94A3B8]/40 text-xs uppercase tracking-widest">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-[#94A3B8]/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
