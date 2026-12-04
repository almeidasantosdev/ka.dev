export type Language = "pt" | "en";

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  active?: boolean;
  imageKey?: "korven" | "inss" | "appen";
  logoText?: string;
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
  tags: string[];
  active?: boolean;
  logoText: string;
};

export type CertificationItem = {
  institution: string;
  title: string;
  status: string;
  statusColor: "green" | "yellow";
  logo: string;
};

export type ContactLinkItem = {
  platform: string;
  username: string;
  url: string;
  download?: string;
};

export type WorkCase = {
  id: string;
  name: string;
  role: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  url?: string;
  webImage: string;
  mobileImage: string;
};

export type Translation = {
  intro: {
    skip: string;
    loading: string;
  };
  nav: {
    focus: string;
    ai: string;
    work: string;
    stats: string;
    trajectory: string;
    contact: string;
    language: string;
    brandTag: string;
  };
  hero: {
    brand: string;
    eyebrow: string;
    role: string;
    headline: string;
    headlineAccent: string;
    summary: string;
    chips: string[];
    cta: string;
    secondaryCta: string;
    resumeHref: string;
    resumeDownload: string;
    contactCta: string;
    linkedinUrl: string;
    githubUrl: string;
    location: string;
    timezone: string;
    stage: {
      browserUrl: string;
      title: string;
      live: string;
      servicesLabel: string;
      services: { name: string; status: string }[];
      incidentLabel: string;
      incidentStatus: string;
      incidentTitle: string;
      incidentCauseLabel: string;
      incidentCause: string;
      sqlLabel: string;
      sql: string;
      phoneEyebrow: string;
      phoneTitle: string;
      steps: { label: string; detail: string }[];
    };
  };
  focus: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { id: string; title: string; kicker: string; items: string[]; proof: string }[];
  };
  ai: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepLabel: string;
    steps: { label: string; detail: string }[];
    resilienceTitle: string;
    resilience: string[];
    roadmapLabel: string;
    roadmap: string;
    caseLink: string;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visit: string;
    webLabel: string;
    mobileLabel: string;
    moreTitle: string;
    cases: WorkCase[];
    more: { name: string; url?: string; blurb: string }[];
  };
  stats: {
    eyebrow: string;
    title: string;
    subtitle: string;
    profile: string;
    commits: string;
    languages: string;
    streak: string;
  };
  trajectory: {
    title: string;
    eyebrow: string;
    educationTitle: string;
    experienceTitle: string;
    freelanceTitle: string;
    education: EducationItem[];
    corporate: ExperienceItem[];
    freelance: ExperienceItem;
  };
  certifications: {
    title: string;
    eyebrow: string;
    comingSoon: string;
    items: CertificationItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    footer: string;
    links: ContactLinkItem[];
  };
};

