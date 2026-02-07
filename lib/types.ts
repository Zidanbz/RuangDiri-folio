export type Profile = {
  name: string;
  tagline: string;
  headline: string;
  ctaLabel: string;
  location: string;
  avatarUrl: string;
  shortBio: string;
};

export type About = {
  title: string;
  story: string;
  focus: string;
  value1: string;
  value2: string;
  value3: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  imageUrl: string;
  link: string;
};

export type ProjectInput = Omit<Project, "id">;

export type Contact = {
  whatsapp: string;
  email: string;
  instagram: string;
  linkedin: string;
  behance: string;
  ctaTitle: string;
  ctaDescription: string;
};

export type SiteData = {
  profile: Profile;
  about: About;
  projects: Project[];
  contact: Contact;
};
