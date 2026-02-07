"use client";

import Link from "next/link";
import type { Project } from "@/lib/types";
import SectionHeader from "@/components/ui/section-header";
import { FadeUp } from "@/components/ui/reveal";
import { motion } from "framer-motion";

interface PortfolioGridProps {
  projects: Project[];
  title: string;
  description?: string;
  showAll?: boolean;
}

export default function PortfolioGrid({
  projects,
  title,
  description,
  showAll
}: PortfolioGridProps) {
  return (
    <section className="container-app">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader kicker="Portofolio" title={title} description={description} />
        {showAll && (
          <Link href="/portfolio" className="btn-secondary">
            Lihat Semua
          </Link>
        )}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <FadeUp key={project.id} delay={index * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-6 p-6 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    {project.category}
                  </p>
                  <p className="mt-2 text-lg font-semibold">{project.title}</p>
                  <p className="mt-2 text-sm text-white/80">{project.summary}</p>
                </div>
              </div>
              <div className="space-y-3 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800">{project.title}</p>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                    {project.year}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{project.summary}</p>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
                  >
                    Lihat Detail
                    <span aria-hidden>?</span>
                  </a>
                )}
              </div>
            </motion.article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
