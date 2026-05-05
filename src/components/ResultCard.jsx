export default function ResultCard({ index, label, title, children, accent = 'blue' }) {
  const accents = {
    blue: 'from-blue-500/20 to-blue-500/5 border-blue-400/20 text-blue-200',
    violet: 'from-violet-500/20 to-violet-500/5 border-violet-400/20 text-violet-200',
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-400/20 text-cyan-200',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-400/20 text-emerald-200',
  };
  return (
    <div className={`rounded-[1.5rem] border bg-gradient-to-br p-5 transition hover:-translate-y-1 hover:shadow-glow ${accents[accent] || accents.blue}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">{label}</span>
        <span className="text-sm opacity-70">{index}</span>
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <div className="mt-3 leading-7 text-slate-300">{children}</div>
    </div>
  );
}
