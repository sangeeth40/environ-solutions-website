"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "RO Treatment Plants",
    location: "",
    message: "",
  });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    // TODO: wire to Resend / Formspree / your own API.
    // Example:
    //   await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-ink/10 bg-white p-10 md:p-14"
      >
        <div className="text-[11px] uppercase tracking-[0.28em] text-aqua-deep">
          Received
        </div>
        <h3 className="mt-5 font-serif text-display-3 text-ink">
          Thank you.
        </h3>
        <p className="mt-5 text-[15.5px] leading-relaxed text-muted max-w-md">
          Our engineering team will reach out within one business day to
          schedule your site survey. For anything urgent, call{" "}
          <a
            href="tel:+918590941625"
            className="text-ink link-underline"
          >
            +91 85909 41625
          </a>
          .
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-ink/10 bg-white p-8 md:p-10"
    >
      <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
        Request a survey
      </div>
      <h3 className="mt-3 font-serif text-display-3 text-ink">
        Tell us about your requirement.
      </h3>

      <div className="mt-8 grid md:grid-cols-2 gap-5">
        <Field
          label="Full name"
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="Company / Organisation"
          value={form.company}
          onChange={(v) => update("company", v)}
        />
        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(v) => update("email", v)}
          required
        />
        <Field
          label="Phone"
          type="tel"
          value={form.phone}
          onChange={(v) => update("phone", v)}
          required
        />
        <Select
          label="Service interested in"
          value={form.service}
          onChange={(v) => update("service", v)}
          options={[
            "RO Treatment Plants",
            "Wastewater Treatment (ETP/STP)",
            "Water Treatment Plants (Filtration / Iron)",
            "Swimming Pool Systems",
            "AMC & Maintenance",
            "Other",
          ]}
        />
        <Field
          label="Project location"
          value={form.location}
          onChange={(v) => update("location", v)}
          placeholder="City, State"
        />
        <Field
          label="Message"
          value={form.message}
          onChange={(v) => update("message", v)}
          textarea
          className="md:col-span-2"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[12px] text-muted max-w-sm">
          We respond within one business day. Your details are used only to
          reply — never sold or shared.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[14.5px] text-bone hover:bg-ink/90 transition-colors disabled:opacity-60 cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "submitting" ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                <Spinner />
                Sending
              </motion.span>
            ) : (
              <motion.span
                key="send"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                Send request
                <Arrow />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  placeholder,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  placeholder?: string;
  className?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        htmlFor={id}
        className="text-[11px] uppercase tracking-[0.22em] text-muted"
      >
        {label}
        {required && <span className="text-aqua-deep"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          placeholder={placeholder}
          className="w-full bg-transparent border-b border-ink/15 py-3 text-[15px] text-ink placeholder:text-muted/50 focus:outline-none focus:border-ink transition-colors resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent border-b border-ink/15 py-3 text-[15px] text-ink placeholder:text-muted/50 focus:outline-none focus:border-ink transition-colors"
        />
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[11px] uppercase tracking-[0.22em] text-muted"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-transparent border-b border-ink/15 py-3 text-[15px] text-ink focus:outline-none focus:border-ink cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="transition-transform duration-300 group-hover:translate-x-0.5"
      aria-hidden
    >
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
