import { Link } from "react-router-dom";
import ServicesSection from "@/components/ServicesSection";
import HowItWorks from "@/components/HowItWorks";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const details = [
  {
    title: "Interior Painting",
    body: "Walls, trim, doors, ceilings. Neutral palettes that help units rent fast. Low-VOC paints. Most 2-bedroom units completed in 2–3 days.",
    includes: ["Drywall prep & patching", "Primer + 2 coats", "Trim, doors & ceilings", "Final walk-through"],
    starting: "$399 / room",
  },
  {
    title: "Flooring Installation (LVP / Laminate)",
    body: "Durable, waterproof luxury vinyl plank and laminate installed over subfloor. Great for rentals — tough on wear, easy to clean.",
    includes: ["Subfloor prep", "Material delivery", "LVP / laminate install", "Baseboards & trim"],
    starting: "$2.49 / sq ft",
  },
  {
    title: "Drywall Repair",
    body: "Holes, cracks, water damage patched and painted to match. Done right so it disappears.",
    includes: ["Patch & level", "Texture match", "Prime & paint"],
    starting: "$149 / patch",
  },
  {
    title: "Bathroom Refresh",
    body: "A modern feel without a full gut. Vanity swaps, fixture updates, re-caulking, and paint.",
    includes: ["Vanity & faucet", "Toilet + seat", "Re-caulk & grout", "Paint & trim"],
    starting: "$1,200",
  },
  {
    title: "Rental Turnover Package",
    body: "Our signature service. Paint, floors, patches, deep clean, and fixture checks — one coordinated crew, one fixed timeline.",
    includes: ["Interior paint", "LVP flooring", "Drywall patches", "Deep cleaning", "Photo-ready staging"],
    starting: "$3,500",
  },
];

export default function Services() {
  return (
    <div data-testid="services-page">
      {/* Page Header */}
      <section className="bg-ozark-bg border-b border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Services</div>
          <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Priced up front. <span className="italic text-ozark-gold">Delivered on schedule.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ozark-text-secondary">
            Five core renovation services — each with clear deliverables, transparent pricing, and fast turnaround built for rental and investment properties.
          </p>
        </div>
      </section>

      <ServicesSection compact />

      {/* Detailed Service List */}
      <section className="bg-ozark-bg border-t border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="space-y-16">
            {details.map((d, i) => (
              <div
                key={d.title}
                data-testid={`service-detail-${i}`}
                className="grid md:grid-cols-12 gap-8 md:gap-12 border-t border-ozark-border pt-12"
              >
                <div className="md:col-span-4">
                  <div className="font-heading text-6xl font-bold text-ozark-gold tracking-tight">
                    0{i + 1}
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight">{d.title}</h3>
                  <div className="mt-2 text-sm font-semibold text-ozark-green tracking-[0.15em] uppercase">
                    Starting {d.starting}
                  </div>
                </div>
                <div className="md:col-span-5 text-ozark-text-secondary leading-relaxed">
                  {d.body}
                </div>
                <div className="md:col-span-3">
                  <div className="text-xs tracking-[0.2em] uppercase font-semibold text-ozark-text-secondary mb-3">
                    Includes
                  </div>
                  <ul className="space-y-2 text-sm">
                    {d.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-ozark-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              to="/contact"
              data-testid="services-page-cta"
              className="inline-flex items-center gap-2 bg-ozark-green text-white px-8 py-4 font-medium hover:bg-ozark-green-hover transition-colors"
            >
              Request Your Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-sm text-ozark-text-secondary">24-hour turnaround on every estimate.</span>
          </div>
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}
