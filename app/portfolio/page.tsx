import PortfolioGrid from "@/components/sections/portfolio-grid";
import ContactCta from "@/components/sections/contact-cta";
import { getPublicData } from "@/lib/data";

export const revalidate = 60;

export default async function PortfolioPage() {
  const data = await getPublicData();

  return (
    <div className="space-y-20">
      <PortfolioGrid
        projects={data.projects}
        title="Portofolio & Proyek"
        description="Koleksi proyek terbaru dengan fokus pada pengalaman pengguna yang rapi dan profesional."
      />
      <ContactCta contact={data.contact} />
    </div>
  );
}
