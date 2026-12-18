"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "./db";
import { requireAdmin, createSession, destroySession, verifyPassword } from "./auth";
import { saveFile, deleteFile } from "./storage";

// AUTH ACTIONS
export async function loginAction(prevState: unknown, formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required" };
  }

  const user = await prisma.adminUser.findUnique({
    where: { username },
  });

  if (!user) {
    return { error: "Invalid username or password" };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { error: "Invalid username or password" };
  }

  await createSession(user.id, user.username);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

// SETTINGS ACTIONS
export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();

  const ownerName = formData.get("ownerName") as string;
  const headline = formData.get("headline") as string;
  const bioEn = formData.get("bioEn") as string;
  const bioEs = formData.get("bioEs") as string;
  const location = formData.get("location") as string;
  const email = formData.get("email") as string;
  const statusEn = formData.get("statusEn") as string;
  const statusEs = formData.get("statusEs") as string;
  const resumeUrl = formData.get("resumeUrl") as string;
  const copyright = formData.get("copyright") as string;
  const seoTitle = formData.get("seoTitle") as string;
  const seoDescription = formData.get("seoDescription") as string;

  try {
    await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {
        ownerName,
        headline,
        bioEn,
        bioEs,
        location,
        email,
        statusEn,
        statusEs,
        resumeUrl,
        copyright,
        seoTitle,
        seoDescription,
      },
      create: {
        id: "default",
        ownerName,
        headline,
        bioEn,
        bioEs,
        location,
        email,
        statusEn,
        statusEs,
        resumeUrl,
        copyright,
        seoTitle,
        seoDescription,
      },
    });
  } catch {
    return { error: "Failed to update site settings." };
  }

  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { success: true };
}

// PROJECT ACTIONS
export async function saveProjectAction(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id") as string | null;
  const title = formData.get("title") as string;
  const slug = (formData.get("slug") as string).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const tagKey = formData.get("tagKey") as string;
  const category = (formData.get("category") as string) || "Mobile";
  const status = (formData.get("status") as string) || "published";
  const isFeatured = formData.get("isFeatured") === "true";
  const coverImage = formData.get("coverImage") as string;
  const sortOrder = parseInt((formData.get("sortOrder") as string) || "0", 10);
  const liveUrl = (formData.get("liveUrl") as string) || null;
  const githubUrl = (formData.get("githubUrl") as string) || null;
  const shortDescEn = formData.get("shortDescEn") as string;
  const shortDescEs = formData.get("shortDescEs") as string;
  const fullDescEn = (formData.get("fullDescEn") as string) || null;
  const fullDescEs = (formData.get("fullDescEs") as string) || null;
  const problem = (formData.get("problem") as string) || null;
  const approach = (formData.get("approach") as string) || null;
  const solution = (formData.get("solution") as string) || null;
  const outcomes = (formData.get("outcomes") as string) || null;
  const selectedSkills = formData.getAll("skills") as string[];

  let project;
  try {
    if (id) {
      project = await prisma.project.update({
        where: { id },
        data: {
          title,
          slug,
          tagKey,
          category,
          status,
          isFeatured,
          coverImage,
          sortOrder,
          liveUrl,
          githubUrl,
          shortDescEn,
          shortDescEs,
          fullDescEn,
          fullDescEs,
          problem,
          approach,
          solution,
          outcomes,
        },
      });

      // Update skills
      await prisma.projectSkill.deleteMany({ where: { projectId: id } });
      for (const skillId of selectedSkills) {
        await prisma.projectSkill.create({
          data: { projectId: id, skillId },
        });
      }
    } else {
      project = await prisma.project.create({
        data: {
          title,
          slug,
          tagKey,
          category,
          status,
          isFeatured,
          coverImage,
          sortOrder,
          liveUrl,
          githubUrl,
          shortDescEn,
          shortDescEs,
          fullDescEn,
          fullDescEs,
          problem,
          approach,
          solution,
          outcomes,
          publishedAt: status === "published" ? new Date() : null,
        },
      });

      for (const skillId of selectedSkills) {
        await prisma.projectSkill.create({
          data: { projectId: project.id, skillId },
        });
      }
    }
  } catch (err: unknown) {
    const code =
      typeof err === "object" && err !== null && "code" in err
        ? (err as { code?: string }).code
        : undefined;
    if (code === "P2002") {
      return { error: `A project with slug "${slug}" already exists.` };
    }
    return { error: "Failed to save project. Please try again." };
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/admin/projects");
  if (id) {
    revalidatePath(`/admin/projects/${id}`);
  }
  return { success: true, id: project.id };
}

export async function deleteProjectAction(id: string) {
  await requireAdmin();

  try {
    await prisma.project.delete({
      where: { id },
    });
  } catch {
    return { error: "Failed to delete project." };
  }

  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { success: true };
}

function serializeListField(
  raw: FormDataEntryValue | null,
  mode: "lines" | "comma"
): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Preserve valid JSON arrays if passed directly
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.map((item) => String(item).trim()).filter(Boolean);
        return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
      }
    } catch {
      // Fall through to delimiter splitting
    }
  }

  const items = (mode === "lines" ? trimmed.split(/\r?\n/) : trimmed.split(","))
    .map((item) => item.trim())
    .filter(Boolean);

  return items.length > 0 ? JSON.stringify(items) : null;
}

