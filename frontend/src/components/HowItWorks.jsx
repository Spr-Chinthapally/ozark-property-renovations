import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Submit photos or request a quote",
    body: "Fill out a short form. Drop in photos of the rooms. We review it the same day.",
  },
  {
    n: "02",
    title: "Get an itemized estimate within 24 hours",
    body: "Clear pricing by line item. Timeline confirmed. Questions answered by a real human.",
  },
  {
    n: "03",
    title: "Schedule and complete work fast",
    body: "We dispatch the right crew, send daily photo updates, and hand it back rental-ready.",
  },
];

export default function HowItWorks() {
  return (
    <section data-testid="how-it-works" className="bg-ozark-green text-white relative overflow-hidden noise-overlay">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 relative">
        <div className="grid md:grid-cols-12 gap-8 items-end mb-16">
          <div className="md:col-span-8">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-gold">How It Works</div>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
              A three-step system, <span className="italic text-ozark-gold">not a sales dance.</span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-t border-white/15">
          {steps.map((s, i) => (
            <div
              key={s.n}
              data-testid={`step-${s.n}`}
              className={`py-10 md:py-14 md:px-10 pr-0 md:border-r border-white/15 ${i === steps.length - 1 ? "md:border-r-0" : ""}`}
            >
              <div className="font-heading text-7xl font-bold tracking-tight text-ozark-gold">{s.n}</div>
              <h3 className="mt-6 font-heading text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-white/80 leading-relaxed max-w-xs">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link
            to="/contact"
            data-testid="how-it-works-cta"
            className="inline-flex items-center gap-2 bg-ozark-gold text-ozark-text px-8 py-4 font-medium hover:bg-white transition-colors"
          >
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="text-sm text-white/70">We respond within 24 hours — guaranteed.</div>
        </div>
      </div>
    </section>
  );
}
