"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import { hero, profile } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

/** The hero visual: the headline numbers set like a lab result sheet, each with its evidence flag. */
function ResultSheet() {
  return (
    <figure className="card overflow-hidden" aria-labelledby="sheet-caption">
      <figcaption
        id="sheet-caption"
        className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-3"
      >
        <span className="text-sm font-medium">Vibrant America, 2025</span>
        <span className="font-mono text-xs text-ink-muted">Result · basis</span>
      </figcaption>
      <dl className="divide-y divide-line">
        {hero.stats.map((s) => (
          <div key={s.label} className="grid grid-cols-[5.5rem_1fr] items-start gap-4 px-5 py-4 sm:grid-cols-[6.5rem_1fr]">
            <dt className="text-[28px] font-medium leading-none tabular-nums tracking-tight">{s.value}</dt>
            <dd className="flex flex-col items-start gap-2 text-sm leading-snug text-ink-body">
              <span>{s.label}</span>
              <EvidenceFlag flag={s.flag} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="pb-12 pt-24 md:pb-16 md:pt-32">
      <motion.div
        className="container-x grid items-center gap-10 lg:grid-cols-[1fr_26rem] lg:gap-16"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease }}
      >
        <div>
          <p className="text-sm text-ink-muted">
            {profile.company} · {profile.location} · {profile.relocation}
          </p>
          <h1 className="title-xl mt-3">{profile.name}</h1>
          <p className="mt-3 text-lg text-ink-body md:text-xl">
            {profile.role} <span className="text-ink-muted">·</span> {profile.focus}
          </p>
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
        </div>

        <ResultSheet />
      </motion.div>
    </section>
  );
}
