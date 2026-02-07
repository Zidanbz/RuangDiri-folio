"use client";

import type { Contact, Profile } from "@/lib/types";
import SectionHeader from "@/components/ui/section-header";
import { FadeUp } from "@/components/ui/reveal";

export default function ContactDetails({ contact, profile }: { contact: Contact; profile: Profile }) {
  return (
    <section className="container-app">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp>
          <div className="card space-y-6">
            <SectionHeader
              kicker="Kontak"
              title="Mari wujudkan portofolio premium Anda"
              description="Pilih kanal komunikasi yang paling nyaman. Semua pesan akan dijawab maksimal 1x24 jam."
            />
            <div className="space-y-3 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-700">WhatsApp:</span> {contact.whatsapp}
              </p>
              <p>
                <span className="font-semibold text-slate-700">Email:</span> {contact.email}
              </p>
              <p>
                <span className="font-semibold text-slate-700">Instagram:</span> {contact.instagram}
              </p>
              <p>
                <span className="font-semibold text-slate-700">LinkedIn:</span> {contact.linkedin}
              </p>
              <p>
                <span className="font-semibold text-slate-700">Behance:</span> {contact.behance}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600">
              Saat ini saya fokus membantu {profile.tagline.toLowerCase()} tampil profesional dan
              mudah dipercaya oleh calon klien.
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="card space-y-4">
            <SectionHeader
              title="Hubungi Langsung"
              description="Pilih kanal yang paling nyaman untuk menghubungi saya."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                WhatsApp
              </a>
              <a href={`mailto:${contact.email}`} className="btn-secondary">
                Email
              </a>
              <a
                href={`https://instagram.com/${contact.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Instagram
              </a>
              <a
                href={`https://${contact.linkedin.replace(/^https?:\/\//, "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                LinkedIn
              </a>
              <a
                href={`https://${contact.behance.replace(/^https?:\/\//, "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Behance
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
