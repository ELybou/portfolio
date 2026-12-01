import type { Localized } from "./i18n/config";

/**
 * Central, editable content for the portfolio.
 * Replace the placeholder links and contact details with the real ones.
 */
export const siteConfig = {
  name: "Elybou Wedad",
  initials: "EW",
  school: "ISCAE",
  // Placeholders — replace with the real contact details.
  email: "contact@example.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  whatsapp: "https://wa.me/212600000000",
  // Used for canonical URLs, Open Graph and JSON-LD.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://elybou-wedad.example.com",
  year: 2026,
} as const;

export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "mobile"
  | "tools";

export type SkillCategory = {
  id: SkillCategoryId;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    skills: ["Python", "Django", "REST API"],
  },
  {
    id: "database",
    skills: ["MySQL", "Supabase"],
  },
  {
    id: "mobile",
    skills: ["Flutter"],
  },
  {
    id: "tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Canva",
      "Microsoft Excel",
      "Microsoft Word",
    ],
  },
];

export type Stat = {
  value: string;
  label: Localized;
};

export const stats: Stat[] = [
  {
    value: "2024",
    label: { fr: "Baccalauréat", en: "Baccalaureate", ar: "البكالوريا" },
  },
  {
    value: "ISCAE",
    label: {
      fr: "Gestion Informatique",
      en: "Information Systems",
      ar: "تدبير المعلوماتية",
    },
  },
  {
    value: "1",
    label: { fr: "Projet phare", en: "Featured project", ar: "مشروع مميز" },
  },
  {
    value: "18",
    label: {
      fr: "Technologies & outils",
      en: "Technologies & tools",
      ar: "تقنيات وأدوات",
    },
  },
];

export type Project = {
  slug: string;
  name: string;
  accent: "blue" | "cyan" | "violet";
  description: Localized;
  features: Localized<string[]>;
  stack: string[];
  links: {
    demo: string;
    github: string;
  };
};

export const projects: Project[] = [
  {
    slug: "pharmaplus",
    name: "PharmaPlus",
    accent: "blue",
    description: {
      fr: "Application de gestion de pharmacie : suivi du stock et des médicaments, ventes et achats, ainsi que gestion des utilisateurs et de leurs rôles.",
      en: "Pharmacy management application: medicine and stock tracking, sales and purchasing, plus user and role management.",
      ar: "تطبيق لإدارة الصيدلية: متابعة المخزون والأدوية، المبيعات والمشتريات، وإدارة المستخدمين والأدوار.",
    },
    features: {
      fr: [
        "Gestion du stock et des médicaments",
        "Gestion des ventes et des achats",
        "Gestion des utilisateurs et des rôles",
      ],
      en: [
        "Medicine and stock management",
        "Sales and purchasing management",
        "User and role management",
      ],
      ar: [
        "إدارة المخزون والأدوية",
        "إدارة المبيعات والمشتريات",
        "إدارة المستخدمين والأدوار",
      ],
    },
    stack: ["Django", "React", "MySQL"],
    // Placeholders — replace with the real live demo and repository URLs.
    links: {
      demo: "https://example.com",
      github: "https://github.com/",
    },
  },
];

export type EducationItem = {
  id: string;
  period: Localized;
  title: Localized;
  institution: Localized;
  description: Localized;
  tags: Localized<string[]>;
  status: "current" | "completed";
};

export const education: EducationItem[] = [
  {
    id: "iscae",
    period: {
      fr: "2024 — Aujourd’hui",
      en: "2024 — Present",
      ar: "2024 — الآن",
    },
    title: {
      fr: "Informatique de Gestion",
      en: "Information Systems Management",
      ar: "تدبير المعلوماتية",
    },
    institution: { fr: "ISCAE", en: "ISCAE", ar: "ISCAE" },
    description: {
      fr: "Formation au croisement des systèmes d’information, de la gestion et du développement d’applications.",
      en: "A program at the crossroads of information systems, management and application development.",
      ar: "تكوين يجمع بين نظم المعلومات والإدارة وتطوير التطبيقات.",
    },
    tags: {
      fr: ["Systèmes d’information", "Bases de données", "Développement web"],
      en: ["Information systems", "Databases", "Web development"],
      ar: ["نظم المعلومات", "قواعد البيانات", "تطوير الويب"],
    },
    status: "current",
  },
  {
    id: "baccalaureat",
    period: { fr: "2024", en: "2024", ar: "2024" },
    title: {
      fr: "Baccalauréat",
      en: "Baccalaureate",
      ar: "شهادة البكالوريا",
    },
    institution: {
      fr: "Enseignement secondaire",
      en: "Secondary education",
      ar: "التعليم الثانوي",
    },
    description: {
      fr: "Diplôme obtenu en 2024. Les détails complémentaires (filière, mention) sont configurables.",
      en: "Diploma obtained in 2024. Additional details (track, honours) are configurable.",
      ar: "شهادة تم الحصول عليها سنة 2024. التفاصيل الإضافية (المسار، التنويه) قابلة للتعديل.",
    },
    tags: {
      fr: ["Diplôme", "2024"],
      en: ["Diploma", "2024"],
      ar: ["شهادة", "2024"],
    },
    status: "completed",
  },
];

export type ExperienceItem = {
  id: string;
  role: Localized;
  organization: Localized;
  period: Localized;
  description: Localized;
  points: Localized<string[]>;
  stack: string[];
};

/**
 * Placeholder internship entry. Replace the texts and dates once a real
 * internship is confirmed — nothing here claims a past position.
 */
export const experiences: ExperienceItem[] = [
  {
    id: "internship-2026",
    role: {
      fr: "Stage en développement web & systèmes d’information",
      en: "Web development & information systems internship",
      ar: "تدريب في تطوير الويب ونظم المعلومات",
    },
    organization: {
      fr: "Opportunité recherchée",
      en: "Opportunity sought",
      ar: "فرصة أبحث عنها",
    },
    period: { fr: "2026", en: "2026", ar: "2026" },
    description: {
      fr: "Je souhaite mettre en pratique mes compétences en développement d’applications web et en systèmes d’information, au sein d’une équipe produit.",
      en: "I want to put my web application development and information systems skills into practice within a product team.",
      ar: "أرغب في تطبيق مهاراتي في تطوير تطبيقات الويب ونظم المعلومات داخل فريق منتج.",
    },
    points: {
      fr: [
        "Développement d’applications web",
        "Bases de données & systèmes d’information",
        "Travail en équipe & gestion de projet",
      ],
      en: [
        "Web application development",
        "Databases & information systems",
        "Teamwork & project management",
      ],
      ar: [
        "تطوير تطبيقات الويب",
        "قواعد البيانات ونظم المعلومات",
        "العمل الجماعي وإدارة المشاريع",
      ],
    },
    stack: ["Python", "Django", "React", "MySQL"],
  },
];
