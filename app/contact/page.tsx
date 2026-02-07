import ContactDetails from "@/components/sections/contact-details";
import { getPublicData } from "@/lib/data";

export const revalidate = 60;

export default async function ContactPage() {
  const data = await getPublicData();

  return (
    <div className="space-y-20">
      <ContactDetails contact={data.contact} profile={data.profile} />
    </div>
  );
}
