import Hero from "@/components/sections/hero";
import AboutPreview from "@/components/sections/about-preview";
import PortfolioGrid from "@/components/sections/portfolio-grid";
import ContactCta from "@/components/sections/contact-cta";
import { getPublicData } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getPublicData();

  return (
    <div className="space-y-20">
      <Hero profile={data.profile} />
      <AboutPreview about={data.about} profile={data.profile} />
      <PortfolioGrid
        projects={data.projects.slice(0, 4)}
        title="Proyek Unggulan"
        description="Pilihan karya terbaik yang menonjolkan kemampuan desain dan narasi visual."
        showAll
      />
      <ContactCta contact={data.contact} />
    </div>
  );
}
