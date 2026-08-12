"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";

export const STORAGE_KEY = "portal-intro-seen";

/**
 * Inline, render-blocking check for whether the intro should be skipped.
 * Rendered as a plain (non-hydrated) <script> as the very first thing in
 * <body>, so it runs synchronously while the HTML is still being parsed —
 * before the browser's first paint and well before React hydrates. It
 * flags <html> with a class that CSS uses to hide #portal-intro instantly.
 * This is what actually prevents the flash: the fix can't rely on a React
 * effect, because effects only run after the first paint has already
 * happened (see PortalIntro below, which mounts assuming it's visible).
 */
export const PORTAL_SKIP_SCRIPT = `try{if(sessionStorage.getItem(${JSON.stringify(
  STORAGE_KEY
)})||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("portal-skip")}}catch(e){}`;

type Phase = "logo" | "expand" | "done";

/**
 * One-time iris/aperture intro: a circular "portal" opens from center screen
 * to reveal the Hero underneath. Plays once per browser session, and is
 * skipped entirely under prefers-reduced-motion.
 *
 * Renders the covering "logo" phase by default (matching on server and
 * client) so the very first paint — the static SSR HTML, before any JS runs
 * — already shows the cover instead of the raw page. The PORTAL_SKIP_SCRIPT
 * above handles the opposite case (already seen this session) by hiding
 * this element via CSS before it ever paints, so neither path flashes.
 */
export function PortalIntro() {
  const [phase, setPhase] = useState<Phase>("logo");

  useEffect(() => {
    const seen = sessionStorage.getItem(STORAGE_KEY);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduceMotion) {
      // No setPhase here: .portal-skip (set by PORTAL_SKIP_SCRIPT) already
      // hides #portal-intro via CSS, so React doesn't need to touch state.
      sessionStorage.setItem(STORAGE_KEY, "1");
      return;
    }

    document.body.style.overflow = "hidden";

    const toExpand = setTimeout(() => setPhase("expand"), 900);
    const toDone = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, 2050);

    return () => {
      clearTimeout(toExpand);
      clearTimeout(toDone);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      id="portal-intro"
      className="fixed inset-0 z-[200] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ boxShadow: "0 0 0 100vmax var(--color-ink)" }}
        initial={{ width: 0, height: 0 }}
        animate={{ width: phase === "expand" ? "220vmax" : 0, height: phase === "expand" ? "220vmax" : 0 }}
        transition={{ duration: phase === "expand" ? 1.1 : 0, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: phase === "logo" ? 1 : 0, scale: phase === "logo" ? 1.5 : 1.65 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Logo size="md" />
        <p className="font-display text-sm italic tracking-wide text-white/80">
          Welcome to Liberté
        </p>
      </motion.div>
    </div>
  );
}
