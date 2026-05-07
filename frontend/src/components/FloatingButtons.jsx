import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";

export default function FloatingButtons() {
  const [open, setOpen] = useState(false);
  const waNumber = "15551234567";
  const message = encodeURIComponent("Hi Ozark — I'd like to get a quote for my property.");

  return (
    <>
      {/* Sticky Call Now (mobile) */}
      <a
        href="tel:+15551234567"
        data-testid="sticky-call-button"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ozark-green text-white py-4 flex items-center justify-center gap-2 font-medium shadow-[0_-6px_20px_rgba(0,0,0,0.08)]"
      >
        <Phone className="w-5 h-5" /> Call Now — (555) 123-4567
      </a>

      {/* Floating chat button */}
      <div className="fixed bottom-20 md:bottom-8 right-6 z-40 flex flex-col items-end gap-3">
        {open && (
          <div
            data-testid="chat-popover"
            className="bg-white border border-ozark-border shadow-2xl w-[300px] p-6 animate-fade-up"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-ozark-green font-semibold">Chat with us</div>
                <div className="font-heading text-lg font-semibold mt-1">We reply within 1 hour</div>
              </div>
              <button onClick={() => setOpen(false)} data-testid="chat-close-button" aria-label="Close">
                <X className="w-4 h-4 text-ozark-text-secondary" />
              </button>
            </div>
            <p className="text-sm text-ozark-text-secondary mb-5 leading-relaxed">
              Get fast answers about pricing, turnaround, and availability. Our team is ready to help.
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="chat-whatsapp-link"
              className="block w-full bg-ozark-green text-white text-center py-3 text-sm font-medium hover:bg-ozark-green-hover transition-colors"
            >
              Open WhatsApp
            </a>
            <a
              href="tel:+15551234567"
              data-testid="chat-call-link"
              className="block w-full border border-ozark-green text-ozark-green text-center py-3 text-sm font-medium mt-2 hover:bg-ozark-green hover:text-white transition-colors"
            >
              Call Us Instead
            </a>
          </div>
        )}
        <button
          onClick={() => setOpen(!open)}
          data-testid="chat-toggle-button"
          className="w-14 h-14 bg-ozark-gold text-ozark-text flex items-center justify-center shadow-xl hover:bg-ozark-gold-hover hover:text-white transition-all hover:scale-105"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </>
  );
}
