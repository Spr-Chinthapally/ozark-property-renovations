import { Link } from "react-router-dom";
import { PaintRoller, Layers, Hammer, Bath, Package, ArrowUpRight } from "lucide-react";

const services = [
  {
    key: "painting",
    title: "Interior Painting",
    description: "Fresh, clean finishes. Neutral tones that rent fast. Full-unit coverage in 2–3 days.",
    price: "from $399 / room",
    icon: PaintRoller,
    size: "md:col-span-2 md:row-span-2",
    imgClass: "h-80",
    image: "https://images.pexels.com/photos/5493662/pexels-photo-5493662.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    key: "flooring",
    title: "Flooring Installation",
    description: "LVP & laminate. Durable, waterproof, tenant-proof.",
    price: "from $2.49 / sq ft",
    icon: Layers,
  },
  {
    key: "drywall",
    title: "Drywall Repair",
    description: "Holes, dings, and cracks patched and painted to match.",
    price: "from $149 / patch",
    icon: Hammer,
  },
  {
    key: "bathroom",
    title: "Bathroom Refresh",
    description: "Vanity swaps, re-caulking, fixture updates. Modern look, modest budget.",
    price: "from $1,200",
    icon: Bath,
  },
  {
    key: "turnover",
    title: "Rental Turnover Package",
    description: "Paint + floors + clean + fixes — one price, one crew, one week.",
    price: "from $3,500",
    icon: Package,
    size: "md:col-span-2",
  },
];

export default function ServicesSection({ compact = false }) {
  return (
    <section data-testid="services-section" className="bg-white border-t border-ozark-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-12 gap-8 items-end mb-14">
          <div className="md:col-span-7">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">What We Do</div>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ozark-text">
              Five services. <span className="italic text-ozark-gold">One clear system.</span>
            </h2>
          </div>
          <div className="md:col-span-5 text-ozark-text-secondary text-base leading-relaxed">
            Every service is priced up front, scheduled in days, and delivered by vetted crews. No guesswork, no runaround.
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.key}
                data-testid={`service-card-${s.key}`}
                className={`group relative bg-ozark-bg border border-ozark-border p-8 flex flex-col justify-between h-full hover:border-ozark-green transition-all hover:-translate-y-1 duration-300 overflow-hidden ${s.size || ""}`}
              >
                {s.image && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-ozark-green/80" />
                  </div>
                )}
                <div className="relative z-10">
                  <div className="flex items-start justify-between">
                    <Icon className="w-7 h-7 text-ozark-green group-hover:text-ozark-gold transition-colors" />
                    <ArrowUpRight className="w-5 h-5 text-ozark-text-muted group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight group-hover:text-white transition-colors">{s.title}</h3>
                  <p className="mt-2 text-sm text-ozark-text-secondary leading-relaxed group-hover:text-white/85 transition-colors max-w-xs">
                    {s.description}
                  </p>
                </div>
                <div className="relative z-10 mt-6 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] uppercase font-semibold text-ozark-green group-hover:text-ozark-gold transition-colors">
                    {s.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {!compact && (
          <div className="mt-12 flex justify-center">
            <Link
              to="/services"
              data-testid="services-see-all-button"
              className="inline-flex items-center gap-2 text-sm font-medium text-ozark-green hover:text-ozark-gold-hover transition-colors"
            >
              See how our system works <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
