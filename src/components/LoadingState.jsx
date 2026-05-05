import { Brain } from 'lucide-react';

const steps = [
  'Analyzing your funnel structure…',
  'Evaluating offer and positioning…',
  'Identifying conversion leaks…',
  'Building your strategy plan…',
];

export default function LoadingState({ currentStep, totalSteps }) {
  const step = Math.min(currentStep, steps.length - 1);
  const progress = Math.round(((step + 1) / totalSteps) * 100);

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/30 shadow-glow">
          <Brain size={34} className="animate-pulse" />
        </div>
        <h2 className="text-3xl font-bold">Analyzing Your Funnel</h2>
        <p className="mt-3 text-slate-400">The engine is reviewing your inputs and building a prioritized strategy.</p>

        <div className="mt-8 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-500">{progress}%</p>

        <div className="mt-6 space-y-3 text-left">
          {steps.map((text, i) => {
            const isDone = i < step;
            const isActive = i === step;
            if (i > step) return null;

            return (
              <div key={i} className="flex items-center gap-3 opacity-0 animate-[fadeIn_400ms_ease-out_forwards]">
                {isDone ? (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5L4.5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                ) : (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                  </div>
                )}
                <span className={isActive ? 'text-blue-100' : 'text-slate-300'}>
                  {text}{isActive && <span className="animate-pulse">|</span>}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
