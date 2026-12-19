"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ScrollProgress from "@/components/ScrollProgress";
import { chapters, profile } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Active link = the last section whose top has passed about a third of the way down the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 4);
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      // At the very bottom the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = chapters[chapters.length - 1].id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150 ${
        scrolled || open ? "border-line bg-canvas" : "border-transparent bg-canvas/0"
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-14 items-center justify-between gap-4">
        <a href="#top" className="shrink-0 whitespace-nowrap text-base font-medium" aria-label={`${profile.name}, back to top`}>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-4 md:flex lg:gap-6">
          {chapters.map((c) => {
            const current = active === c.id;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={current ? "true" : undefined}
                  className={`whitespace-nowrap border-b py-1 text-sm transition-colors duration-150 ${
                    current ? "border-accent text-ink" : "border-transparent text-ink-body hover:text-ink"
                  }`}
                >
                  {c.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
            <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Résumé
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong bg-paper transition-colors duration-150 hover:bg-raised md:hidden"
          >
            {open ? <X className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <ScrollProgress />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease }}
            className="border-b border-line bg-canvas md:hidden"
          >
            <ul className="container-x grid gap-1 pb-3">
              {chapters.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === c.id ? "true" : undefined}
                    className="flex h-11 items-center rounded-lg px-3 text-base text-ink-body transition-colors duration-150 hover:bg-raised hover:text-ink aria-[current=true]:text-ink"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
