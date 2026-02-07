"use client";

import Link from "next/link";
import type { About, Profile } from "@/lib/types";
import SectionHeader from "@/components/ui/section-header";
import { FadeUp } from "@/components/ui/reveal";

export default function AboutPreview({ about, profile }: { about: About; profile: Profile }) {
  return (
    <section className="container-app">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp>
          <div className="card space-y-6">
            <SectionHeader kicker="Tentang" title={about.title} />
            <p className="text-sm text-slate-600 sm:text-base">{about.story}</p>
            <div className="flex flex-wrap gap-3">
              {[about.value1, about.value2, about.value3].map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  {value}
                </span>
              ))}
            </div>
            <Link href="/about" className="btn-secondary w-fit">
              Baca Cerita Lengkap
            </Link>
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="card space-y-4">
            <p className="text-sm font-semibold text-brand">{profile.name}</p>
            <h3 className="font-display text-2xl">{about.focus}</h3>
            <p className="text-sm text-slate-600">
              Pendekatan kerja saya menggabungkan riset singkat, visual yang bersih, dan
              komunikasi yang jelas agar klien merasa nyaman sejak awal.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-700">Tata letak rapi</p>
                <p className="text-xs text-slate-500">Grid bersih, spacing konsisten.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <p className="text-sm font-semibold text-slate-700">Cerita kuat</p>
                <p className="text-xs text-slate-500">Narasi personal yang menjual.</p>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
