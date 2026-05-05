import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { validateForm } from '../logic/validation.js';

const initial = { niche: '', offer: '', audience: '', price: '' };

export default function InputForm({ onSubmit }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const submit = (e) => {
    e.preventDefault();
    const result = validateForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    onSubmit(form);
  };

  const fields = [
    { name: 'niche', label: 'Business / Niche', helper: 'Describe your business (e.g. Fitness coaching, SaaS, agency)' },
    { name: 'offer', label: 'Offer', helper: 'What are you selling?' },
    { name: 'audience', label: 'Target Audience', helper: 'Who is your target customer?' },
    { name: 'price', label: 'Price', helper: 'Optional (e.g. $500, $1000/month)' },
  ];

  return (
    <section id="strategy" className="px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Funnel Strategy Engine</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Run your funnel analysis</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">Enter your business details and get a strategy that focuses on the highest-impact conversion gaps.</p>
        </div>
        <form onSubmit={submit} className="glass-card rounded-[2rem] p-5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <label className="text-sm font-semibold text-slate-200">{field.label}</label>
                <input
                  className={`input-field ${errors[field.name] ? 'border-red-400/70' : ''}`}
                  value={form[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                  placeholder={field.helper}
                />
                <p className={errors[field.name] ? 'text-sm text-red-300' : 'text-xs text-slate-500'}>{errors[field.name] || field.helper}</p>
              </div>
            ))}
          </div>
          <button className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:scale-[1.01] sm:w-auto">
            Generate My Strategy <ArrowRight className="ml-2" size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
