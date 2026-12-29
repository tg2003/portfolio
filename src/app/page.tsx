import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutTimeline } from "@/components/AboutTimeline";
import { SoftwareDeveloperSection } from "@/components/SoftwareDeveloperSection";
import { ContentCreatorSection } from "@/components/ContentCreatorSection";
import { VideoEditorSection } from "@/components/VideoEditorSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactFooter } from "@/components/ContactFooter";
import { BackToTop } from "@/components/BackToTop";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutTimeline />
        <SoftwareDeveloperSection />
        <ContentCreatorSection />
        <VideoEditorSection />
        <SkillsSection />
      </main>
      <ContactFooter />
      <BackToTop />
    </>
  );
}
