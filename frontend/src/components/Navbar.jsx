import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/work-with-us", label: "Work With Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-testid="site-navbar"
      className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-ozark-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link to="/" data-testid="navbar-logo" className="flex items-center gap-3 group">
          <span className="w-9 h-9 flex items-center justify-center bg-ozark-green text-ozark-gold font-heading font-bold">
            O
          </span>
          <div className="leading-tight">
            <div className="font-heading font-bold text-base tracking-tight text-ozark-text">Ozark</div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-ozark-text-secondary">Property Renovations</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-ozark-green" : "text-ozark-text-secondary hover:text-ozark-green"
                }`
              }
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+15551234567"
            data-testid="navbar-call-button"
            className="flex items-center gap-2 text-sm font-medium text-ozark-text hover:text-ozark-green transition-colors"
          >
            <Phone className="w-4 h-4" /> (555) 123-4567
          </a>
          <Link
            to="/contact"
            data-testid="navbar-quote-button"
            className="bg-ozark-green text-white hover:bg-ozark-green-hover transition-colors px-6 py-3 text-sm font-medium"
          >
            Get Free Quote
          </Link>
        </div>

        <button
          data-testid="navbar-mobile-toggle"
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ozark-border bg-white" data-testid="navbar-mobile-menu">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `py-2 text-base font-medium ${isActive ? "text-ozark-green" : "text-ozark-text"}`
                }
                end={l.to === "/"}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              data-testid="mobile-nav-quote-button"
              className="bg-ozark-green text-white px-6 py-3 text-sm font-medium text-center mt-2"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
