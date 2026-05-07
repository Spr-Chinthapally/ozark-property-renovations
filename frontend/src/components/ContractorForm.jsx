import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const TRADES = [
  "Painter",
  "Flooring Installer",
  "Drywall Specialist",
  "Plumber",
  "Electrician",
  "General Handyman",
  "General Contractor",
  "Other",
];

export default function ContractorForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    trade: TRADES[0],
    experience_years: 1,
    location: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.location) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contractors`, {
        ...form,
        experience_years: Number(form.experience_years) || 0,
      });
      toast.success("Application received. We'll be in touch shortly.");
      setDone(true);
    } catch (err) {
      const msg = err.response?.data?.detail || "Submission failed.";
      toast.error(typeof msg === "string" ? msg : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div
        data-testid="contractor-form-success"
        className="bg-white border border-ozark-border p-10 text-center"
      >
        <div className="mx-auto w-14 h-14 flex items-center justify-center bg-ozark-gold-light">
          <CheckCircle2 className="w-7 h-7 text-ozark-gold-hover" />
        </div>
        <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight">You're in our queue.</h3>
        <p className="mt-3 text-ozark-text-secondary max-w-md mx-auto">
          We review applications weekly and reach out with current project needs in your area.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      data-testid="contractor-form"
      className="bg-white border border-ozark-border p-8 md:p-10 space-y-6"
    >
      <div>
        <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-gold-hover">Contractor Signup</div>
        <h3 className="mt-2 font-heading text-2xl md:text-3xl font-semibold tracking-tight">Work With Us</h3>
        <p className="mt-2 text-sm text-ozark-text-secondary">Steady projects. Flexible schedule. Paid on time, every time.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Full Name *">
          <input
            data-testid="contractor-input-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          />
        </Field>
        <Field label="Phone *">
          <input
            data-testid="contractor-input-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          />
        </Field>
      </div>

      <Field label="Email *">
        <input
          data-testid="contractor-input-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
        />
      </Field>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Primary Trade *">
          <select
            data-testid="contractor-input-trade"
            value={form.trade}
            onChange={(e) => update("trade", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          >
            {TRADES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Years of Experience *">
          <input
            data-testid="contractor-input-experience"
            type="number"
            min={0}
            max={60}
            required
            value={form.experience_years}
            onChange={(e) => update("experience_years", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          />
        </Field>
      </div>

      <Field label="City, State *">
        <input
          data-testid="contractor-input-location"
          type="text"
          required
          placeholder="e.g., Kansas City, MO"
          value={form.location}
          onChange={(e) => update("location", e.target.value)}
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
        />
      </Field>

      <Field label="Tell us about your work (optional)">
        <textarea
          data-testid="contractor-input-notes"
          rows={4}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Service area, crew size, certifications…"
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20 resize-none"
        />
      </Field>

      <button
        type="submit"
        data-testid="contractor-submit-button"
        disabled={submitting}
        className="w-full bg-ozark-gold text-ozark-text px-8 py-4 font-medium hover:bg-ozark-gold-hover hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {submitting ? "Submitting…" : "Apply to Join"}
      </button>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold tracking-[0.15em] uppercase text-ozark-text-secondary mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}
