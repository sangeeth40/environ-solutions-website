"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { company } from "@/lib/data";

const PRESET_MESSAGE =
  "Hi Environ Solutions, I'd like to enquire about a water treatment solution.";

export default function WhatsAppFab() {
  // Delay reveal so it doesn't fly in during the page loader.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 2000);
    return () => window.clearTimeout(t);
  }, []);

  const href = `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(
    PRESET_MESSAGE
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with Environ Solutions on WhatsApp"
      data-cursor="hover"
      initial={false}
      animate={{
        opacity: shown ? 1 : 0,
        y: shown ? 0 : 24,
        scale: shown ? 1 : 0.85,
      }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      className="whatsapp-fab group fixed z-30 bottom-5 right-5 md:bottom-7 md:right-7"
    >
      {/* Pulse ring */}
      <span className="whatsapp-pulse" aria-hidden />

      {/* Button face */}
      <span className="whatsapp-face">
        <WhatsAppGlyph />
      </span>

      {/* Tooltip — desktop only */}
      <span className="whatsapp-tooltip hidden md:flex">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}

function WhatsAppGlyph() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M16.04 4C9.42 4 4.08 9.34 4.08 15.96c0 2.11.55 4.17 1.6 5.98L4 28l6.22-1.63a11.93 11.93 0 0 0 5.82 1.5h.01c6.62 0 11.96-5.35 11.96-11.96A11.93 11.93 0 0 0 16.04 4Zm0 21.92h-.01a9.94 9.94 0 0 1-5.06-1.38l-.36-.22-3.69.97.99-3.6-.24-.37a9.93 9.93 0 0 1-1.52-5.32c0-5.5 4.48-9.97 9.99-9.97 2.67 0 5.18 1.04 7.07 2.93a9.93 9.93 0 0 1 2.93 7.06c0 5.5-4.48 9.9-9.99 9.9Zm5.46-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.64.07-.3-.15-1.27-.47-2.42-1.5a9.11 9.11 0 0 1-1.68-2.09c-.18-.3-.02-.46.13-.6.13-.13.3-.34.45-.51.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.91-2.18-.24-.57-.48-.49-.66-.5-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.12 4.51.72.31 1.27.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}
