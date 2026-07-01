// ============================================================
// CONFIGURAÇÃO CENTRAL DO PORTFÓLIO
// Edite este arquivo para atualizar todas as informações
// ============================================================

export const config = {
  // Informações pessoais
  name: "André Roza",
  title: "Estudante de Engenharia de Software",
  subtitle: "Especializado em desenvolvimento de software, qualidade de software e dados.",
  description:
    "Sou estudante de Engenharia de Software na UNISA e apaixonado por criar soluções tecnológicas. Busco minha oportunidade de estágio para aplicar meus conhecimentos, aprender continuamente e contribuir com projetos reais.",

  // Contato
  email: "andreroza.ti@gmail.com", // Substituir pelo email real
  whatsapp: "5511914942991",
  whatsappDisplay: "(11) 91494-2991",
  phone: "11914942991",

  // Redes sociais
  github: "https://github.com/Andre-roza",
  githubUsername: "Andre-roza",
  linkedin: "https://www.linkedin.com/in/andr%C3%A9-roza-ti/",
  linkedinDisplay: "linkedin.com/in/andré-roza-ti",

  // Avatar (GitHub)
  avatar: "https://avatars.githubusercontent.com/u/175265810?v=4",

  // Currículo
  cvUrl: "/cv.pdf", // Coloque o PDF em /public/cv.pdf

  // SEO
  siteUrl: "https://andreroza.vercel.app", // URL da Vercel após deploy
  siteTitle: "André Roza — Estudante de Engenharia de Software",
  siteDescription:
    "Portfólio de André Roza, estudante de Engenharia de Software na UNISA. Especializado em desenvolvimento de software, QA e dados.",

  // Localização
  location: "São Paulo, Brasil",

  // Formação
  education: {
    institution: "UNISA — Universidade Santo Amaro",
    course: "Engenharia de Software",
    status: "Em andamento",
    start: "2025",
    end: "2029",
  },

  // Experiência
  experience: [
    {
      company: "Empresa de Tecnologia",
      role: "Jovem Aprendiz — Help Desk / TI",
      period: "2023 — 2025",
      description:
        "Atuei como Jovem Aprendiz no setor de TI, prestando suporte técnico a usuários internos, realizando instalação e configuração de softwares, resolução de chamados, organização de equipamentos e apoio geral ao setor de Tecnologia da Informação.",
      activities: [
        "Atendimento e suporte técnico aos usuários",
        "Instalação e configuração de softwares",
        "Configuração de computadores e periféricos",
        "Resolução e acompanhamento de chamados",
        "Organização e inventário de equipamentos",
        "Apoio geral ao setor de TI",
      ],
    },
  ],

  // Estatísticas
  stats: {
    projects: 6,
    technologies: 14,
    studyHours: 500,
    courses: 5,
  },
};

export type Config = typeof config;
