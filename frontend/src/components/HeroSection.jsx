import { Link } from "react-router-dom";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section data-testid="hero-section" className="relative bg-ozark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-20 md:pt-20 md:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-ozark-green-light border border-ozark-green/20">
            <span className="w-1.5 h-1.5 rounded-full bg-ozark-green animate-pulse"></span>
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Now accepting new projects</span>
          </div>
          <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-ozark-text">
            Fast & Reliable <span className="text-ozark-green">Property Renovations</span>
            <span className="block mt-2">Rental Ready in <span className="italic text-ozark-gold">Days</span>, Not Weeks.</span>
          </h1>
          <p className="mt-6 text-lg text-ozark-text-secondary max-w-xl leading-relaxed">
            Painting, flooring, and property upgrades for landlords, homeowners, and real estate investors.
            Quick turnaround. Transparent pricing. Real results.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              data-testid="hero-quote-button"
              className="group inline-flex items-center justify-center gap-2 bg-ozark-green text-white px-8 py-4 font-medium hover:bg-ozark-green-hover transition-all"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+15551234567"
              data-testid="hero-call-button"
              className="inline-flex items-center justify-center gap-2 border border-ozark-text text-ozark-text px-8 py-4 font-medium hover:bg-ozark-text hover:text-white transition-all"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ozark-text-secondary">
            {["3–5 day turnaround", "Transparent pricing", "Photo updates"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-ozark-green" /> {t}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up stagger-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/31737861/pexels-photo-31737861.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
              alt="Elegant modern luxury home facade"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-[260px] bg-white border border-ozark-border shadow-xl p-6">
              <div className="text-[10px] tracking-[0.25em] uppercase text-ozark-green font-semibold">Average Turnaround</div>
              <div className="font-heading text-4xl font-bold mt-2">3.2 days</div>
              <div className="text-xs text-ozark-text-secondary mt-1">Across 200+ rental turnovers</div>
            </div>
            <div className="absolute top-4 left-4 md:top-4 md:right-4 md:left-auto bg-ozark-gold text-ozark-text px-4 py-2 inline-block">
              <div className="text-[10px] tracking-[0.25em] uppercase font-semibold">Licensed &amp; Insured</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="border-y border-ozark-border bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-wrap items-center justify-between gap-6">
          {[
            "200+ Properties Renovated",
            "Insured Contractors",
            "24-Hour Quote Response",
            "No Surprise Fees",
            "Serving Investors Nationwide",
          ].map((t) => (
            <div key={t} className="text-xs tracking-[0.2em] uppercase font-semibold text-ozark-text-secondary">
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