// SKILLS ACTIONS
export async function saveSkillAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string | null)?.trim() || null;
  const name = ((formData.get("name") as string) || "").trim();
  const category = ((formData.get("category") as string) || "General").trim() || "General";
  const hasIcon = formData.has("icon");
  const icon = ((formData.get("icon") as string) || "").trim() || null;
  const proficiency = ((formData.get("proficiency") as string) || "").trim() || null;
  const isFeatured = formData.get("isFeatured") === "true";
  const parsedSort = parseInt((formData.get("sortOrder") as string) || "0", 10);
  const sortOrder = Number.isNaN(parsedSort) ? 0 : parsedSort;

  if (!name) {
    return { error: "Skill name is required." };
  }

  try {
    if (id) {
      await prisma.skill.update({
        where: { id },
        data: {
          name,
          category,
          ...(hasIcon ? { icon } : {}),
          proficiency,
          isFeatured,
          sortOrder,
        },
      });
    } else {
      await prisma.skill.create({
        data: { name, category, icon, proficiency, isFeatured, sortOrder },
      });
    }
  } catch (err: unknown) {
    const code = typeof err === "object" && err !== null && "code" in err ? (err as { code?: string }).code : undefined;
    if (code === "P2002") {
      return { error: `A skill named "${name}" already exists.` };
    }
    return { error: "Failed to save skill. Please try again." };
  }

  revalidatePath("/");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/projects");
  revalidatePath("/admin/media");
  return { success: true };
}

export async function toggleSkillFeaturedAction(id: string, isFeatured: boolean) {
  await requireAdmin();

  try {
    await prisma.skill.update({
      where: { id },
      data: { isFeatured },
    });
  } catch {
    return { error: "Failed to update skill visibility." };
  }

  revalidatePath("/");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/media");
  return { success: true };
}

export async function deleteSkillAction(id: string) {
  await requireAdmin();

  try {
    await prisma.skill.delete({
      where: { id },
    });
  } catch {
    return { error: "Failed to delete skill." };
  }

  revalidatePath("/");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/projects");
  revalidatePath("/admin/media");
  return { success: true };
}

