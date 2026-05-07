import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Upload, Loader2, X, CheckCircle2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SERVICES = [
  "Interior Painting",
  "Flooring Installation",
  "Drywall Repair",
  "Bathroom Refresh",
  "Rental Turnover Package",
  "Other / Multiple Services",
];

export default function QuoteForm({ variant = "section" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: SERVICES[0],
    message: "",
  });
  const [photos, setPhotos] = useState([]); // {file, uploading, storage_path, filename, content_type, size, error}
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const newEntries = files.map((f) => ({
      file: f,
      uploading: true,
      name: f.name,
      size: f.size,
    }));
    setPhotos((p) => [...p, ...newEntries]);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fd = new FormData();
      fd.append("file", file);
      try {
        const res = await axios.post(`${API}/upload`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setPhotos((prev) =>
          prev.map((p) =>
            p.file === file
              ? {
                  ...p,
                  uploading: false,
                  storage_path: res.data.storage_path,
                  filename: res.data.filename,
                  content_type: res.data.content_type,
                  size: res.data.size,
                }
              : p
          )
        );
      } catch (err) {
        setPhotos((prev) =>
          prev.map((p) => (p.file === file ? { ...p, uploading: false, error: "Upload failed" } : p))
        );
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    e.target.value = "";
  };

  const removePhoto = (file) => {
    setPhotos((p) => p.filter((x) => x.file !== file));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      toast.error("Please fill in name, phone, and address.");
      return;
    }
    if (photos.some((p) => p.uploading)) {
      toast.error("Please wait for photos to finish uploading.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        email: form.email || null,
        address: form.address,
        service: form.service,
        message: form.message,
        photos: photos
          .filter((p) => p.storage_path)
          .map((p) => ({
            storage_path: p.storage_path,
            filename: p.filename,
            content_type: p.content_type,
            size: p.size,
          })),
      };
      await axios.post(`${API}/leads`, payload);
      toast.success("Quote request sent! We'll respond within 24 hours.");
      setDone(true);
    } catch (err) {
      const msg = err.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div
        data-testid="quote-form-success"
        className="bg-white border border-ozark-border p-10 text-center"
      >
        <div className="mx-auto w-14 h-14 flex items-center justify-center bg-ozark-green-light">
          <CheckCircle2 className="w-7 h-7 text-ozark-green" />
        </div>
        <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight">Request received.</h3>
        <p className="mt-3 text-ozark-text-secondary max-w-md mx-auto">
          We'll respond within 24 hours with an itemized quote. For same-day answers, call (555) 123-4567.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      data-testid="quote-form"
      className="bg-white border border-ozark-border p-8 md:p-10 space-y-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] tracking-[0.25em] uppercase font-semibold text-ozark-green">Request a Quote</div>
          <h3 className="mt-2 font-heading text-2xl md:text-3xl font-semibold tracking-tight">Tell us about your property.</h3>
        </div>
        <div className="hidden sm:block text-xs text-ozark-text-muted max-w-[180px] text-right">
          We respond within 24 hours.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Full Name *">
          <input
            data-testid="quote-input-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          />
        </Field>
        <Field label="Phone *">
          <input
            data-testid="quote-input-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
          />
        </Field>
      </div>

      <Field label="Email (optional)">
        <input
          data-testid="quote-input-email"
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
        />
      </Field>

      <Field label="Property Address *">
        <input
          data-testid="quote-input-address"
          type="text"
          required
          value={form.address}
          onChange={(e) => update("address", e.target.value)}
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
        />
      </Field>

      <Field label="Service Needed *">
        <select
          data-testid="quote-input-service"
          value={form.service}
          onChange={(e) => update("service", e.target.value)}
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20"
        >
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>

      <Field label="Additional Details">
        <textarea
          data-testid="quote-input-message"
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Scope, timeline, notes…"
          className="w-full border border-ozark-border bg-white px-4 py-3 focus:outline-none focus:border-ozark-green focus:ring-2 focus:ring-ozark-green/20 resize-none"
        />
      </Field>

      <div>
        <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-ozark-text-secondary mb-2">
          Upload Photos (optional)
        </label>
        <label
          htmlFor="photo-upload"
          data-testid="quote-upload-label"
          className="flex items-center justify-center gap-3 border border-dashed border-ozark-border px-4 py-8 cursor-pointer hover:border-ozark-green hover:bg-ozark-green-light/30 transition-all text-sm text-ozark-text-secondary"
        >
          <Upload className="w-5 h-5 text-ozark-green" />
          <span>Click to upload images (JPG, PNG, WebP · max 15MB each)</span>
          <input
            id="photo-upload"
            data-testid="quote-upload-input"
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFiles}
          />
        </label>

        {photos.length > 0 && (
          <ul className="mt-4 space-y-2" data-testid="quote-photos-list">
            {photos.map((p, i) => (
              <li
                key={i}
                className="flex items-center justify-between bg-ozark-bg border border-ozark-border px-4 py-2 text-sm"
              >
                <div className="flex items-center gap-3 truncate">
                  {p.uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-ozark-green" />
                  ) : p.error ? (
                    <X className="w-4 h-4 text-red-500" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-ozark-green" />
                  )}
                  <span className="truncate">{p.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removePhoto(p.file)}
                  className="text-ozark-text-muted hover:text-red-500"
                  aria-label="Remove"
                >
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="submit"
        data-testid="quote-submit-button"
        disabled={submitting}
        className="w-full bg-ozark-green text-white px-8 py-4 font-medium hover:bg-ozark-green-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {submitting ? "Sending…" : "Send Quote Request"}
      </button>

      <p className="text-center text-xs text-ozark-text-muted">
        We respond within 24 hours. No spam, ever.
      </p>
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
