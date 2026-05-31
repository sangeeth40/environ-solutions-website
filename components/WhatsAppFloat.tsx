"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { company } from "@/lib/data";

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          href={`https://wa.me/${company.contact.whatsapp}?text=Hi%20Environ%20Solutions%2C%20I%27d%20like%20to%20enquire%20about%20a%20water%20treatment%20requirement.`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink text-bone shadow-lift hover:scale-105 transition-transform duration-300 cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full ring-1 ring-bone/15 group-hover:ring-bone/30 transition" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M3.5 20.5L4.92 16.18C4.07 14.78 3.62 13.16 3.62 11.5C3.62 6.81 7.43 3 12.12 3C16.81 3 20.62 6.81 20.62 11.5C20.62 16.19 16.81 20 12.12 20C10.6 20 9.13 19.6 7.84 18.84L3.5 20.5Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M9 9.5C9 9.5 9.5 8.5 10 8.5C10.5 8.5 11.5 11 11.5 11.5C11.5 12 10.5 12.5 10.5 13C10.5 13.5 12 15 12.5 15C13 15 13.5 14 14 14C14.5 14 16 15 16 15.5C16 16 15 17 14.5 17C12 17 9 14 9 11.5C9 11 9 10 9 9.5Z"
              fill="currentColor"
            />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
