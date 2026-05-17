import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsContent } from "@/components/skills-content";

export default function SkillsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <SkillsContent />
      </main>
      <SiteFooter />
    </>
  );
}
