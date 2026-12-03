import { SiteHeader } from "@/components/SiteHeader";
import { HomeExperience } from "@/components/HomeExperience";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <HomeExperience />
      <SiteFooter />
    </div>
  );
}
