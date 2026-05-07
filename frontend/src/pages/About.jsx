import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const values = [
  {
    t: "Speed is our product",
    b: "Every vacant day is lost rent. Our operation is designed to compress the renovation timeline without compromising quality.",
  },
  {
    t: "Transparent by default",
    b: "Itemized quotes. Fixed timelines. Daily photo updates. You know what you're paying for and when it'll be done.",
  },
  {
    t: "Built for scale",
    b: "From single rentals to 80-unit portfolios — our systems keep pace. One point of contact, predictable output.",
  },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="bg-ozark-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">About</div>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              We run renovation <span className="italic text-ozark-gold">like a system,</span> not a trade.
            </h1>
            <p className="mt-6 text-lg text-ozark-text-secondary max-w-2xl leading-relaxed">
              Ozark Property Renovations exists because landlords and investors were tired of the same story: contractors who went silent, quotes that doubled mid-project, and turnovers that dragged out for weeks.
            </p>
            <p className="mt-4 text-lg text-ozark-text-secondary max-w-2xl leading-relaxed">
              We built a different kind of renovation company — one where pricing is itemized up front, timelines are committed to in writing, and every project is documented with daily photo updates. Same quality. Radically different experience.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1388944/floor-flooring-hand-man-1388944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                alt="Contractor installing hardwood floor"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid md:grid-cols-3 gap-0 border-l border-t border-ozark-border">
            {values.map((v) => (
              <div key={v.t} className="p-10 border-r border-b border-ozark-border">
                <h3 className="font-heading text-2xl font-semibold tracking-tight">{v.t}</h3>
                <p className="mt-4 text-ozark-text-secondary leading-relaxed">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ozark-green text-white noise-overlay">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-4 gap-8">
          {[
            { v: "200+", l: "Properties renovated" },
            { v: "3.2", l: "Average days per turnover" },
            { v: "24h", l: "Quote response time" },
            { v: "4.9/5", l: "Client rating" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-heading text-5xl font-bold tracking-tight text-ozark-gold">{s.v}</div>
              <div className="mt-2 text-sm text-white/80">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight">Ready to reclaim your vacancy weeks?</h2>
          <Link
            to="/contact"
            data-testid="about-cta"
            className="mt-8 inline-flex items-center gap-2 bg-ozark-green text-white px-8 py-4 font-medium hover:bg-ozark-green-hover transition-colors"
          >
            Get Your Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
