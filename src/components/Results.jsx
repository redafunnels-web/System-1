import { useState } from 'react';
import { Trophy, TriangleAlert as AlertTriangle, Clock as Unlock, Shield } from 'lucide-react';
import ResultCard from './ResultCard.jsx';
import EmailGate from './EmailGate.jsx';
import CTASection from './CTASection.jsx';

export default function Results({ strategy }) {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [skippedGate, setSkippedGate] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const fullUnlocked = emailSubmitted;

  const openGate = () => {
    setSkippedGate(false);
    setShowGate(true);
  };

  const confidenceColor = strategy.confidenceLevel === 'High'
    ? 'text-emerald-400 bg-emerald-500/15 ring-emerald-400/30'
    : strategy.confidenceLevel === 'Medium-High'
      ? 'text-blue-300 bg-blue-500/15 ring-blue-400/30'
      : 'text-amber-300 bg-amber-500/15 ring-amber-400/30';

  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Powered by FunnelAI</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">{strategy.contextTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">{strategy.scoreSummary}</p>

          <div className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 ring-1 ${confidenceColor}`}>
            <Shield size={16} />
            <span className="text-sm font-semibold">Confidence Level: {strategy.confidenceLevel}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[.82fr_1.18fr]">
          <div className="glass-card rounded-[2rem] p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/30">
                <Trophy size={26} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-300">Funnel Score</p>
                <div className="mt-2 text-6xl font-extrabold gradient-text">{strategy.score}<span className="text-2xl text-slate-400">/100</span></div>
              </div>
            </div>
            <p className="mt-5 leading-7 text-slate-300">{strategy.scoreSummary}</p>
            <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-500/10 p-4">
              <div className="flex items-center gap-2 text-red-200"><AlertTriangle size={18} /><span className="font-semibold">Top priority</span></div>
              <p className="mt-2 text-slate-300">Fix the biggest conversion block before adding more traffic.</p>
            </div>
          </div>

          <div className="space-y-5">
            <ResultCard index="01" label="Top Priority Issue" title={strategy.topIssue} accent="blue">
              This is the main issue to fix first because it has the biggest impact on conversion.
            </ResultCard>
            <ResultCard index="02" label="Why This Happens" title="Root Cause Analysis" accent="cyan">
              {strategy.cause}
            </ResultCard>
          </div>
        </div>

        <div className="relative mt-6">
          {!fullUnlocked && (
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[2rem] bg-gradient-to-b from-transparent via-slate-950/60 to-slate-950 backdrop-blur-[2px]" />
          )}
          <div className={`${!fullUnlocked ? 'max-h-[420px] overflow-hidden opacity-70 blur-[1px]' : ''} grid gap-5 lg:grid-cols-3`}>
            <ResultCard index="03" label="What To Fix" title="Action Plan" accent="violet">
              <ul className="list-disc space-y-2 pl-5">
                {strategy.fixes.map((fix) => <li key={fix}>{fix}</li>)}
              </ul>
            </ResultCard>
            <ResultCard index="04" label="Expected Impact" title="Business Outcome" accent="emerald">
              {strategy.impact}
            </ResultCard>
            <ResultCard index="05" label="Additional Improvements" title="Secondary Fixes" accent="blue">
              <div className="space-y-4">
                {strategy.additional.map((item) => (
                  <div key={item.title} className="rounded-2xl bg-white/5 p-4">
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.insight}</p>
                    <p className="mt-2 text-sm text-blue-200">Action: {item.action}</p>
                  </div>
                ))}
              </div>
            </ResultCard>
          </div>
          {!fullUnlocked && (
            <div className="relative z-20 -mt-20 flex justify-center">
              <button onClick={openGate} className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:scale-[1.02]">
                <Unlock className="mr-2" size={18} /> Unlock Full Results
              </button>
            </div>
          )}
        </div>

        {fullUnlocked && <CTASection />}
      </div>

      {showGate && (
        <EmailGate
          onSubmit={() => { setEmailSubmitted(true); setShowGate(false); }}
          onSkip={() => { setSkippedGate(true); setShowGate(false); }}
        />
      )}
    </section>
  );
}
