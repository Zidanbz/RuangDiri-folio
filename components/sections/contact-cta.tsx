"use client";

import Link from "next/link";
import type { Contact } from "@/lib/types";
import SectionHeader from "@/components/ui/section-header";
import { FadeUp } from "@/components/ui/reveal";

export default function ContactCta({ contact }: { contact: Contact }) {
  return (
    <section className="container-app">
      <FadeUp>
        <div className="card relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <SectionHeader
                kicker="Kontak"
                title={contact.ctaTitle}
                description={contact.ctaDescription}
              />
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">
                  Jadwalkan Diskusi
                </Link>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp Langsung
                </a>
              </div>
            </div>
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6">
              <p className="text-sm font-semibold text-slate-700">Info cepat</p>
              <div className="space-y-2 text-sm text-slate-600">
                <p>WhatsApp: {contact.whatsapp}</p>
                <p>Email: {contact.email}</p>
                <p>Instagram: {contact.instagram}</p>
              </div>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
