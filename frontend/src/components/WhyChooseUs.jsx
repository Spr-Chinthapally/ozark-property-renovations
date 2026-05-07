import { Zap, DollarSign, ShieldCheck, Camera } from "lucide-react";

const items = [
  {
    icon: Zap,
    title: "Fast Turnaround",
    body: "Most rentals back on market in 3–5 days, not 3–5 weeks. We schedule in parallel, not sequence.",
    stat: "3–5 days",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    body: "Clear, itemized quotes in 24 hours. No vague bids, no surprise charges at the end.",
    stat: "24hr quotes",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Contractors",
    body: "Every crew background-checked, insured, and accountable to our delivery standards.",
    stat: "100% vetted",
  },
  {
    icon: Camera,
    title: "Photo Updates",
    body: "Daily progress photos sent to your phone. You stay informed without stepping on site.",
    stat: "Daily",
  },
];

export default function WhyChooseUs() {
  return (
    <section data-testid="why-choose-us" className="bg-ozark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Why Ozark</div>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ozark-text">
            Built for landlords who measure time <span className="italic text-ozark-gold">in vacancy days.</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-ozark-border">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                data-testid={`why-item-${it.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="p-8 border-r border-b border-ozark-border bg-white hover:bg-ozark-green group transition-colors duration-300"
              >
                <Icon className="w-8 h-8 text-ozark-green group-hover:text-ozark-gold transition-colors" />
                <div className="mt-8 font-heading text-3xl font-bold tracking-tight text-ozark-text group-hover:text-white transition-colors">
                  {it.stat}
                </div>
                <div className="mt-1 text-sm font-semibold text-ozark-text group-hover:text-ozark-gold transition-colors">{it.title}</div>
                <p className="mt-3 text-sm text-ozark-text-secondary leading-relaxed group-hover:text-white/85 transition-colors">
                  {it.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
