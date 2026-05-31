import Link from "next/link";
import Wordmark from "./Wordmark";
import { company, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-10">
          <div className="md:col-span-5">
            <Wordmark tone="bone" />
            <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-bone/60">
              {company.tagline}
            </p>
            <p className="mt-8 text-[13px] text-bone/55">
              {company.hq.line1}
              <br />
              {company.hq.line2}
              <br />
              {company.hq.city}, {company.hq.state} — {company.hq.pin}
              <br />
              {company.hq.country}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.24em] text-bone/45">
              Navigate
            </div>
            <ul className="mt-5 space-y-3 text-[14.5px]">
              <li>
                <Link href="/" className="link-underline hover:text-bone">
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-bone">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.24em] text-bone/45">
              Contact
            </div>
            <ul className="mt-5 space-y-3 text-[14.5px]">
              <li>
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="link-underline hover:text-bone"
                >
                  {company.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.emailSales}`}
                  className="link-underline hover:text-bone"
                >
                  {company.contact.emailSales}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.emailSupport}`}
                  className="link-underline hover:text-bone"
                >
                  {company.contact.emailSupport}
                </a>
              </li>
              <li>
                <a
                  href={company.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-bone"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-ink mt-20" />

        <div className="mt-8 flex flex-col md:flex-row justify-between gap-4 text-[12px] text-bone/45">
          <div>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span>Kochi · Trivandrum · Calicut · Bengaluru · Chennai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
