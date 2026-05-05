import { useState, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import InputForm from './components/InputForm.jsx';
import LoadingState from './components/LoadingState.jsx';
import Results from './components/Results.jsx';
import { generateStrategy } from './logic/generateStrategy.js';

const LOADING_STEPS = [
  'Analyzing your funnel…',
  'Detecting issues…',
  'Building your strategy…',
];

const STEP_DELAY = 900;
const FALLBACK_MS = 4000;

export default function App() {
  const [phase, setPhase] = useState('input');
  const [strategy, setStrategy] = useState(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const timersRef = useRef([]);
  const finishedRef = useRef(false);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const addTimer = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  };

  const finishLoading = (form) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    const result = generateStrategy(form);
    setStrategy(result);
    setPhase('results');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  const handleSubmit = (form) => {
    finishedRef.current = false;
    clearAllTimers();
    setStrategy(null);
    setLoadingStep(0);
    setPhase('loading');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);

    // Step 1: advance through each loading step every 900ms
    LOADING_STEPS.forEach((_, i) => {
      if (i > 0) {
        addTimer(() => setLoadingStep(i), STEP_DELAY * i);
      }
    });

    // Step 2: after last step, generate strategy and show results
    const finishTime = STEP_DELAY * (LOADING_STEPS.length - 1) + 500;
    addTimer(() => finishLoading(form), finishTime);

    // Step 3: safety fallback — force finish after 4 seconds
    addTimer(() => finishLoading(form), FALLBACK_MS);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_34%),radial-gradient(circle_at_top_right,rgba(139,92,246,0.16),transparent_30%)]" />
      <Navbar />
      {phase === 'input' && (
        <>
          <Hero />
          <InputForm onSubmit={handleSubmit} />
        </>
      )}
      {phase === 'loading' && <LoadingState currentStep={loadingStep} totalSteps={LOADING_STEPS.length} />}
      {phase === 'results' && strategy && <Results strategy={strategy} />}
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">Powered by FunnelAI</footer>
    </div>
  );
}
