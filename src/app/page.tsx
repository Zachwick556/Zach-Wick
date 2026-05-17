import { SiteHeader } from "@/components/site-header";
import { HeroSection, PersonalAboutSection } from "@/components/sections";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <PersonalAboutSection />
      </main>
    </>
  );
}
