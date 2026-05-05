import { useEffect, useState } from 'react';
import { Brain } from 'lucide-react';

const steps = [
  'Analyzing your funnel structure…',
  'Evaluating conversion flow…',
  'Identifying key issues…',
  'Generating strategy…',
];

export default function LoadingState({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < steps.length - 1) {
      const t = setTimeout(() => setIndex(index + 1), 700);
      return () => clearTimeout(t);
    }
    const done = setTimeout(onComplete, 850);
    return () => clearTimeout(done);
  }, [index, onComplete]);

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/30 shadow-glow">
          <Brain size={34} />
        </div>
        <h2 className="text-3xl font-bold">Analyzing Your Funnel</h2>
        <p className="mt-3 text-slate-400">The engine is reviewing your inputs and building a prioritized strategy.</p>
        <div className="mt-8 overflow-hidden rounded-full bg-white/10">
          <div className="h-3 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 transition-all duration-500" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
        </div>
        <p className="mt-5 text-lg font-medium text-blue-100">{steps[index]}</p>
      </div>
    </section>
  );
}
