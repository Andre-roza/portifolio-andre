import type { Project, SkillCategory, TimelineItem } from "@/types";

export const projects: Project[] = [
  {
    slug: "pagina-de-vendas",
    title: "Página de Vendas",
    description:
      "Landing page de vendas moderna construída com Next.js e TypeScript, com foco em conversão e design clean.",
    longDescription:
      "Projeto de landing page de vendas desenvolvido com Next.js e TypeScript. Apresenta uma interface moderna focada em conversão, com seções de benefícios, depoimentos e chamadas para ação bem definidas. Deploy realizado na Vercel.",
    image: "/projects/pagina-de-vendas.png",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    github: "https://github.com/Andre-roza/pagina-de-vendas",
    demo: "https://pagina-de-vendas-beta.vercel.app",
    featured: true,
    challenges: [
      "Design responsivo para diferentes dispositivos",
      "Otimização de performance para Lighthouse",
      "Estruturação de componentes reutilizáveis",
    ],
    learnings: [
      "Boas práticas de Next.js com App Router",
      "Otimização de conversão em landing pages",
      "Deploy e configuração na Vercel",
    ],
    category: "web",
    year: "2026",
  },
  {
    slug: "lista-de-tarefas",
    title: "Lista de Tarefas",
    description:
      "Aplicação full-featured de gerenciamento de tarefas com TypeScript, banco de dados e deploy na Vercel.",
    longDescription:
      "Aplicação de lista de tarefas desenvolvida com TypeScript durante estudos de banco de dados. Permite criar, editar, concluir e excluir tarefas, com persistência de dados e interface intuitiva. Projeto desenvolvido como parte da formação na Antigravity.",
    image: "/projects/lista-de-tarefas.png",
    tags: ["TypeScript", "React", "Banco de Dados", "Vercel"],
    github: "https://github.com/Andre-roza/lista-de-tarefas",
    demo: "https://lista-de-tarefas-dekas.vercel.app",
    featured: true,
    challenges: [
      "Persistência de dados no cliente",
      "Gerenciamento de estado da aplicação",
      "UX fluida para operações CRUD",
    ],
    learnings: [
      "Manipulação de estado em TypeScript",
      "Padrões de CRUD em aplicações web",
      "Integração com banco de dados",
    ],
    category: "web",
    year: "2026",
  },
  {
    slug: "frogger-neon",
    title: "Frogger Neon",
    description:
      "Jogo Frogger com visual neon e estética cyberpunk, desenvolvido em TypeScript com lógica de jogo do zero.",
    longDescription:
      "Releitura do clássico Frogger com visual neon e temática cyberpunk, desenvolvido em TypeScript. O projeto demonstra habilidades em lógica de programação, manipulação de canvas e desenvolvimento de jogos sem frameworks externos. Toda a mecânica foi implementada do zero.",
    image: "/projects/frogger-neon.png",
    tags: ["TypeScript", "Canvas API", "Game Dev", "Lógica de Programação"],
    github: "https://github.com/Andre-roza/Frogger-Neon",
    featured: true,
    challenges: [
      "Implementação da física e colisões do jogo",
      "Loop de animação com requestAnimationFrame",
      "Lógica de níveis e dificuldade progressiva",
    ],
    learnings: [
      "Manipulação de Canvas 2D",
      "Game loop e gerenciamento de estado do jogo",
      "Lógica de programação aplicada a jogos",
    ],
    category: "game",
    year: "2026",
  },
  {
    slug: "landing-dentista",
    title: "Landing Page — Dentista",
    description:
      "Landing page profissional para clínica odontológica desenvolvida como projeto SENAI, com HTML e CSS puro.",
    longDescription:
      "Projeto desenvolvido durante o curso no SENAI. Landing page profissional para clínica odontológica, com seções de serviços, depoimentos, agendamento e localização. Desenvolvida com HTML5 semântico e CSS3 puro, com foco em acessibilidade e responsividade. Publicada via GitHub Pages.",
    image: "/projects/landing-dentista.png",
    tags: ["HTML5", "CSS3", "Responsividade", "GitHub Pages"],
    github: "https://github.com/Andre-roza/landing-dentista",
    demo: "https://andre-roza.github.io/landing-dentista/",
    featured: false,
    challenges: [
      "Layout responsivo sem frameworks CSS",
      "HTML semântico para SEO e acessibilidade",
      "Design profissional com CSS puro",
    ],
    learnings: [
      "Fundamentos de HTML5 semântico",
      "CSS3 avançado — Flexbox e Grid",
      "Deploy com GitHub Pages",
    ],
    category: "web",
    year: "2026",
  },
  {
    slug: "projeto-polimorfismo",
    title: "Polimorfismo em Java",
    description:
      "Projeto acadêmico demonstrando conceitos avançados de Programação Orientada a Objetos com Java, incluindo herança e polimorfismo.",
    longDescription:
      "Projeto desenvolvido durante estudos de Programação Orientada a Objetos em Java. Demonstra a aplicação prática de conceitos fundamentais como herança, polimorfismo, encapsulamento e abstração. Estrutura de classes bem definida seguindo os princípios SOLID.",
    image: "/projects/polimorfismo.png",
    tags: ["Java", "POO", "Herança", "Polimorfismo"],
    github: "https://github.com/Andre-roza/projeto_polimorfismo",
    featured: false,
    challenges: [
      "Modelagem de hierarquia de classes",
      "Aplicação correta de polimorfismo",
      "Design de interfaces e classes abstratas",
    ],
    learnings: [
      "Princípios SOLID na prática",
      "Herança e polimorfismo em Java",
      "Boas práticas de POO",
    ],
    category: "backend",
    year: "2026",
  },
  {
    slug: "portifolio-andre",
    title: "Portfólio — André Roza",
    description:
      "Este próprio portfólio: aplicação Next.js 15 com TypeScript, Tailwind CSS v4 e Framer Motion, pronto para produção na Vercel.",
    longDescription:
      "O portfólio que você está visitando agora. Desenvolvido com Next.js 15, React 19, TypeScript strict, Tailwind CSS v4 e Framer Motion para animações. Integração com a API pública do GitHub, formulário de contato funcional, tema dark/light, scroll spy, partículas, e design de nível enterprise inspirado em Vercel, Linear e Framer.",
    image: "/projects/portifolio.png",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Andre-roza/portifolio-andre",
    featured: true,
    challenges: [
      "Design system coeso do zero",
      "Animações performáticas com Framer Motion",
      "Integração dinâmica com API do GitHub",
    ],
    learnings: [
      "Next.js 15 App Router e React 19",
      "Animações avançadas com Framer Motion",
      "Design system e componentização em escala",
    ],
    category: "web",
    year: "2026",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Linguagens",
    icon: "Code2",
    skills: [
      { name: "Python", level: 65 },
      { name: "Java", level: 60 },
      { name: "JavaScript", level: 70 },
      { name: "TypeScript", level: 55 },
      { name: "SQL", level: 70 },
      { name: "HTML", level: 80 },
      { name: "CSS", level: 75 },
    ],
  },
  {
    title: "Banco de Dados",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 65 },
      { name: "PostgreSQL", level: 55 },
    ],
  },
  {
    title: "Ferramentas",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 65 },
      { name: "GitHub", level: 70 },
      { name: "VS Code", level: 80 },
      { name: "Excel", level: 60 },
    ],
  },
  {
    title: "QA & Testes",
    icon: "TestTube",
    skills: [
      { name: "Testes Manuais", level: 60 },
      { name: "Casos de Teste", level: 60 },
      { name: "Relatório de Bugs", level: 65 },
    ],
  },
  {
    title: "Engenharia de Dados",
    icon: "BarChart3",
    skills: [
      { name: "SQL Avançado", level: 60 },
      { name: "ETL", level: 45 },
      { name: "DataOps", level: 35 },
    ],
  },
  {
    title: "Desenvolvimento",
    icon: "Globe",
    skills: [
      { name: "APIs REST", level: 55 },
      { name: "Lógica de Programação", level: 75 },
      { name: "Next.js", level: 50 },
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "2023",
    title: "Jovem Aprendiz",
    subtitle: "Help Desk & Suporte de TI",
    description:
      "Início da jornada profissional atuando no setor de TI. Suporte técnico a usuários, instalação de softwares, configuração de equipamentos e resolução de chamados.",
    type: "work",
  },
  {
    year: "2025",
    title: "Engenharia de Software",
    subtitle: "UNISA — Universidade Santo Amaro",
    description:
      "Ingresso na graduação em Engenharia de Software, aprofundando conhecimentos em algoritmos, estrutura de dados, banco de dados, POO e desenvolvimento web.",
    type: "education",
  },
  {
    year: "2025 — 2026",
    title: "Projetos Pessoais",
    subtitle: "Open Source & Aprendizado",
    description:
      "Desenvolvimento de projetos práticos: landing pages, jogos, aplicações web. Exploração de tecnologias como Next.js, TypeScript, React e Java.",
    type: "project",
  },
  {
    year: "Objetivo",
    title: "Estágio em Tecnologia",
    subtitle: "Próximo passo",
    description:
      "Busco uma oportunidade de estágio em Engenharia de Software, Desenvolvimento Full Stack, QA ou Dados para aplicar meu aprendizado e contribuir com projetos reais.",
    type: "goal",
  },
];
