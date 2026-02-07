"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Profile } from "@/lib/types";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="container-app">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.span variants={item} className="chip">
            Portofolio Premium
          </motion.span>
          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            {profile.name}
            <span className="block text-brand">{profile.tagline}</span>
          </motion.h1>
          <motion.p variants={item} className="mt-4 text-base text-slate-600 sm:text-lg">
            {profile.headline}
          </motion.p>
          <motion.p variants={item} className="mt-3 text-sm text-slate-500">
            {profile.shortBio}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              {profile.ctaLabel || "Hubungi Saya"}
            </Link>
            <Link href="/portfolio" className="btn-secondary">
              Lihat Portofolio
            </Link>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-600"
          >
            <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm">
              {profile.location}
            </span>
            <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm">
              Tersedia untuk proyek freelance
            </span>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -right-6 -top-6 hidden h-20 w-20 rounded-3xl bg-brand/20 blur-2xl lg:block" />
          <div className="card relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(130deg,_rgba(16,185,129,0.12),_transparent_65%)]" />
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="h-80 w-full rounded-2xl object-cover"
            />
            <div className="mt-5 space-y-2">
              <p className="text-sm font-semibold text-slate-700">Sorotan</p>
              <p className="text-lg font-display text-slate-900">{profile.tagline}</p>
              <p className="text-sm text-slate-600">
                Fokus pada desain bersih, sistematis, dan mudah dijual sebagai produk digital.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
