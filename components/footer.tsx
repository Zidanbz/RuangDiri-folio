import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/70 bg-white/60">
      <div className="container-app flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg">RuangDiri</p>
          <p className="text-sm text-slate-600">
            Template portofolio premium untuk mahasiswa dan freelancer.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
          <Link href="/about" className="hover:text-brand">
            Tentang
          </Link>
          <Link href="/portfolio" className="hover:text-brand">
            Portofolio
          </Link>
          <Link href="/contact" className="hover:text-brand">
            Kontak
          </Link>
        </div>
      </div>
    </footer>
  );
}
