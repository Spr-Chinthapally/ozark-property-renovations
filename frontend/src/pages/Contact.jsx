import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div data-testid="contact-page">
      <section className="bg-ozark-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Contact</div>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Let's get your <span className="italic text-ozark-gold">property back on market.</span>
            </h1>
            <p className="mt-5 text-ozark-text-secondary leading-relaxed max-w-lg">
              Submit the form or reach us directly. You'll hear back within 24 hours — often much sooner.
            </p>

            <div className="mt-10 space-y-6">
              <ContactRow
                icon={Phone}
                label="Call"
                value="(555) 123-4567"
                href="tel:+15551234567"
                testId="contact-phone"
              />
              <ContactRow
                icon={Mail}
                label="Email"
                value="hello@ozarkrenovations.com"
                href="mailto:hello@ozarkrenovations.com"
                testId="contact-email"
              />
              <ContactRow icon={MapPin} label="Service Area" value="Serving the United States" />
              <ContactRow icon={Clock} label="Response Time" value="Within 24 hours, Mon–Sat" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href, testId }) {
  const Content = (
    <>
      <div className="w-10 h-10 flex items-center justify-center bg-ozark-green-light border border-ozark-green/20 shrink-0">
        <Icon className="w-5 h-5 text-ozark-green" />
      </div>
      <div>
        <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-text-secondary">{label}</div>
        <div className="mt-1 font-medium text-ozark-text">{value}</div>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        data-testid={testId}
        className="flex items-start gap-4 group hover:opacity-80 transition-opacity"
      >
        {Content}
      </a>
    );
  }
  return <div className="flex items-start gap-4">{Content}</div>;
}
