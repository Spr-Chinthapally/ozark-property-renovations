import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-ozark-green text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-10 flex items-center justify-center bg-ozark-gold text-ozark-green font-heading font-bold text-lg">O</span>
            <div>
              <div className="font-heading font-bold text-lg">Ozark</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-white/70">Property Renovations</div>
            </div>
          </div>
          <p className="text-white/80 max-w-md text-sm leading-relaxed">
            A system-driven renovation company focused on speed, transparency, and rental-ready results for landlords and investors across the United States.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <a href="tel:+15551234567" className="flex items-center gap-2 text-white/90 hover:text-ozark-gold transition-colors" data-testid="footer-phone">
              <Phone className="w-4 h-4" /> (555) 123-4567
            </a>
            <a href="mailto:hello@ozarkrenovations.com" className="flex items-center gap-2 text-white/90 hover:text-ozark-gold transition-colors" data-testid="footer-email">
              <Mail className="w-4 h-4" /> hello@ozarkrenovations.com
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm tracking-[0.2em] uppercase text-ozark-gold mb-6">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="text-white/80 hover:text-ozark-gold transition-colors" data-testid="footer-link-home">Home</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-ozark-gold transition-colors" data-testid="footer-link-services">Services</Link></li>
            <li><Link to="/about" className="text-white/80 hover:text-ozark-gold transition-colors" data-testid="footer-link-about">About</Link></li>
            <li><Link to="/work-with-us" className="text-white/80 hover:text-ozark-gold transition-colors" data-testid="footer-link-work">Work With Us</Link></li>
            <li><Link to="/contact" className="text-white/80 hover:text-ozark-gold transition-colors" data-testid="footer-link-contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm tracking-[0.2em] uppercase text-ozark-gold mb-6">Services</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li>Interior Painting</li>
            <li>Flooring Installation</li>
            <li>Drywall Repair</li>
            <li>Bathroom Refresh</li>
            <li>Rental Turnover Package</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between text-xs text-white/60 gap-3">
          <div className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Serving the United States</div>
          <div>&copy; {new Date().getFullYear()} Ozark Property Renovations. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
