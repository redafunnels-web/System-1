import { CalendarCheck } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-600/20 via-violet-600/20 to-slate-950 p-8 text-center shadow-glow sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-200">
          <CalendarCheck size={26} />
        </div>
        <h2 className="text-3xl font-bold sm:text-5xl">Want help implementing this strategy?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">I can turn this analysis into a high-converting funnel tailored to your business.</p>
        <a href="#" className="mt-7 inline-flex rounded-full bg-white px-6 py-4 font-semibold text-slate-950 transition hover:scale-[1.02]">
          Book Free Consultation
        </a>
      </div>
    </section>
  );
}
