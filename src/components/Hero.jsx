import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div className="absolute left-1/2 top-16 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
            <ShieldCheck size={16} /> Powered by FunnelAI
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Stop Losing Leads. <span className="gradient-text">Fix Your Funnel</span> in 60 Seconds
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Get a clear AI-powered breakdown of what is not working in your funnel and how to fix it with a practical strategy.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#strategy" className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:scale-[1.02]">
              Get My Funnel Strategy <ArrowRight className="ml-2 transition group-hover:translate-x-1" size={18} />
            </a>
            <span className="text-sm text-slate-400">Free • No credit card • Takes 60 seconds</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="glass-card rounded-[2rem] p-5 shadow-2xl">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Funnel Strategy Engine</p>
                <p className="text-xl font-bold">Conversion Snapshot</p>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Live Analysis</div>
            </div>
            <div className="space-y-4">
              {[82, 64, 48].map((w, i) => (
                <div key={i}>
                  <div className="mb-2 flex justify-between text-sm text-slate-400"><span>{['Offer Clarity','Lead Capture','CTA Strength'][i]}</span><span>{w}/100</span></div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/8"><div className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400" style={{ width: `${w}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
              <p className="text-sm font-semibold text-violet-200">Top Priority</p>
              <p className="mt-1 text-slate-300">Clarify your main offer before scaling traffic.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
