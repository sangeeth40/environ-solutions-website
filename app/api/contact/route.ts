import { NextResponse } from "next/server";
import { Resend } from "resend";

// Resend sends from this address. With a free Resend account using their
// shared sender, this is what works without verifying a custom domain.
const FROM = "Environ Solutions <onboarding@resend.dev>";
const TO = process.env.CONTACT_RECIPIENT || "bsangeeth143@gmail.com";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, organisation, phone, email, scope, brief, website } = data || {};

    // Honeypot — silent reject if a hidden field gets filled by a bot.
    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !email || !scope) {
      return NextResponse.json(
        { ok: false, error: "Name, email and scope are required." },
        { status: 400 }
      );
    }

    const subject = `New enquiry · ${scope} · ${name}`;
    const text = [
      `New enquiry from the Environ Solutions website`,
      ``,
      `Name:          ${name}`,
      `Organisation:  ${organisation || "—"}`,
      `Phone:         ${phone || "—"}`,
      `Email:         ${email}`,
      `Scope:         ${scope}`,
      ``,
      `Brief:`,
      brief || "—",
    ].join("\n");

    const apiKey = process.env.RESEND_API_KEY;

    // Development fallback — when no API key is configured, log the enquiry
    // to the server console so the form flow can be tested end-to-end.
    // Once a real RESEND_API_KEY is set in .env.local, this branch is skipped
    // and the enquiry is actually delivered to the recipient inbox.
    if (!apiKey) {
      console.log(
        "\n==============================================\n" +
        "ENQUIRY (dev mode — RESEND_API_KEY not set)\n" +
        "Would deliver to: " + TO + "\n" +
        "----------------------------------------------\n" +
        text +
        "\n==============================================\n"
      );
      return NextResponse.json({
        ok: true,
        dev: true,
        note: "Logged to server console (set RESEND_API_KEY in .env.local to send real email).",
      });
    }

    const html = `
      <div style="font-family: -apple-system, system-ui, sans-serif; color: #0E1413; max-width: 560px;">
        <p style="font-size: 12px; letter-spacing: 0.2em; color: #0E6F4F; text-transform: uppercase; margin: 0 0 4px;">New Enquiry</p>
        <h2 style="font-family: Georgia, serif; font-size: 24px; margin: 0 0 16px;">${escapeHtml(name)}</h2>
        <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #6B7065; width: 130px;">Organisation</td><td>${escapeHtml(organisation || "—")}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B7065;">Phone</td><td>${escapeHtml(phone || "—")}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B7065;">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #6B7065;">Scope</td><td>${escapeHtml(scope)}</td></tr>
        </table>
        <p style="font-size: 12px; letter-spacing: 0.2em; color: #0E6F4F; text-transform: uppercase; margin: 24px 0 4px;">Brief</p>
        <p style="white-space: pre-wrap; line-height: 1.5; font-size: 14px;">${escapeHtml(brief || "—")}</p>
      </div>
    `;

    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: email,
      subject,
      text,
      html,
    });

    if (result.error) {
      return NextResponse.json(
        { ok: false, error: result.error.message },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
