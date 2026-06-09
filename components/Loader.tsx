"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // suppress page scroll during loader
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const total = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      // ease-out cubic
      const e = 1 - Math.pow(1 - p, 3);
      setProgress(e);
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setDone(true);
        document.body.style.overflow = "";
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1] } }}
          className="fixed inset-0 z-[100] bg-abyss-deep flex items-end justify-center"
        >
          <div className="w-full px-8 pb-10">
            <div className="flex items-center justify-between mb-6">
              <div className="body-mono text-bone-dim">Environ Solutions</div>
              <div className="body-mono text-emerald2 tabular">
                {String(Math.round(progress * 100)).padStart(3, "0")}
              </div>
            </div>
            <div className="relative h-px bg-bone-steel/40 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-emerald2"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <div className="mt-6 body-mono text-bone-mute flex justify-between">
              <span>Engineering the experience</span>
              <span>v.01</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
