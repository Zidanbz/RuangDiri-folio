"use client";

import type { About, Profile } from "@/lib/types";
import SectionHeader from "@/components/ui/section-header";
import { FadeUp } from "@/components/ui/reveal";

export default function AboutStory({ about, profile }: { about: About; profile: Profile }) {
  return (
    <section className="container-app">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <div className="space-y-6">
            <SectionHeader
              kicker="Tentang Saya"
              title={profile.name}
              description="Profil singkat untuk membangun kepercayaan klien sejak awal."
            />
            <div className="card space-y-4">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-64 w-full rounded-2xl object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-slate-700">{profile.tagline}</p>
                <p className="text-sm text-slate-600">{profile.shortBio}</p>
              </div>
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="card space-y-6">
            <SectionHeader title={about.title} description={about.story} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-700">Fokus Utama</p>
                <p className="text-sm text-slate-600">{about.focus}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-700">Nilai Kerja</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-600">
                  <li>{about.value1}</li>
                  <li>{about.value2}</li>
                  <li>{about.value3}</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