const sharedWorkCasesPt: WorkCase[] = [
  {
    id: "wagoobot",
    name: "Wagoo",
    role: "SaaS · Agente de IA no WhatsApp",
    year: "2026",
    summary:
      "SaaS para espaços de atendimento, em produção. A agenda entra pelo WhatsApp: um agente de IA com Gemini entende o pedido, confere a agenda e executa o agendamento, com sinal, comissões e painel para a operação.",
    highlights: [
      "Agente de IA: classificação de intenção, extração de entidades e saída em JSON estruturado",
      "Cadeia de modelos reserva e orçamento de tempo por tentativa",
      "Multi-tenant com RLS no Supabase/PostgreSQL; sinal, comissões e split no mesmo fluxo",
    ],
    stack: ["Gemini", "Node.js", "Supabase", "React", "AWS", "Docker"],
    url: "https://wagoobot.com/",
    webImage: "/images/projects/wagoobot/web.png?v=prints",
    mobileImage: "/images/projects/wagoobot/mobile.png?v=prints",
  },
  {
    id: "papufy",
    name: "Papufy",
    role: "Marketplace · Em produção",
    year: "2026",
    summary:
      "Marketplace B2C de serviços locais, em produção, na web e no mobile: busca por categoria e cidade, anúncios, chat em tempo real, notificações e carteira.",
    highlights: [
      "Catálogo, busca e fluxos de anúncio apoiados por API e PostgreSQL",
      "Chat em tempo real, notificações e carteira digital",
      "Operação e sustentação contínuas do produto em produção",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    url: "https://papufy.com/",
    webImage: "/images/projects/papufy/web.png?v=prints",
    mobileImage: "/images/projects/papufy/mobile.png?v=prints",
  },
  {
    id: "shopwagoo",
    name: "Shopwag",
    role: "E-commerce · Checkout",
    year: "2026",
    summary:
      "Loja com link próprio para o negócio vender online: checkout Pix/cartão e pedidos no painel, em produção e operada junto com o Wagoo.",
    highlights: [
      "Vitrine publicada com link dedicado",
      "Integração de pagamento (Pix e cartão) até o pedido no painel",
      "Experiência mobile alinhada à operação do lojista",
    ],
    stack: ["React", "TypeScript", "Mercado Pago", "Supabase"],
    url: "https://wagoobot.com/",
    webImage: "/images/projects/shopwagoo/web.png?v=prints",
    mobileImage: "/images/projects/shopwagoo/mobile.png?v=prints",
  },
];

const sharedWorkCasesEn: WorkCase[] = [
  {
    id: "wagoobot",
    name: "Wagoo",
    role: "SaaS · WhatsApp AI agent",
    year: "2026",
    summary:
      "SaaS for service spaces, in production. Booking comes in through WhatsApp: a Gemini-based AI agent understands the request, checks the calendar and runs the booking, with deposits, commissions and an ops dashboard.",
    highlights: [
      "AI agent: intent classification, entity extraction and structured JSON output",
      "Fallback model chain and a per-attempt time budget",
      "Multi-tenant with RLS on Supabase/PostgreSQL; deposits, commissions and split in one flow",
    ],
    stack: ["Gemini", "Node.js", "Supabase", "React", "AWS", "Docker"],
    url: "https://wagoobot.com/",
    webImage: "/images/projects/wagoobot/web.png?v=prints",
    mobileImage: "/images/projects/wagoobot/mobile.png?v=prints",
  },
  {
    id: "papufy",
    name: "Papufy",
    role: "Marketplace · In production",
    year: "2026",
    summary:
      "B2C marketplace for local services, in production on web and mobile: search by category and city, listings, real-time chat, notifications and a wallet.",
    highlights: [
      "Catalog, search and listing flows backed by an API and PostgreSQL",
      "Real-time chat, notifications and a digital wallet",
      "Ongoing operation and support of the product in production",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    url: "https://papufy.com/",
    webImage: "/images/projects/papufy/web.png?v=prints",
    mobileImage: "/images/projects/papufy/mobile.png?v=prints",
  },
  {
    id: "shopwagoo",
    name: "Shopwag",
    role: "E-commerce · Checkout",
    year: "2026",
    summary:
      "Own-link storefront so a business can sell online: Pix/card checkout and orders in the panel, in production and operated alongside Wagoo.",
    highlights: [
      "Published storefront with a dedicated link",
      "Payment integration (Pix and card) through to the order panel",
      "Mobile experience aligned with the merchant's operation",
    ],
    stack: ["React", "TypeScript", "Mercado Pago", "Supabase"],
    url: "https://wagoobot.com/",
    webImage: "/images/projects/shopwagoo/web.png?v=prints",
    mobileImage: "/images/projects/shopwagoo/mobile.png?v=prints",
  },
];

const LINKEDIN_URL = "https://linkedin.com/in/almeidasantosdev";
const GITHUB_URL = "https://github.com/almeidasantosdev";

export const translations: Record<Language, Translation> = {
  pt: {
    intro: {
      skip: "Pular intro",
      loading: "Preparando o portfólio",
    },
    nav: {
      focus: "Atuação",
      ai: "IA aplicada",
      work: "Produtos",
      stats: "Código",
      trajectory: "Trajetória",
      contact: "Contato",
      language: "PT",
      brandTag: "Sustentação · Engenharia de IA",
    },
    hero: {
      brand: "Kleidson Almeida Santos",
      eyebrow: "Sistemas em produção · IA Generativa",
      role: "Sustentação de Sistemas e Aplicações | Engenheiro de IA",
      headline: "Estabilidade em produção",
      headlineAccent: "e IA aplicada a problemas reais de negócio.",
      summary:
        "Sustento sistemas e aplicações em produção, com monitoramento, resposta a incidentes, análise de causa raiz e otimização de bancos SQL, e desenvolvo soluções com IA generativa que automatizam processos e integram sistemas de negócio.",
      chips: [
        "SQL",
        "Protheus",
        "Python",
        "IA Generativa",
        "PostgreSQL",
        "Node.js",
        "Microsoft 365",
        "AWS",
      ],
      cta: "Ver atuação",
      secondaryCta: "Baixar currículo",
      resumeHref: "/resume",
      resumeDownload: "",
      contactCta: "Falar comigo",
      linkedinUrl: LINKEDIN_URL,
      githubUrl: GITHUB_URL,
      location: "Campina Grande-PB",
      timezone: "Remoto ou presencial",
      stage: {
        browserUrl: "sistemas / produção",
        title: "Sistemas em produção",
        live: "Monitoramento",
        servicesLabel: "Serviços",
        services: [
          { name: "API", status: "Estável" },
          { name: "Pagamentos", status: "Estável" },
          { name: "Banco de dados", status: "Estável" },
          { name: "Fila", status: "Estável" },
        ],
        incidentLabel: "Incidente",
        incidentStatus: "Resolvido",
        incidentTitle: "Latência na fila de processamento",
        incidentCauseLabel: "Causa raiz",
        incidentCause: "Consulta sem índice em tabela de conciliação",
        sqlLabel: "Consulta SQL",
        sql: "SELECT origem, status\n  FROM evento\n WHERE estado = 'pendente'\n GROUP BY origem, status;",
        phoneEyebrow: "Automação",
        phoneTitle: "Fluxo com IA generativa",
        steps: [
          { label: "Evento recebido", detail: "Solicitação entrou no fluxo" },
          { label: "Classificação com IA", detail: "Categoria identificada" },
          { label: "Consulta ao sistema", detail: "Registro localizado" },
          { label: "Ação automatizada", detail: "Processo executado" },
          { label: "Registro", detail: "Evento documentado" },
        ],
      },
    },
    focus: {
      eyebrow: "01 / Atuação",
      title: "Sistemas estáveis em produção. Com IA onde faz sentido.",
      subtitle:
        "Duas frentes que se completam: manter em operação o que está em produção e usar IA generativa para resolver problemas reais de negócio.",
      cards: [
        {
          id: "ops",
          title: "Sustentação e operação",
          kicker: "Suporte N2/N3 · Incidentes · Causa raiz",
          items: [
            "Monitoramento, tratamento de incidentes e análise de causa raiz",
            "Deploys e manutenção de produtos SaaS/B2B em produção",
            "Suporte a clientes B2B, com diagnóstico direto no ambiente de produção",
            "SQL (PostgreSQL e SQL Server) para consulta, diagnóstico e correção de dados",
            "Chamados no GLPI, Microsoft 365, backups e gestão de acessos",
            "ERP TOTVS Protheus: módulos Contábil e Fiscal",
          ],
          proof: "Wagoo · Papufy · 2A Vendas · Shopwag · INSS",
        },
        {
          id: "ai",
          title: "IA aplicada",
          kicker: "Gemini · Agentes · Saída estruturada",
          items: [
            "Agente conversacional com Google Gemini no WhatsApp, em produção",
            "Classificação de intenção e extração de entidades que disparam ações no backend",
            "Saída em JSON estruturado, temperatura 0 e injeção dinâmica de contexto",
            "Cadeia de modelos reserva e orçamento de tempo por tentativa",
            "Em desenvolvimento: base de conhecimento por loja com RAG (embeddings e pgvector no Supabase)",
          ],
          proof: "Wagoo · Gemini · Supabase",
        },
        {
          id: "data",
          title: "Integrações e dados",
          kicker: "Multi-tenant · Pagamentos · Webhooks",
          items: [
            "Multi-tenant com isolamento por RLS (Row Level Security) no Supabase/PostgreSQL",
            "Cinco gateways de pagamento: Asaas, PagBank, Mercado Pago, Pagar.me e Stripe Connect",
            "Webhooks idempotentes, padrão Outbox, retentativas, reprocessamento e conciliação",
            "APIs REST em Node.js, TypeScript e Python",
            "AWS (EC2 e S3), Terraform, Docker e GitHub Actions",
          ],
          proof: "Node.js · TypeScript · Python · SQL",
        },
      ],
    },
    ai: {
      eyebrow: "02 / IA aplicada",
      title: "Como o agente do Wagoo entende e age.",
      subtitle:
        "O pipeline do agente de IA que atende pelo WhatsApp, em produção. Cada etapa tem um motivo de existir e um plano para quando falha.",
      stepLabel: "Etapa",
      steps: [
        {
          label: "Mensagem",
          detail: "O cliente escreve no WhatsApp, em linguagem natural.",
        },
        {
          label: "Contexto",
          detail:
            "Injeção dinâmica de histórico, horários ocupados, preços, expediente e vocabulário do nicho.",
        },
        {
          label: "Gemini",
          detail: "Saída em JSON estruturado, com temperatura 0 para respostas consistentes.",
        },
        {
          label: "Intenção e dados",
          detail:
            "Classifica a intenção (agendar, cancelar, remarcar, listar) e extrai data, horário e profissional.",
        },
        {
          label: "Ação",
          detail: "O backend executa a ação na agenda e responde ao cliente.",
        },
      ],
      resilienceTitle: "Para quando algo falha",
      resilience: [
        "Cadeia de modelos reserva",
        "Orçamento de tempo por tentativa",
        "Bloqueios e erros tratados sem interromper o atendimento",
      ],
      roadmapLabel: "Em desenvolvimento",
      roadmap:
        "Base de conhecimento por loja com RAG (embeddings e pgvector no Supabase).",
      caseLink: "Ver estudo de caso",
    },
    work: {
      eyebrow: "03 / Produtos",
      title: "Sistemas reais, em produção.",
      subtitle:
        "Produtos SaaS e marketplace que eu opero em produção, com pagamentos, integrações e painel de operação.",
      visit: "Abrir produto",
      webLabel: "Web app",
      mobileLabel: "Mobile",
      moreTitle: "Também em produção",
      cases: sharedWorkCasesPt,
      more: [
        {
          name: "2A Vendas",
          url: "https://2avendas.com/",
          blurb:
            "CRM B2B para representantes comerciais: comissões, funil e roteamento de pedidos. Supabase e Cloudflare.",
        },
        {
          name: "Korven Lab",
          url: "https://korvenlab.com",
          blurb: "Produtos SaaS multi-tenant com pagamentos, em produção.",
        },
        {
          name: "INSS",
          blurb:
            "Suporte técnico presencial: Microsoft 365, GLPI, backups e rotinas em Python e Shell.",
        },
      ],
    },
    stats: {
      eyebrow: "04 / Código",
      title: "Repositórios públicos.",
      subtitle:
        "Projetos públicos com dados fictícios e estudos de caso dos produtos em produção. O código dos produtos é proprietário.",
      profile: "Ver perfil no GitHub",
      commits: "Estatísticas",
      languages: "Top linguagens",
      streak: "Sequência",
    },
    trajectory: {
      title: "De onde venho. Para onde vou.",
      eyebrow: "05 / Trajetória",
      educationTitle: "Formação",
      experienceTitle: "Experiência",
      freelanceTitle: "Consultoria / Autônomo",
      education: [
        {
          id: "unifacisa",
          institution: "Unifacisa",
          degree: "Bacharelado em Sistemas de Informação",
          period: "conclusão 12/2026",
          description:
            "Formação em desenvolvimento de software, arquitetura de sistemas e banco de dados.",
          tags: ["SISTEMAS", "BANCO DE DADOS", "ARQUITETURA"],
          active: true,
          logoText: "UF",
        },
      ],
      corporate: [
        {
          id: "korven",
          company: "Korven Lab",
          role: "Engenheiro de IA / Sustentação de Sistemas",
          period: "mar 2026 — presente · Remoto",
          description:
            "Opero e sustento em produção Wagoo, Papufy, 2A Vendas e Shopwag, com monitoramento, tratamento de incidentes, análise de causa raiz, deploys e manutenção. Suporte a produto SaaS/B2B, arquitetura multi-tenant com RLS no PostgreSQL/Supabase, cinco gateways de pagamento com webhooks idempotentes e Outbox, e o agente de IA do Wagoo com Gemini no WhatsApp.",
          tags: ["SUSTENTAÇÃO", "SQL", "POSTGRESQL", "IA GENERATIVA", "NODE.JS"],
          active: true,
          imageKey: "korven",
        },
        {
          id: "inss",
          company: "INSS",
          role: "Estagiário de Infraestrutura e Suporte Técnico",
          period: "nov 2025 — presente · Presencial",
          description:
            "Automação de rotinas com Python e Shell, suporte a Microsoft 365 (Outlook, Teams e OneDrive), chamados no GLPI, verificação de backups, gestão de acessos e incidentes, consultas em SQL Server e atuação no ERP TOTVS Protheus (Contábil e Fiscal).",
          tags: ["PYTHON", "SHELL", "MICROSOFT 365", "GLPI", "SQL SERVER"],
          active: true,
          imageKey: "inss",
        },
        {
          id: "appen",
          company: "Appen",
          role: "Analista de QA / Testes Automatizados",
          period: "jan 2024 — dez 2024 · Remoto",
          description:
            "Testes automatizados end-to-end com Selenium e Python, identificando edge cases e regressões, em ciclos Agile/Scrum com equipes de outros países.",
          tags: ["SELENIUM", "PYTHON", "QA", "E2E", "AGILE"],
          imageKey: "appen",
        },
        {
          id: "sagrada",
          company: "Colégio Sagrada Família",
          role: "Analista de Infraestrutura e Sistemas de TI",
          period: "jan 2020 — set 2023 · Arapiraca-AL",
          description:
            "Manutenção preventiva e corretiva da infraestrutura de TI, suporte técnico aos usuários e diagnóstico de sistemas, gestão de rede, servidores e sistemas institucionais.",
          tags: ["INFRAESTRUTURA", "SUPORTE TÉCNICO", "REDES", "SERVIDORES"],
          logoText: "SF",
        },
      ],
      freelance: {
        id: "freelance",
        company: "Consultoria / Autônomo",
        role: "Desenvolvedor de Software",
        period: "mar 2019 — fev 2026 · Remoto",
        description:
          "Sites, aplicações SaaS e APIs REST com bancos relacionais: modelagem, consultas SQL, migração de dados de sistemas legados, fluxos de pagamento e webhooks com tratamento de erros e idempotência, além de pipelines de CI/CD.",
        tags: ["APIS REST", "SQL", "WEBHOOKS", "CI/CD", "MIGRAÇÃO DE DADOS"],
        logoText: "KA",
      },
    },
    certifications: {
      title: "Credenciais.",
      eyebrow: "06 / Certificações",
      comingSoon: "Em breve",
      items: [
        {
          institution: "NVIDIA / ADAPTA",
          title: "Generative AI & Prompt Engineering",
          status: "Ativo",
          statusColor: "green",
          logo: "AI",
        },
        {
          institution: "AWS",
          title: "Cloud Quest: Cloud Practitioner",
          status: "11/2026",
          statusColor: "green",
          logo: "AWS",
        },
        {
          institution: "AWS",
          title: "Security Fundamentals",
          status: "11/2026",
          statusColor: "green",
          logo: "AWS",
        },
        {
          institution: "GOOGLE CLOUD",
          title: "Cybersecurity",
          status: "11/2026",
          statusColor: "green",
          logo: "GC",
        },
        {
          institution: "ENAP",
          title: "Introdução à LGPD",
          status: "Ativo",
          statusColor: "green",
          logo: "LGPD",
        },
      ],
    },
    contact: {
      eyebrow: "07 / Contato",
      title: "Vamos conversar?",
      subtitle:
        "Aberto a oportunidades remotas ou presenciais em Campina Grande-PB, em Sustentação de Sistemas, Suporte N2/N3 ou Engenharia de IA.",
      cta: "Falar no WhatsApp",
      footer:
        "© 2026 Kleidson Almeida Santos · Campina Grande-PB · React · Tailwind · Motion.",
      links: [
        {
          platform: "LinkedIn",
          username: "linkedin.com/in/almeidasantosdev",
          url: LINKEDIN_URL,
        },
        {
          platform: "GitHub",
          username: "github.com/almeidasantosdev",
          url: GITHUB_URL,
        },
        {
          platform: "Email",
          username: "almeida@korvenlab.com",
          url: "mailto:almeida@korvenlab.com",
        },
        {
          platform: "Currículo · Sustentação",
          username: "Baixar PDF",
          url: "/resume/kleidson-almeida-santos-curriculo-sustentacao.pdf",
          download: "Kleidson Almeida Santos - Curriculo Sustentacao.pdf",
        },
        {
          platform: "Currículo · Engenheiro de IA",
          username: "Baixar PDF",
          url: "/resume/kleidson-almeida-santos-curriculo-engenheiro-ia.pdf",
          download: "Kleidson Almeida Santos - Curriculo Engenheiro de IA.pdf",
        },
        {
          platform: "WhatsApp",
          username: "+55 82 99945-0453",
          url: "https://wa.me/5582999450453",
        },
      ],
    },
  },
  en: {
    intro: {
      skip: "Skip intro",
      loading: "Preparing the portfolio",
    },
    nav: {
      focus: "Focus",
      ai: "Applied AI",
      work: "Products",
      stats: "Code",
      trajectory: "Path",
      contact: "Contact",
      language: "EN",
      brandTag: "Support · AI Engineering",
    },
    hero: {
      brand: "Kleidson Almeida Santos",
      eyebrow: "Production systems · Generative AI",
      role: "Systems & Application Support | AI Engineer",
      headline: "Production stability",
      headlineAccent: "and AI applied to real business problems.",
      summary:
        "I support production systems and applications through monitoring, incident response, root cause analysis and SQL database optimization, and I build generative AI solutions that automate processes and integrate business systems.",
      chips: [
        "SQL",
        "Protheus",
        "Python",
        "Generative AI",
        "PostgreSQL",
        "Node.js",
        "Microsoft 365",
        "AWS",
      ],
      cta: "View my work",
      secondaryCta: "Download resume",
      resumeHref: "/resume",
      resumeDownload: "",
      contactCta: "Get in touch",
      linkedinUrl: LINKEDIN_URL,
      githubUrl: GITHUB_URL,
      location: "Campina Grande, Brazil",
      timezone: "Remote or on-site",
      stage: {
        browserUrl: "systems / production",
        title: "Production systems",
        live: "Monitoring",
        servicesLabel: "Services",
        services: [
          { name: "API", status: "Stable" },
          { name: "Payments", status: "Stable" },
          { name: "Database", status: "Stable" },
          { name: "Queue", status: "Stable" },
        ],
        incidentLabel: "Incident",
        incidentStatus: "Resolved",
        incidentTitle: "Latency in the processing queue",
        incidentCauseLabel: "Root cause",
        incidentCause: "Missing index on the reconciliation table",
        sqlLabel: "SQL query",
        sql: "SELECT origin, status\n  FROM event\n WHERE state = 'pending'\n GROUP BY origin, status;",
        phoneEyebrow: "Automation",
        phoneTitle: "Generative AI flow",
        steps: [
          { label: "Event received", detail: "Request entered the flow" },
          { label: "AI classification", detail: "Category identified" },
          { label: "System lookup", detail: "Record located" },
          { label: "Automated action", detail: "Process executed" },
          { label: "Audit log", detail: "Event recorded" },
        ],
      },
    },
    focus: {
      eyebrow: "01 / Focus",
      title: "Stable production systems. With AI where it makes sense.",
      subtitle:
        "Two sides that complete each other: keeping production systems stable, and using generative AI to solve real business problems.",
      cards: [
        {
          id: "ops",
          title: "Support and operations",
          kicker: "L2/L3 support · Incidents · Root cause",
          items: [
            "Monitoring, incident handling and root cause analysis",
            "Deploys and maintenance of SaaS/B2B products in production",
            "B2B customer support, with diagnosis directly in production",
            "SQL (PostgreSQL and SQL Server) for queries, diagnosis and data fixes",
            "GLPI tickets, Microsoft 365, backups and access management",
            "TOTVS Protheus ERP: Accounting and Tax modules",
          ],
          proof: "Wagoo · Papufy · 2A Vendas · Shopwag · INSS",
        },
        {
          id: "ai",
          title: "Applied AI",
          kicker: "Gemini · Agents · Structured output",
          items: [
            "Conversational agent with Google Gemini on WhatsApp, in production",
            "Intent classification and entity extraction that trigger backend actions",
            "Structured JSON output, temperature 0 and dynamic context injection",
            "Fallback model chain and a per-attempt time budget",
            "In development: per-store knowledge base with RAG (embeddings and pgvector on Supabase)",
          ],
          proof: "Wagoo · Gemini · Supabase",
        },
        {
          id: "data",
          title: "Integrations and data",
          kicker: "Multi-tenant · Payments · Webhooks",
          items: [
            "Multi-tenant with RLS (Row Level Security) isolation on Supabase/PostgreSQL",
            "Five payment gateways: Asaas, PagBank, Mercado Pago, Pagar.me and Stripe Connect",
            "Idempotent webhooks, Outbox pattern, retries, reprocessing and reconciliation",
            "REST APIs in Node.js, TypeScript and Python",
            "AWS (EC2 and S3), Terraform, Docker and GitHub Actions",
          ],
          proof: "Node.js · TypeScript · Python · SQL",
        },
      ],
    },
    ai: {
      eyebrow: "02 / Applied AI",
      title: "How the Wagoo agent understands and acts.",
      subtitle:
        "The pipeline of the AI agent that answers on WhatsApp, in production. Every step has a reason to exist and a plan for when it fails.",
      stepLabel: "Step",
      steps: [
        {
          label: "Message",
          detail: "The customer writes on WhatsApp, in natural language.",
        },
        {
          label: "Context",
          detail:
            "Dynamic injection of history, busy slots, prices, opening hours and niche vocabulary.",
        },
        {
          label: "Gemini",
          detail: "Structured JSON output, with temperature 0 for consistent answers.",
        },
        {
          label: "Intent and data",
          detail:
            "Classifies the intent (book, cancel, reschedule, list) and extracts date, time and professional.",
        },
        {
          label: "Action",
          detail: "The backend runs the action on the calendar and replies to the customer.",
        },
      ],
      resilienceTitle: "For when something fails",
      resilience: [
        "Fallback model chain",
        "Per-attempt time budget",
        "Blocks and errors handled without interrupting the service",
      ],
      roadmapLabel: "In development",
      roadmap:
        "Per-store knowledge base with RAG (embeddings and pgvector on Supabase).",
      caseLink: "View case study",
    },
    work: {
      eyebrow: "03 / Products",
      title: "Real systems, in production.",
      subtitle:
        "SaaS and marketplace products I run in production, with payments, integrations and an operations dashboard.",
      visit: "Open product",
      webLabel: "Web app",
      mobileLabel: "Mobile",
      moreTitle: "Also in production",
      cases: sharedWorkCasesEn,
      more: [
        {
          name: "2A Vendas",
          url: "https://2avendas.com/",
          blurb:
            "B2B CRM for sales reps: commissions, funnel and order routing. Supabase and Cloudflare.",
        },
        {
          name: "Korven Lab",
          url: "https://korvenlab.com",
          blurb: "Multi-tenant SaaS products with payments, in production.",
        },
        {
          name: "INSS",
          blurb:
            "On-site tech support: Microsoft 365, GLPI, backups and Python/Shell routines.",
        },
      ],
    },
    stats: {
      eyebrow: "04 / Code",
      title: "Public repositories.",
      subtitle:
        "Public projects with fictional data and case studies of the production products. The product code is proprietary.",
      profile: "View GitHub profile",
      commits: "Stats",
      languages: "Top languages",
      streak: "Streak",
    },
    trajectory: {
      title: "Where I come from. Where I'm going.",
      eyebrow: "05 / Path",
      educationTitle: "Education",
      experienceTitle: "Experience",
      freelanceTitle: "Consulting / Independent",
      education: [
        {
          id: "unifacisa",
          institution: "Unifacisa",
          degree: "B.S. in Information Systems",
          period: "completion 12/2026",
          description:
            "Coursework in software development, systems architecture and databases.",
          tags: ["SYSTEMS", "DATABASES", "ARCHITECTURE"],
          active: true,
          logoText: "UF",
        },
      ],
      corporate: [
        {
          id: "korven",
          company: "Korven Lab",
          role: "AI Engineer / Systems Support",
          period: "Mar 2026 — present · Remote",
          description:
            "I run and support Wagoo, Papufy, 2A Vendas and Shopwag in production, with monitoring, incident handling, root cause analysis, deploys and maintenance. SaaS/B2B product support, multi-tenant architecture with RLS on PostgreSQL/Supabase, five payment gateways with idempotent webhooks and Outbox, and the Wagoo AI agent on WhatsApp with Gemini.",
          tags: ["SUPPORT", "SQL", "POSTGRESQL", "GENERATIVE AI", "NODE.JS"],
          active: true,
          imageKey: "korven",
        },
        {
          id: "inss",
          company: "INSS",
          role: "Infrastructure & Tech Support Intern",
          period: "Nov 2025 — present · On-site",
          description:
            "Routine automation with Python and Shell, Microsoft 365 support (Outlook, Teams and OneDrive), GLPI tickets, backup checks, access and incident management, SQL Server queries and work on the TOTVS Protheus ERP (Accounting and Tax).",
          tags: ["PYTHON", "SHELL", "MICROSOFT 365", "GLPI", "SQL SERVER"],
          active: true,
          imageKey: "inss",
        },
        {
          id: "appen",
          company: "Appen",
          role: "QA / Test Automation Analyst",
          period: "Jan 2024 — Dec 2024 · Remote",
          description:
            "End-to-end automated tests with Selenium and Python, finding edge cases and regressions, in Agile/Scrum cycles with teams from other countries.",
          tags: ["SELENIUM", "PYTHON", "QA", "E2E", "AGILE"],
          imageKey: "appen",
        },
        {
          id: "sagrada",
          company: "Colégio Sagrada Família",
          role: "IT Infrastructure & Systems Analyst",
          period: "Jan 2020 — Sep 2023 · Arapiraca-AL",
          description:
            "Preventive and corrective maintenance of IT infrastructure, technical support for users and systems diagnosis, and management of the network, servers and institutional systems.",
          tags: ["INFRASTRUCTURE", "TECH SUPPORT", "NETWORKS", "SERVERS"],
          logoText: "SF",
        },
      ],
      freelance: {
        id: "freelance",
        company: "Consulting / Independent",
        role: "Software Developer",
        period: "Mar 2019 — Feb 2026 · Remote",
        description:
          "Websites, SaaS applications and REST APIs on relational databases: modeling, SQL queries, legacy data migration, payment flows and webhooks with error handling and idempotency, plus CI/CD pipelines.",
        tags: ["REST APIS", "SQL", "WEBHOOKS", "CI/CD", "DATA MIGRATION"],
        logoText: "KA",
      },
    },
    certifications: {
      title: "Credentials.",
      eyebrow: "06 / Certifications",
      comingSoon: "Coming soon",
      items: [
        {
          institution: "NVIDIA / ADAPTA",
          title: "Generative AI & Prompt Engineering",
          status: "Active",
          statusColor: "green",
          logo: "AI",
        },
        {
          institution: "AWS",
          title: "Cloud Quest: Cloud Practitioner",
          status: "11/2026",
          statusColor: "green",
          logo: "AWS",
        },
        {
          institution: "AWS",
          title: "Security Fundamentals",
          status: "11/2026",
          statusColor: "green",
          logo: "AWS",
        },
        {
          institution: "GOOGLE CLOUD",
          title: "Cybersecurity",
          status: "11/2026",
          statusColor: "green",
          logo: "GC",
        },
        {
          institution: "ENAP",
          title: "Introduction to Brazil's data protection law (LGPD)",
          status: "Active",
          statusColor: "green",
          logo: "LGPD",
        },
      ],
    },
    contact: {
      eyebrow: "07 / Contact",
      title: "Let's talk?",
      subtitle:
        "Open to remote or on-site roles in Campina Grande, Brazil, in Systems Support, L2/L3 Support or AI Engineering.",
      cta: "Chat on WhatsApp",
      footer:
        "© 2026 Kleidson Almeida Santos · Campina Grande, Brazil · React · Tailwind · Motion.",
      links: [
        {
          platform: "LinkedIn",
          username: "linkedin.com/in/almeidasantosdev",
          url: LINKEDIN_URL,
        },
        {
          platform: "GitHub",
          username: "github.com/almeidasantosdev",
          url: GITHUB_URL,
        },
        {
          platform: "Email",
          username: "almeida@korvenlab.com",
          url: "mailto:almeida@korvenlab.com",
        },
        {
          platform: "Resume · AI Engineer (EN)",
          username: "Download PDF",
          url: "/resume/kleidson-almeida-santos-resume-ai-engineer.pdf",
          download: "Kleidson Almeida Santos - Resume AI Engineer.pdf",
        },
        {
          platform: "Currículo · Sustentação (PT)",
          username: "Download PDF",
          url: "/resume/kleidson-almeida-santos-curriculo-sustentacao.pdf",
          download: "Kleidson Almeida Santos - Curriculo Sustentacao.pdf",
        },
        {
          platform: "WhatsApp",
          username: "+55 82 99945-0453",
          url: "https://wa.me/5582999450453",
        },
      ],
    },
  },
};
