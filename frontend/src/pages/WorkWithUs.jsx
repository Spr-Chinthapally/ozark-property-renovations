import ContractorForm from "@/components/ContractorForm";
import { CheckCircle2 } from "lucide-react";

const perks = [
  {
    t: "Steady project pipeline",
    b: "We handle client acquisition. You show up, do great work, and get paid. No hunting for the next job.",
  },
  {
    t: "Flexible scheduling",
    b: "Take on what you can handle. Single jobs, weekly availability, or full-time — we match you to the right projects.",
  },
  {
    t: "Paid on time, every time",
    b: "Clear scope, clear rates, fast payment on completion. No chasing invoices.",
  },
  {
    t: "Premium clientele",
    b: "Mostly landlords and investors with multi-unit portfolios — repeat customers, not one-offs.",
  },
];

export default function WorkWithUs() {
  return (
    <div data-testid="work-with-us-page">
      <section className="bg-ozark-green text-white noise-overlay">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-gold">Contractors &amp; Handymen</div>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Good trade work deserves <span className="italic text-ozark-gold">steady pay</span>.
            </h1>
            <p className="mt-6 text-lg text-white/85 max-w-2xl leading-relaxed">
              Ozark is always looking for reliable painters, flooring installers, drywall specialists, and handymen.
              Bring the skill — we bring the pipeline.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight">
              What you get working with us.
            </h2>
            <div className="mt-10 space-y-6">
              {perks.map((p) => (
                <div key={p.t} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-ozark-green shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">{p.t}</div>
                    <p className="text-ozark-text-secondary mt-1 leading-relaxed">{p.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContractorForm />
          </div>
        </div>
      </section>
    </div>
  );
}
