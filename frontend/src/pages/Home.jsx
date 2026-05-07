import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import QuoteForm from "@/components/QuoteForm";
import ContractorForm from "@/components/ContractorForm";

export default function Home() {
  return (
    <div data-testid="home-page">
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <BeforeAfterGallery />
      <HowItWorks />
      <Testimonials />

      {/* Quote CTA Section */}
      <section id="quote" data-testid="quote-section" className="bg-white border-t border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Get A Quote</div>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ozark-text">
              Send us photos. <span className="italic text-ozark-gold">Get a number.</span>
            </h2>
            <p className="mt-5 text-ozark-text-secondary leading-relaxed">
              No site visits required to get started. Share your property details and a few photos — we'll respond with an itemized estimate within 24 hours.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-ozark-text-secondary">
              <li>• Itemized pricing, not vague bids</li>
              <li>• Timeline committed up front</li>
              <li>• No obligation to move forward</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Contractor Signup */}
      <section id="contractor" data-testid="contractor-section" className="bg-ozark-bg border-t border-ozark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8961296/pexels-photo-8961296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                alt="Contractors reviewing blueprints"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { k: "Steady", v: "Work" },
                { k: "Flexible", v: "Projects" },
                { k: "Paid", v: "On Time" },
              ].map((i) => (
                <div key={i.k} className="border border-ozark-border bg-white p-4 text-center">
                  <div className="font-heading text-lg font-semibold text-ozark-green">{i.k}</div>
                  <div className="text-xs text-ozark-text-secondary">{i.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ContractorForm />
          </div>
        </div>
      </section>
    </div>
  );
}
