import { AppProvider } from "../context/AppContext";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Resume } from "../components/Resume";
import { Contact } from "../components/Contact";
import { TweaksPanel } from "../components/TweaksPanel";
import {
  getPublishedProjects,
  getPublishedResumeCards,
  getPublishedSkills,
  getSiteSettings,
  getSocialLinks,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, skills, resumeCards, settings, socialLinks] = await Promise.all([
    getPublishedProjects(),
    getPublishedSkills(),
    getPublishedResumeCards(),
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <AppProvider>
      <Navbar />
      <main>
        <Hero skills={skills} />
        <Marquee skills={skills} />
        <About settings={settings} />
        <Experience />
        <Projects dynamicProjects={projects} />
        <Resume resumeUrl={settings?.resumeUrl} cards={resumeCards} />
        <Contact settings={settings} dynamicSocialLinks={socialLinks} />
      </main>
      <TweaksPanel />
    </AppProvider>
  );
}