// EXPERIENCE ACTIONS
export async function saveExperienceAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string | null)?.trim() || null;
  const type = ((formData.get("type") as string) || "work").trim() || "work";
  const roleEn = ((formData.get("roleEn") as string) || "").trim();
  const roleEs = ((formData.get("roleEs") as string) || "").trim();
  const company = ((formData.get("company") as string) || "").trim();
  const location = ((formData.get("location") as string) || "").trim() || null;
  const startDate = ((formData.get("startDate") as string) || "").trim();
  const endDate = ((formData.get("endDate") as string) || "").trim();
  const isCurrent = formData.get("isCurrent") === "true";
  const descEn = ((formData.get("descEn") as string) || "").trim() || null;
  const descEs = ((formData.get("descEs") as string) || "").trim() || null;
  const pointsEn = serializeListField(formData.get("pointsEn"), "lines");
  const pointsEs = serializeListField(formData.get("pointsEs"), "lines");
  const tags = serializeListField(formData.get("tags"), "comma");
  const parsedSort = parseInt((formData.get("sortOrder") as string) || "0", 10);
  const sortOrder = Number.isNaN(parsedSort) ? 0 : parsedSort;
  const isPublished = formData.get("isPublished") === "true";
  const notifTitle = ((formData.get("notifTitle") as string) || "").trim() || null;
  const notifContent = ((formData.get("notifContent") as string) || "").trim() || null;
  const notifApp = ((formData.get("notifApp") as string) || "").trim() || null;
  const notifLink = ((formData.get("notifLink") as string) || "").trim() || null;
  const notifLinkText = ((formData.get("notifLinkText") as string) || "").trim() || null;

  if (!company || !roleEn || !roleEs || !startDate || !endDate) {
    return { error: "Company, roles (EN/ES), start date, and end date are required." };
  }

  const data = {
    type,
    roleEn,
    roleEs,
    company,
    location,
    startDate,
    endDate,
    isCurrent,
    descEn,
    descEs,
    pointsEn,
    pointsEs,
    tags,
    sortOrder,
    isPublished,
    notifTitle,
    notifContent,
    notifApp,
    notifLink,
    notifLinkText,
  };

  try {
    if (id) {
      await prisma.experience.update({
        where: { id },
        data,
      });
    } else {
      await prisma.experience.create({
        data,
      });
    }
  } catch {
    return { error: "Failed to save experience entry. Please try again." };
  }

  revalidatePath("/");
  revalidatePath("/admin/experience");
  return { success: true };
}

export async function deleteExperienceAction(id: string) {
  await requireAdmin();

  try {
    await prisma.experience.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete timeline entry." };
  }

  revalidatePath("/");
  revalidatePath("/admin/experience");
  return { success: true };
}

// SOCIAL LINKS ACTIONS
export async function saveSocialLinkAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string | null)?.trim() || null;
  const platform = ((formData.get("platform") as string) || "").trim();
  const url = ((formData.get("url") as string) || "").trim();
  const label = ((formData.get("label") as string) || "").trim();
  const parsedSort = parseInt((formData.get("sortOrder") as string) || "0", 10);
  const sortOrder = Number.isNaN(parsedSort) ? 0 : parsedSort;
  const isVisible = formData.get("isVisible") === "true";

  if (!platform || !label || !url) {
    return { error: "Platform, label, and URL are required." };
  }

  try {
    if (id) {
      await prisma.socialLink.update({
        where: { id },
        data: { platform, url, label, sortOrder, isVisible },
      });
    } else {
      await prisma.socialLink.create({
        data: { platform, url, label, sortOrder, isVisible },
      });
    }
  } catch {
    return { error: "Failed to save social link. Please try again." };
  }

  revalidatePath("/");
  revalidatePath("/admin/social-links");
  return { success: true };
}

export async function deleteSocialLinkAction(id: string) {
  await requireAdmin();
  try {
    await prisma.socialLink.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete social link." };
  }
  revalidatePath("/");
  revalidatePath("/admin/social-links");
  return { success: true };
}

