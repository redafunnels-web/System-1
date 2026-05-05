import { useState, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import InputForm from './components/InputForm.jsx';
import LoadingState from './components/LoadingState.jsx';
import Results from './components/Results.jsx';
import { generateStrategy } from './logic/generateStrategy.js';

const LOADING_STEPS = [
  'Analyzing your funnel structure…',
  'Evaluating offer and positioning…',
  'Identifying conversion leaks…',
  'Building your strategy plan…',
];

const STEP_DELAY = 900;
const FALLBACK_MS = 5000;

export default function App() {
  const [phase, setPhase] = useState('input');
  const [strategy, setStrategy] = useState(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const addTimer = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  };

  const finishLoading = (form) => {
    clearAllTimers();
    const result = generateStrategy(form);
    setStrategy(result);
    setPhase('results');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  const handleSubmit = (form) => {
    setStrategy(null);
    setLoadingStep(0);
    setPhase('loading');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
    clearAllTimers();

    // Advance through each step
    LOADING_STEPS.forEach((_, i) => {
      if (i > 0) {
        addTimer(() => setLoadingStep(i), STEP_DELAY * i);
      }
    });

    // After last step, generate and show results
    const totalStepTime = STEP_DELAY * LOADING_STEPS.length + 400;
    addTimer(() => finishLoading(form), totalStepTime);

    // Safety fallback: force finish after 5s no matter what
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
