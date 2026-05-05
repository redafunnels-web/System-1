import { useCallback, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import InputForm from './components/InputForm.jsx';
import LoadingState from './components/LoadingState.jsx';
import Results from './components/Results.jsx';
import { generateStrategy } from './logic/generateStrategy.js';

export default function App() {
  const [phase, setPhase] = useState('input');
  const [pendingForm, setPendingForm] = useState(null);
  const [strategy, setStrategy] = useState(null);

  const handleSubmit = (form) => {
    setPendingForm(form);
    setPhase('loading');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  const completeLoading = useCallback(() => {
    const result = generateStrategy(pendingForm);
    setStrategy(result);
    setPhase('results');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  }, [pendingForm]);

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
      {phase === 'loading' && <LoadingState onComplete={completeLoading} />}
      {phase === 'results' && strategy && <Results strategy={strategy} />}
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">Powered by FunnelAI</footer>
    </div>
  );
}
