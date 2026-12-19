"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/ui/CountUp";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import { hero, profile } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

/** The one entrance on load: each block fades in and rises 8px, 60ms after the one before. */
const enter = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: i * 0.06, ease },
});

/**
 * The portrait. The photo lives on Google Drive, so it loads only for viewers with access.
 * Everyone else gets the initials, never a broken image.
 */
function Portrait() {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // The browser may report the failure before React has attached onError, so check once on mount too.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      data-testid="avatar"
      className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-raised lg:max-w-none"
    >
      <span className="grid h-full w-full place-items-center font-display text-7xl text-ink-muted" aria-hidden>
        {profile.initials}
      </span>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="pb-12 pt-24 md:pb-12 md:pt-24">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.p {...enter(0)} className="text-sm text-ink-muted">
              {profile.company} · {profile.location} · {profile.relocation}
            </motion.p>
            <motion.h1 {...enter(1)} className="title-xl mt-3">
              {profile.name}
            </motion.h1>
            <motion.p {...enter(2)} className="mt-3 text-xl text-ink-body md:text-2xl">
              {profile.role}
            </motion.p>
            <motion.div {...enter(3)}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">{hero.pitch}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-body">{hero.credentials.join(" · ")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#vibrant" className="btn btn-primary">
                  See Vibrant America work
                  <ArrowDown className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </a>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  Résumé
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div {...enter(2)} className="lg:w-full lg:max-w-[26rem] lg:justify-self-end">
            <Portrait />
          </motion.div>
        </div>

        <motion.dl
          {...enter(4)}
          data-testid="hero-stats"
          aria-label="Vibrant America, 2025"
          className="mt-12 grid grid-cols-2 border-y border-line lg:grid-cols-4"
        >
          {hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-3 py-6 pr-4 transition-colors duration-150 hover:bg-paper/60 ${
                i % 2 === 1 ? "pl-4 border-l border-line" : ""
              } ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <dt className="text-[32px] font-medium leading-none tracking-tight">
                <CountUp value={s.value} delay={0.4 + i * 0.06} />
              </dt>
              <dd className="flex flex-1 flex-col items-start justify-between gap-3 text-sm leading-snug text-ink-body">
                <span>{s.label}</span>
                <EvidenceFlag flag={s.flag} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
