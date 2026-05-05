import { useState } from 'react';
import { Lock } from 'lucide-react';
import { validateEmail } from '../logic/validation.js';

export default function EmailGate({ onSubmit, onSkip }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    onSubmit(email);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-5 backdrop-blur-sm">
      <form onSubmit={submit} className="glass-card w-full max-w-md rounded-[2rem] p-6 text-center shadow-2xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-200 ring-1 ring-violet-400/30">
          <Lock size={24} />
        </div>
        <h3 className="text-2xl font-bold">Unlock Your Full Funnel Strategy</h3>
        <p className="mt-3 text-slate-400">Get deeper insights, additional improvements, and the complete action plan.</p>
        <input
          className={`input-field mt-5 ${error ? 'border-red-400/70' : ''}`}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError(''); }}
        />
        {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
        <button className="mt-4 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 font-semibold text-white shadow-glow transition hover:scale-[1.01]">
          Get My Strategy
        </button>
        <button type="button" onClick={onSkip} className="mt-3 text-sm text-slate-400 transition hover:text-white">
          Skip for now
        </button>
      </form>
    </div>
  );
}
