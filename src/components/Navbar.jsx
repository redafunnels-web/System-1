import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/30">
            <Sparkles size={18} />
          </span>
          <span className="text-lg">Funnel<span className="gradient-text">AI</span></span>
        </div>
        <a href="#strategy" className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-400/50 hover:bg-white/5">
          Get Strategy
        </a>
      </div>
    </nav>
  );
}
