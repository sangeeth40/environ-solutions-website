import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Environ Solutions",
  description:
    "Request a site survey or talk to our engineering team. Headquartered in Kochi, Kerala — serving clients Pan-India.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero />

      <section className="bg-bone py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-7">
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>
            <div className="md:col-span-5">
              <Reveal delay={0.1}>
                <Details />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Map />
    </>
  );
}

function PageHero() {
  return (
    <section className="relative bg-ink text-bone pt-[160px] md:pt-[200px] pb-20 md:pb-24 overflow-hidden grain">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 100%, rgba(79,179,217,0.18) 0%, rgba(79,179,217,0) 55%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
            Contact
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-serif text-display-1 max-w-4xl">
            Begin with a <span className="italic">site survey.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-bone/70">
            Share a few details and our engineers will respond within one
            business day to schedule a visit and a tailored proposal.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Details() {
  return (
    <div className="space-y-10">
      <div>
        <div className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Headquarters
        </div>
        <p className="mt-4 text-[15.5px] leading-relaxed text-ink">
          {company.hq.line1}
          <br />
          {company.hq.line2}
          <br />
          {company.hq.city}, {company.hq.state} — {company.hq.pin}
          <br />
          {company.hq.country}
        </p>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Speak with us
        </div>
        <ul className="mt-4 space-y-2.5 text-[15.5px] text-ink">
          <li>
            <a
              href={`tel:${company.contact.phoneRaw}`}
              className="link-underline"
            >
              {company.contact.phone}
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/${company.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={`mailto:${company.contact.emailSales}`}
              className="link-underline"
            >
              {company.contact.emailSales}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${company.contact.emailSupport}`}
              className="link-underline"
            >
              {company.contact.emailSupport}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Hours
        </div>
        <ul className="mt-4 space-y-2 text-[14.5px] text-muted">
          {company.hours.map((h) => (
            <li key={h.day} className="flex justify-between gap-6">
              <span className="text-ink/85">{h.day}</span>
              <span>{h.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Branch offices
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-y-2 text-[14.5px] text-ink/85">
          {company.branches.map((b) => (
            <li key={b.city} className="flex flex-col">
              <span>{b.city}</span>
              <span className="text-muted text-[12px]">{b.state}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Map() {
  // Kochi / Vyttila coordinates for embed
  const src =
    "https://www.openstreetmap.org/export/embed.html?bbox=76.30%2C9.95%2C76.34%2C9.98&layer=mapnik&marker=9.967%2C76.319";
  return (
    <section className="bg-ink relative">
      <div className="aspect-[16/8] md:aspect-[21/8] w-full overflow-hidden border-y border-bone/5">
        <iframe
          src={src}
          title="Environ Solutions headquarters, Kochi"
          loading="lazy"
          className="w-full h-full grayscale-[40%] contrast-[0.95] opacity-90"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
