import { prisma } from "./db";

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });
    return settings;
  } catch {
    return null;
  }
}

export async function getPublishedProjects() {
  try {
    return await prisma.project.findMany({
      where: { status: "published" },
      orderBy: { sortOrder: "asc" },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
        images: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    return await prisma.project.findUnique({
      where: { slug },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
        images: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  } catch {
    return null;
  }
}

export async function getPublishedSkills() {
  try {
    return await prisma.skill.findMany({
      where: { isFeatured: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getPublishedExperiences() {
  try {
    return await prisma.experience.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getSocialLinks() {
  try {
    return await prisma.socialLink.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getPublishedResumeCards() {
  try {
    return await prisma.resumeCard.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    return [];
  }
}
