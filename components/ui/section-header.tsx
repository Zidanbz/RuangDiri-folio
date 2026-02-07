interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <div className="space-y-3">
      {kicker && <span className="chip">{kicker}</span>}
      <h2 className="font-display text-3xl text-slate-900 sm:text-4xl">{title}</h2>
      {description && <p className="text-sm text-slate-600 sm:text-base">{description}</p>}
    </div>
  );
}
