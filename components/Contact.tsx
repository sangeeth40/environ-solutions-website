"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { company } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yVid = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-abyss-deep pt-32 md:pt-48 pb-16 overflow-hidden"
    >
      <motion.div
        style={{ y: yVid }}
        className="absolute inset-0 -z-0 opacity-30"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&w=2000&q=80"
          className="w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/2330708/2330708-uhd_2560_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/95 via-abyss-deep/85 to-abyss-deep" />
      <div className="absolute -top-20 right-0 h-[40rem] w-[40rem] rounded-full bg-emerald2/10 blob animate-drift-slow" />

      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-16 md:gap-10">
          <div className="col-span-12 md:col-span-7">
            <div className="section-label mb-6">
              <span>Begin a project</span>
            </div>
            <h2 className="font-display text-display-1 leading-[0.92]">
              Tell us about <br />
              your <span className="display-italic text-emerald2">water</span>.
            </h2>
            <p className="mt-8 text-bone-dim text-[16px] max-w-lg leading-relaxed">
              We respond to every enquiry within one working day. For
              commissioned plants under AMC, please use the emergency line.
            </p>
            <ContactForm />
          </div>

          <div className="col-span-12 md:col-span-5 md:pl-12">
            <div className="space-y-10">
              <Block label="Visit">
                <p className="font-display text-[15px] sm:text-[18px] leading-snug break-words">
                  {company.hq.line1}
                  <br />
                  {company.hq.line2}
                  <br />
                  {company.hq.city} — {company.hq.pin}
                  <br />
                  {company.hq.state}, {company.hq.country}
                </p>
              </Block>

              <Block label="Talk">
                <p className="font-display text-[15px] sm:text-[18px] leading-snug break-words">
                  <a
                    className="link-underline"
                    href={`tel:${company.contact.phoneRaw}`}
                  >
                    {company.contact.phone}
                  </a>
                  <br />
                  <a
                    className="link-underline"
                    href={`mailto:${company.contact.emailSales}`}
                  >
                    {company.contact.emailSales}
                  </a>
                  <br />
                </p>
              </Block>

              <Block label="Hours">
                <div className="space-y-1 text-[14px] text-bone-dim">
                  {company.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span className="text-bone">{h.time}</span>
                    </div>
                  ))}
                </div>
              </Block>

              <Block label="Branches">
                <div className="flex flex-wrap gap-2">
                  {company.branches.map((b) => (
                    <span
                      key={b.city}
                      className="border border-bone/[0.15] rounded-full px-3 py-1.5 text-[12px] text-bone-dim"
                    >
                      {b.city}{" "}
                      <span className="text-bone-mute">· {b.state}</span>
                    </span>
                  ))}
                </div>
              </Block>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-bone/[0.1] pt-5">
      <div className="body-mono text-emerald2 text-[10px] mb-3">{label}</div>
      {children}
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json?.error || `Request failed (${res.status})`);
      }
      setStatus("success");
      form.reset();
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err?.message || "Something went wrong.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-12 space-y-px bg-bone/[0.08] border border-bone/[0.08] rounded-md overflow-hidden"
    >
      {/* Honeypot — must stay empty. Hidden from real users, visible to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <Field name="name" label="Name" placeholder="Your full name" required />
      <Field
        name="organisation"
        label="Organisation"
        placeholder="Company or facility"
      />
      <Field name="phone" label="Phone" placeholder="+91" />
      <Field
        name="email"
        label="Email"
        placeholder="you@company.com"
        type="email"
        required
      />
      <SelectField
        name="scope"
        label="Scope"
        required
        options={[
          "RO Plant",
          "Wastewater · ETP / STP",
          "Water Treatment Plant",
          "Swimming Pool System",
          "AMC / Service",
          "Other",
        ]}
      />
      <TextareaField
        name="brief"
        label="Brief"
        placeholder="Capacity, location, timeline..."
      />

      <div className="bg-abyss-rise px-5 py-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p
          className="body-mono text-[10px]"
          aria-live="polite"
          style={{
            color:
              status === "success"
                ? "rgb(var(--c-green))"
                : status === "error"
                  ? "#FF6E6E"
                  : "rgb(var(--c-muted))",
          }}
        >
          {status === "success"
            ? "Thank you — your enquiry is on its way."
            : status === "error"
              ? `Couldn't send: ${errorMsg}`
              : status === "sending"
                ? "Sending…"
                : "We will respond within 1 working day."}
        </p>
        <button
          type="submit"
          disabled={status === "sending" || status === "success"}
          className="btn-emerald self-start sm:self-auto disabled:opacity-60 disabled:cursor-not-allowed"
          data-cursor="hover"
        >
          {status === "sending"
            ? "Sending…"
            : status === "success"
              ? "Sent ✓"
              : "Send enquiry"}
          {status === "idle" && <ArrowRight />}
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="bg-abyss-rise px-5 py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6 cursor-text focus-within:bg-abyss-mist transition-colors">
      <span className="body-mono text-bone-mute text-[10px] sm:w-28 sm:shrink-0">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="flex-1 bg-transparent outline-none text-bone placeholder:text-bone-steel text-[15px]"
      />
    </label>
  );
}

function SelectField({
  name,
  label,
  options,
  required = false,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="bg-abyss-rise px-5 py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6 cursor-pointer focus-within:bg-abyss-mist transition-colors">
      <span className="body-mono text-bone-mute text-[10px] sm:w-28 sm:shrink-0">
        {label}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="flex-1 bg-transparent outline-none text-bone text-[15px] appearance-none cursor-pointer"
      >
        <option value="" className="bg-abyss-rise">
          Select a service…
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-abyss-rise">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextareaField({
  name,
  label,
  placeholder,
}: {
  name: string;
  label: string;
  placeholder: string;
}) {
  return (
    <label className="bg-abyss-rise px-5 py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6 cursor-text focus-within:bg-abyss-mist transition-colors">
      <span className="body-mono text-bone-mute text-[10px] sm:w-28 sm:shrink-0 sm:pt-1.5">
        {label}
      </span>
      <textarea
        name={name}
        rows={3}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-bone placeholder:text-bone-steel text-[15px] resize-none"
      />
    </label>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
