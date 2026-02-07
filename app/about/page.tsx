import AboutStory from "@/components/sections/about-story";
import ContactCta from "@/components/sections/contact-cta";
import { getPublicData } from "@/lib/data";

export const revalidate = 60;

export default async function AboutPage() {
  const data = await getPublicData();

  return (
    <div className="space-y-20">
      <AboutStory about={data.about} profile={data.profile} />
      <ContactCta contact={data.contact} />
    </div>
  );
}
