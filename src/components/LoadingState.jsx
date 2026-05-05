import { useEffect, useState, useRef } from 'react';
import { Brain } from 'lucide-react';

const steps = [
  'Analyzing your funnel structure…',
  'Evaluating offer and positioning…',
  'Identifying conversion leaks…',
  'Building your strategy plan…',
];

const stepDurations = [900, 1100, 1000, 800];
const MAX_WAIT = 5000;

export default function LoadingState({ onComplete }) {
  const [displayedSteps, setDisplayedSteps] = useState([]);
  const [typingText, setTypingText] = useState('');
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let cumulative = 0;
    const totalDuration = stepDurations.reduce((a, b) => a + b, 0);
    let cancelled = false;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setProgress(100);
      onCompleteRef.current();
    };

    const runStep = (stepIndex) => {
      if (cancelled || stepIndex >= steps.length) return;

      const text = steps[stepIndex];
      const duration = stepDurations[stepIndex];
      let charIndex = 0;
      const charDelay = duration / text.length;

      const typeInterval = setInterval(() => {
        if (cancelled) { clearInterval(typeInterval); return; }
        charIndex++;
        setTypingText(text.slice(0, charIndex));
        const pct = (cumulative + (charIndex / text.length) * duration) / totalDuration * 100;
        setProgress(Math.min(pct, stepIndex === steps.length - 1 ? 97 : 100));

        if (charIndex >= text.length) {
          clearInterval(typeInterval);
          setDisplayedSteps((prev) => [...prev, text]);
          setTypingText('');

          if (stepIndex < steps.length - 1) {
            cumulative += duration;
            setTimeout(() => { if (!cancelled) runStep(stepIndex + 1); }, 200);
          } else {
            setTimeout(finish, 400);
          }
        }
      }, charDelay);
    };

    runStep(0);

    const fallback = setTimeout(finish, MAX_WAIT);

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/30 shadow-glow">
          <Brain size={34} className={typingText ? 'animate-pulse' : ''} />
        </div>
        <h2 className="text-3xl font-bold">Analyzing Your Funnel</h2>
        <p className="mt-3 text-slate-400">The engine is reviewing your inputs and building a prioritized strategy.</p>

        <div className="mt-8 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-500">{Math.round(progress)}%</p>

        <div className="mt-6 space-y-3 text-left">
          {displayedSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-3 opacity-0 animate-[fadeIn_400ms_ease-out_forwards]">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5L4.5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span className="text-slate-300">{step}</span>
            </div>
          ))}
          {typingText && (
            <div className="flex items-center gap-3 opacity-0 animate-[fadeIn_400ms_ease-out_forwards]">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20">
                <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
              </div>
              <span className="text-blue-100">{typingText}<span className="animate-pulse">|</span></span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