// CONTACT MESSAGES ACTIONS
export async function updateSubmissionStatusAction(id: string, status: string) {
  await requireAdmin();
  try {
    await prisma.contactSubmission.update({
      where: { id },
      data: { status },
    });
  } catch {
    return { error: "Failed to update message status." };
  }
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function deleteSubmissionAction(id: string) {
  await requireAdmin();
  try {
    await prisma.contactSubmission.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete message." };
  }
  revalidatePath("/admin/messages");
  return { success: true };
}

// MEDIA ACTIONS
export async function updateMediaAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string | null)?.trim();
  const originalName = ((formData.get("originalName") as string) || "").trim();
  const altText = ((formData.get("altText") as string) || "").trim() || null;
  const file = formData.get("file") as File | null;

  if (!id) {
    return { error: "Media asset ID is required." };
  }

  try {
    const existing = await prisma.mediaAsset.findUnique({ where: { id } });
    if (!existing) {
      return { error: "Media asset not found." };
    }

    let nextFileData: {
      filename: string;
      originalName: string;
      mimeType: string;
      size: number;
      url: string;
    } | null = null;

    if (file && file.size > 0) {
      nextFileData = await saveFile(file);
    }

    const updated = await prisma.mediaAsset.update({
      where: { id },
      data: {
        originalName: originalName || nextFileData?.originalName || existing.originalName,
        altText,
        ...(nextFileData
          ? {
              filename: nextFileData.filename,
              mimeType: nextFileData.mimeType,
              size: nextFileData.size,
              url: nextFileData.url,
            }
          : {}),
      },
    });

    if (nextFileData && existing.url !== updated.url) {
      await prisma.skill.updateMany({
        where: { icon: existing.url },
        data: { icon: updated.url },
      });
      await prisma.project.updateMany({
        where: { coverImage: existing.url },
        data: { coverImage: updated.url },
      });
      if (existing.url.startsWith("/uploads/") || existing.url.startsWith("http")) {
        await deleteFile(existing.url);
      }
    }
  } catch (err: unknown) {
    return {
      error: err instanceof Error ? err.message : "Failed to update media asset.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/media");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function deleteMediaAction(id: string) {
  await requireAdmin();

  try {
    const asset = await prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) return { error: "Media asset not found." };

    // Check if project is referencing this image
    const isReferencedByProject = await prisma.project.findFirst({
      where: { coverImage: asset.url },
    });

    if (isReferencedByProject) {
      return {
        error: `Cannot delete: referenced by project "${isReferencedByProject.title}"`,
      };
    }

    // Check if skill is referencing this icon
    const isReferencedBySkill = await prisma.skill.findFirst({
      where: { icon: asset.url },
    });

    if (isReferencedBySkill) {
      return {
        error: `Cannot delete: used by skill "${isReferencedBySkill.name}". Unassign it from the skill first.`,
      };
    }

    if (asset.url.startsWith("/uploads/") || asset.url.startsWith("http")) {
      await deleteFile(asset.url);
    }
    await prisma.mediaAsset.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete media asset." };
  }

  revalidatePath("/");
  revalidatePath("/admin/media");
  revalidatePath("/admin/skills");
  return { success: true };
}

// RESUME CARDS ACTIONS
export async function saveResumeCardAction(formData: FormData) {
  await requireAdmin();

  const id = (formData.get("id") as string | null)?.trim() || null;
  const tagEn = ((formData.get("tagEn") as string) || "").trim();
  const tagEs = ((formData.get("tagEs") as string) || "").trim() || tagEn;
  const titleEn = ((formData.get("titleEn") as string) || "").trim();
  const titleEs = ((formData.get("titleEs") as string) || "").trim() || titleEn;
  const iconUrl = ((formData.get("iconUrl") as string) || "").trim() || null;
  const itemsEn = serializeListField(formData.get("itemsEn"), "lines") || "[]";
  const itemsEs =
    serializeListField(formData.get("itemsEs"), "lines") || itemsEn;
  const isFeatured = formData.get("isFeatured") === "true";
  const isPublished = formData.get("isPublished") !== "false";
  const parsedSort = parseInt((formData.get("sortOrder") as string) || "0", 10);
  const sortOrder = Number.isNaN(parsedSort) ? 0 : parsedSort;

  if (!tagEn || !titleEn) {
    return { error: "Card tag and title (English) are required." };
  }

  try {
    if (id) {
      await prisma.resumeCard.update({
        where: { id },
        data: {
          tagEn,
          tagEs,
          titleEn,
          titleEs,
          iconUrl,
          itemsEn,
          itemsEs,
          isFeatured,
          isPublished,
          sortOrder,
        },
      });
    } else {
      await prisma.resumeCard.create({
        data: {
          tagEn,
          tagEs,
          titleEn,
          titleEs,
          iconUrl,
          itemsEn,
          itemsEs,
          isFeatured,
          isPublished,
          sortOrder,
        },
      });
    }
  } catch {
    return { error: "Failed to save resume card." };
  }

  revalidatePath("/");
  revalidatePath("/admin/resume");
  return { success: true };
}

export async function toggleResumeCardPublishedAction(
  id: string,
  isPublished: boolean
) {
  await requireAdmin();

  try {
    await prisma.resumeCard.update({
      where: { id },
      data: { isPublished },
    });
  } catch {
    return { error: "Failed to update resume card visibility." };
  }

  revalidatePath("/");
  revalidatePath("/admin/resume");
  return { success: true };
}

export async function deleteResumeCardAction(id: string) {
  await requireAdmin();

  try {
    await prisma.resumeCard.delete({
      where: { id },
    });
  } catch {
    return { error: "Failed to delete resume card." };
  }

  revalidatePath("/");
  revalidatePath("/admin/resume");
  return { success: true };
}
