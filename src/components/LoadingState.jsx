import { useEffect, useState, useRef } from 'react';
import { Brain } from 'lucide-react';

const steps = [
  'Analyzing your funnel structure…',
  'Evaluating offer and positioning…',
  'Identifying conversion leaks…',
  'Building your strategy plan…',
];

const stepDurations = [900, 1100, 1000, 800];

export default function LoadingState({ onComplete }) {
  const [activeStep, setActiveStep] = useState(0);
  const [displayedSteps, setDisplayedSteps] = useState([]);
  const [typingText, setTypingText] = useState('');
  const [progress, setProgress] = useState(0);
  const isTypingRef = useRef(false);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    let cumulative = 0;

    const runStep = (stepIndex) => {
      if (cancelledRef.current || stepIndex >= steps.length) return;

      const text = steps[stepIndex];
      const duration = stepDurations[stepIndex];
      isTypingRef.current = true;

      let charIndex = 0;
      const charDelay = duration / text.length;

      const typeInterval = setInterval(() => {
        if (cancelledRef.current) { clearInterval(typeInterval); return; }
        charIndex++;
        setTypingText(text.slice(0, charIndex));
        const baseProgress = (cumulative + (charIndex / text.length) * duration) / totalDuration * 100;
        setProgress(Math.min(baseProgress, stepIndex === steps.length - 1 ? 97 : 100));

        if (charIndex >= text.length) {
          clearInterval(typeInterval);
          isTypingRef.current = false;
          setDisplayedSteps((prev) => [...prev, text]);
          setTypingText('');

          if (stepIndex < steps.length - 1) {
            setTimeout(() => {
              if (!cancelledRef.current) {
                cumulative += duration;
                setActiveStep(stepIndex + 1);
              }
            }, 200);
          } else {
            setProgress(100);
            setTimeout(() => { if (!cancelledRef.current) onComplete(); }, 400);
          }
        }
      }, charDelay);
    };

    const totalDuration = stepDurations.reduce((a, b) => a + b, 0);
    setActiveStep(0);
    runStep(0);

    return () => { cancelledRef.current = true; };
  }, [onComplete]);

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/30 shadow-glow">
          <Brain size={34} className={isTypingRef.current ? 'animate-pulse' : ''} />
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
