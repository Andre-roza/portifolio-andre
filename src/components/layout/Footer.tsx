"use client";

import { motion } from "framer-motion";
import { Mail, Heart, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { config } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#050816]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-accent flex items-center justify-center">
              <Code2 size={12} className="text-white" />
            </div>
            <span className="font-semibold text-[#F8FAFC] text-sm">
              André<span className="text-[#7C5CFF]">.</span>Roza
            </span>
          </div>

          {/* Copyright */}
          <p className="text-[#94A3B8] text-sm flex items-center gap-1.5">
            © {year} André Roza · Feito com{" "}
            <Heart size={12} className="text-[#7C5CFF] fill-[#7C5CFF]" /> em São Paulo
          </p>

          {/* Redes */}
          <div className="flex items-center gap-3">
            {[
              { href: config.github, icon: GithubIcon, label: "GitHub" },
              { href: config.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              { href: `mailto:${config.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/[0.08] bg-white/[0.03] text-[#94A3B8] hover:text-[#7C5CFF] hover:border-[#7C5CFF]/30 transition-all duration-200"
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
