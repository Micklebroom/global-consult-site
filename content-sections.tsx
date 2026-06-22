import { caseStudies, faqItems, reviews } from "@/lib/site-content";

export function SectionCases() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-2xl font-semibold text-cyan-200">Кейсы</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {caseStudies.map((item) => (
          <article key={item.title} className="rounded-xl bg-slate-900/70 p-3">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{item.result}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SectionReviews() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-2xl font-semibold text-cyan-200">Отзиви</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {reviews.map((item) => (
          <blockquote key={item.author} className="rounded-xl bg-slate-900/70 p-3">
            <p className="text-sm text-slate-200">“{item.quote}”</p>
            <footer className="mt-2 text-xs text-slate-400">— {item.author}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function SectionFaq() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-2xl font-semibold text-cyan-200">FAQ</h2>
      <div className="mt-3 space-y-2">
        {faqItems.map((item) => (
          <details key={item.q} className="rounded-xl bg-slate-900/70 p-3">
            <summary className="cursor-pointer font-medium">{item.q}</summary>
            <p className="mt-2 text-sm text-slate-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
