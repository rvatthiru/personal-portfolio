"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import CountUp from "@/components/ui/CountUp";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import { hero, profile } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

/** Each word rises out of a clipped line, one after another. The only entrance on load. */
function Words({ text, start = 0.05 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: start + i * 0.08, ease }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/**
 * The photo lives on a private Google Drive file, so it only loads for people signed in with access.
 * Everyone else gets the initials, never a broken image.
 */
function Avatar() {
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
      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-line bg-raised"
    >
      <span className="grid h-full w-full place-items-center font-display text-2xl text-ink-body" aria-hidden>
        {profile.initials}
      </span>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

/** The hero visual: the headline numbers set like a lab result sheet, each with its evidence flag. */
function ResultSheet() {
  return (
    <motion.figure
      className="card"
      aria-labelledby="sheet-caption"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease }}
    >
      <figcaption id="sheet-caption" className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-3">
        <span className="text-sm font-medium">Vibrant America, 2025</span>
        <span className="font-mono text-xs text-ink-muted">Result · basis</span>
      </figcaption>
      <dl className="divide-y divide-line">
        {hero.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.06, ease }}
            className="grid grid-cols-[5.5rem_1fr] items-start gap-4 px-5 py-4 transition-colors duration-150 first:rounded-t-none last:rounded-b-2xl hover:bg-raised/60 sm:grid-cols-[6.5rem_1fr]"
          >
            <dt className="text-[28px] font-medium leading-none tracking-tight">
              <CountUp value={s.value} delay={0.5 + i * 0.06} />
            </dt>
            <dd className="flex flex-col items-start gap-2 text-sm leading-snug text-ink-body">
              <span>{s.label}</span>
              <EvidenceFlag flag={s.flag} />
            </dd>
          </motion.div>
        ))}
      </dl>
    </motion.figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="pb-12 pt-24 md:pb-16 md:pt-32">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_26rem] lg:gap-16">
        <div>
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <Avatar />
            <p className="text-sm leading-snug text-ink-muted">
              {profile.role} at {profile.company}
              <br />
              {profile.location} · {profile.relocation}
            </p>
          </motion.div>

          <h1 className="title-xl mt-6">
            <Words text={profile.name} />
          </h1>
          <motion.p
            className="mt-3 text-lg text-ink-body md:text-xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3, ease }}
          >
            {profile.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38, ease }}
          >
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

        <ResultSheet />
      </div>
    </section>
  );
}
