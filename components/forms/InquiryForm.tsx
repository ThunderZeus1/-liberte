"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

type Variant = "compact" | "full";

type InquiryFormProps = {
  variant?: Variant;
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
  className?: string;
};

const travelTypes = ["Business", "Leisure", "Family", "Group", "Student", "Other"];

const inputClass =
  "w-full rounded-[var(--radius-sm)] border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-brand";

const labelClass = "text-xs font-semibold uppercase tracking-wide text-ink-soft";

export function InquiryForm({
  variant = "full",
  eyebrow = "Plan your next journey",
  heading = "Tell us where you're headed.",
  description = "Share a few details and one of our travel specialists will follow up with tailored options.",
  ctaLabel = "Send Inquiry",
  className = "",
}: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const formEl = event.currentTarget;
    const formData = new FormData(formEl);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`flex flex-col items-center gap-4 rounded-[var(--radius-xl)] border border-line bg-paper p-10 text-center shadow-[var(--shadow-soft-md)] ${className}`}
      >
        <CheckCircle2 size={40} className="text-brand" aria-hidden="true" />
        <h3 className="font-display text-2xl font-semibold text-ink">Inquiry received</h3>
        <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
          Thank you — a travel specialist from {siteConfig.name} will reach out shortly. For a
          faster response, message us directly on WhatsApp.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-brand underline underline-offset-4"
        >
          Chat on WhatsApp instead
        </a>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-[var(--radius-xl)] border border-line bg-paper shadow-[var(--shadow-soft-lg)] ${className}`}
    >
      <form onSubmit={handleSubmit} className="grid md:grid-cols-[1fr_auto_1.2fr]">
        {/* Honeypot — hidden from real visitors, catches bots that fill every field. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        />

        {/* Trip snapshot — left stub */}
        <div className="flex flex-col gap-5 p-7 sm:p-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              {eyebrow}
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">
              {heading}
            </h3>
            {description && (
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
            )}
          </div>

          <Field label="Destination" htmlFor="destination">
            <input
              id="destination"
              name="destination"
              required
              maxLength={200}
              placeholder="e.g. Dubai, Singapore..."
              className={inputClass}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label={variant === "full" ? "Departure Date" : "Travel Date"} htmlFor="departureDate">
              <input id="departureDate" name="departureDate" type="date" className={inputClass} />
            </Field>
            {variant === "full" ? (
              <Field label="Return Date (optional)" htmlFor="returnDate">
                <input id="returnDate" name="returnDate" type="date" className={inputClass} />
              </Field>
            ) : (
              <Field label="Travelers" htmlFor="travelers">
                <input
                  id="travelers"
                  name="travelers"
                  type="number"
                  min={1}
                  defaultValue={1}
                  className={inputClass}
                />
              </Field>
            )}
          </div>

          {variant === "full" && (
            <div className="grid grid-cols-2 gap-4">
              <Field label="Travelers" htmlFor="travelers-full">
                <input
                  id="travelers-full"
                  name="travelers"
                  type="number"
                  min={1}
                  defaultValue={1}
                  className={inputClass}
                />
              </Field>
              <Field label="Travel Type" htmlFor="travelType">
                <select id="travelType" name="travelType" className={inputClass} defaultValue="Leisure">
                  {travelTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          )}
        </div>

        {/* Perforation divider */}
        <div className="relative hidden md:block" aria-hidden="true">
          <div className="absolute inset-y-6 left-1/2 border-l border-dashed border-ink/15" />
          <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-mist" />
          <span className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-mist" />
        </div>
        <div className="mx-7 border-t border-dashed border-ink/15 md:hidden" aria-hidden="true" />

        {/* Traveler contact — right stub */}
        <div className="flex flex-col gap-5 bg-mist/50 p-7 sm:p-8">
          <Field label="Full Name" htmlFor="name">
            <input
              id="name"
              name="name"
              required
              maxLength={200}
              placeholder="Your name"
              className={inputClass}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Phone / WhatsApp" htmlFor="phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                maxLength={40}
                placeholder="+94 71 234 5678"
                className={inputClass}
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                placeholder="you@email.com"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Message" htmlFor="message">
            <textarea
              id="message"
              name="message"
              rows={variant === "full" ? 4 : 3}
              maxLength={500}
              placeholder="Tell us more about your trip..."
              className={`${inputClass} resize-none`}
            />
          </Field>

          {status === "error" && (
            <p className="text-sm font-medium text-brand">
              Something went wrong. Please try again, or reach us on{" "}
              <a href={whatsappLink()} className="underline underline-offset-2">
                WhatsApp
              </a>
              .
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-4 pt-2">
            <div
              className="hidden h-8 flex-1 max-w-[120px] opacity-40 sm:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, var(--color-ink) 0px, var(--color-ink) 2px, transparent 2px, transparent 5px)",
              }}
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-[var(--color-brand-dark)] disabled:opacity-60"
            >
              {status === "loading" ? (
                <Loader2 size={18} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
              ) : (
                <Send size={16} aria-hidden="true" />
              )}
              {ctaLabel}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}
