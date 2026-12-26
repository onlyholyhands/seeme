export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  resumePath: string;
  resumeFilename: string;
  bio: string;
  aboutStatement: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  year: string;
  shortDesc: string;
  fullDesc: string;
  coverImage: string;
  githubUrl?: string;
  liveUrl?: string;
  deploymentStatus: string;
  platform: string;
  problem: string;
  approach: string;
  solution: string;
  outcomes: string;
  skills: string[];
  isFeatured: boolean;
}

export interface PortfolioExperience {
  id: string;
  type: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface PortfolioCapability {
  title: string;
  items: string[];
}

function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

function parseJsonStringArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => stripHtml(String(item))).filter(Boolean);
    }
  } catch {
    return [];
  }
  return [];
}

export function mapSiteProfile(
  settings: {
    ownerName: string;
    headline: string;
    bioEn: string;
    location: string;
    email: string;
    statusEn: string;
    resumeUrl: string | null;
  } | null,
  socialLinks: { platform: string; url: string }[]
): PortfolioProfile {
  const github = socialLinks.find((s) =>
    s.platform.toLowerCase().includes("github")
  );
  const linkedin = socialLinks.find((s) =>
    s.platform.toLowerCase().includes("linkedin")
  );

  const resumePath =
    settings?.resumeUrl || "/docs/Resume_Francisco_Pacheco_Mobile_Engineer.pdf";
  const resumeFilename =
    resumePath.split("/").pop() || "Resume_Francisco_Pacheco_Mobile_Engineer.pdf";

  return {
    name: settings?.ownerName || "Eze Joel",
    role: settings?.headline || "Full Stack Software Engineer",
    location: settings?.location || "Málaga, ES",
    availability: settings?.statusEn || "Open to work",
    email: settings?.email || "franciscopachecojob@gmail.com",
    resumePath,
    resumeFilename,
    bio:
      settings?.bioEn ||
      "Mobile Developer based in Málaga, deeply focused on building modern Android experiences with Kotlin and Jetpack Compose.",
    aboutStatement:
      "I design and ship native mobile applications and backend services that stay fast under real-world conditions, with clean module boundaries, offline-first data flows, and automated delivery pipelines.",
    githubUrl: github?.url || "https://github.com/pach24",
    linkedinUrl:
      linkedin?.url || "https://www.linkedin.com/in/franciscopachecogomez/",
  };
}

export function mapProjects(
  rows: {
    slug: string;
    title: string;
    category: string;
    tagKey: string | null;
    shortDescEn: string;
    fullDescEn: string | null;
    coverImage: string | null;
    githubUrl: string | null;
    liveUrl: string | null;
    problem: string | null;
    approach: string | null;
    solution: string | null;
    outcomes: string | null;
    isFeatured: boolean;
    publishedAt: Date | null;
    createdAt: Date;
    skills: { skill: { name: string } }[];
  }[]
): PortfolioProject[] {
  return rows.map((p) => {
    const yearDate = p.publishedAt ?? p.createdAt;
    const year = String(new Date(yearDate).getFullYear());
    return {
      slug: p.slug,
      title: p.title,
      category: p.category || "Engineering",
      year,
      shortDesc: p.shortDescEn,
      fullDesc: p.fullDescEn || p.shortDescEn,
      coverImage: p.coverImage || "/img/projects/portfolio-cover.png",
      githubUrl: p.githubUrl || undefined,
      liveUrl: p.liveUrl || undefined,
      deploymentStatus: p.liveUrl
        ? "Deployed"
        : p.githubUrl
          ? "Open Source"
          : "In Active Development",
      platform: p.category || "Software",
      problem: p.problem || "Complex system requirements requiring modular architecture.",
      approach: p.approach || "Engineered with clean boundaries and testable components.",
      solution: p.solution || p.shortDescEn,
      outcomes: p.outcomes || "Production-ready implementation.",
      skills: p.skills.map((s) => s.skill.name),
      isFeatured: p.isFeatured,
    };
  });
}

export function mapExperiences(
  rows: {
    id: string;
    type: string;
    roleEn: string;
    company: string;
    location: string | null;
    startDate: string;
    endDate: string | null;
    isCurrent: boolean;
    descEn: string | null;
    pointsEn: string | null;
    tags: string | null;
  }[]
): PortfolioExperience[] {
  return rows.map((exp) => ({
    id: exp.id,
    type: exp.type.charAt(0).toUpperCase() + exp.type.slice(1),
    role: exp.roleEn,
    organization: exp.company,
    location: exp.location || "Remote",
    period: exp.endDate ? `${exp.startDate} — ${exp.endDate}` : exp.startDate,
    isCurrent: exp.isCurrent,
    summary: stripHtml(exp.descEn || ""),
    highlights: parseJsonStringArray(exp.pointsEn),
    stack: parseJsonStringArray(exp.tags),
  }));
}

export function mapCapabilities(
  skills: { name: string; category: string }[]
): PortfolioCapability[] {
  if (!skills.length) {
    return [
      {
        title: "Frontend & Mobile Engineering",
        items: ["Kotlin", "Jetpack Compose", "Android SDK", "Kotlin Multiplatform", "Swift"],
      },
      {
        title: "Architecture, Backend & DevOps",
        items: ["Clean Architecture", "MVVM", "FastAPI", "Docker", "AWS"],
      },
    ];
  }

  const mobile = skills
    .filter((s) => s.category === "Mobile")
    .map((s) => s.name);
  const systems = skills
    .filter((s) => s.category !== "Mobile")
    .map((s) => s.name);

  return [
    {
      title: "Frontend & Mobile Engineering",
      items: mobile.slice(0, 6),
    },
    {
      title: "Architecture, Backend & DevOps",
      items: systems.slice(0, 6),
    },
  ];
}
