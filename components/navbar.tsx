"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang Saya" },
  { href: "/portfolio", label: "Portofolio" },
  { href: "/contact", label: "Kontak" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="container-app flex items-center justify-between py-4">
        <Link href="/" className="font-display text-xl text-slate-900">
          RuangDiri
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                pathname === link.href
                  ? "text-brand"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary">
            Hubungi Saya
          </Link>
        </nav>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-slate-200/70 bg-white"
          >
            <div className="container-app flex flex-col gap-4 py-6">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold ${
                    pathname === link.href
                      ? "text-brand"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" className="btn-primary" onClick={() => setOpen(false)}>
                Hubungi Saya
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
