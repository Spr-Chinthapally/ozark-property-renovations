import { Star } from "lucide-react";

const reviews = [
  {
    name: "Marcus T.",
    role: "Landlord · 14 units, Kansas City",
    quote:
      "Tenant moved out on a Friday. Ozark had it painted, floors replaced, and re-listed by Wednesday. That's the difference between a week of vacancy and a month.",
  },
  {
    name: "Priya S.",
    role: "Real estate investor",
    quote:
      "Quote came back in under 18 hours. Every line item made sense. No upsells, no surprises — just the work I asked for, done fast.",
  },
  {
    name: "Dana L.",
    role: "Property manager, 80-unit portfolio",
    quote:
      "The daily photo updates alone saved me three site visits a week. I can actually scale my portfolio now.",
  },
];

export default function Testimonials() {
  return (
    <section data-testid="testimonials-section" className="bg-ozark-bg border-t border-ozark-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-3xl mb-14">
          <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Landlords &amp; investors</div>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
            People who rent out property <span className="italic text-ozark-gold">love predictability.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-ozark-border bg-white">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              data-testid={`testimonial-${i}`}
              className={`p-10 ${i < reviews.length - 1 ? "md:border-r border-ozark-border" : ""}`}
            >
              <div className="flex gap-0.5 text-ozark-gold">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-ozark-gold" />
                ))}
              </div>
              <p className="mt-6 font-heading text-lg leading-relaxed tracking-tight text-ozark-text">
                "{r.quote}"
              </p>
              <div className="mt-8 pt-6 border-t border-ozark-border">
                <div className="font-semibold text-sm text-ozark-text">{r.name}</div>
                <div className="text-xs text-ozark-text-muted">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
