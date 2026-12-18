import {
  getPublishedExperiences,
  getPublishedProjects,
  getPublishedSkills,
  getSiteSettings,
  getSocialLinks,
} from "@/lib/queries";
import {
  mapCapabilities,
  mapExperiences,
  mapProjects,
  mapSiteProfile,
} from "@/lib/portfolio-data";
import { InteractiveDotBackground } from "@/components/CanvasWave";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { DeployedProductsSection } from "@/components/DeployedProductsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [settings, projectRows, skillRows, experienceRows, socialLinks] =
    await Promise.all([
      getSiteSettings(),
      getPublishedProjects(),
      getPublishedSkills(),
      getPublishedExperiences(),
      getSocialLinks(),
    ]);

  const profile = mapSiteProfile(settings, socialLinks);
  const projects = mapProjects(projectRows);
  const featuredProducts = projects.filter((p) => p.isFeatured);
  const experiences = mapExperiences(experienceRows);
  const capabilities = mapCapabilities(skillRows);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <InteractiveDotBackground />
      <Navbar ownerName={profile.name} />
      <main className="relative z-10 w-full max-w-full overflow-x-hidden">
        <HeroSection
          profile={profile}
          skills={skillRows.map((s) => ({
            id: s.id,
            name: s.name,
            icon: s.icon,
          }))}
        />
        <AboutSection
          statement={profile.aboutStatement}
          capabilities={capabilities}
        />
        <DeployedProductsSection
          products={featuredProducts.length ? featuredProducts : projects}
        />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <ResumeSection
          profile={profile}
          experiences={experiences}
          capabilities={capabilities}
        />
        <ContactSection profile={profile} />
      </main>
      <div className="relative z-10">
        <Footer profile={profile} />
      </div>
    </div>
  );
}
