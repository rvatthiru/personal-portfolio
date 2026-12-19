"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import CountUp from "@/components/ui/CountUp";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { flagTitle, type Flag } from "@/lib/accent";
import { moreWork, sideProjects } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;
const flags = Array.from(new Set(moreWork.map((w) => w.flag))) as Flag[];

export default function Projects() {
  const [filter, setFilter] = useState<Flag | "All">("All");
  const shown = moreWork.filter((w) => filter === "All" || w.flag === filter);

  return (
    <section id="projects" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          label="More work"
          title="Other projects"
          intro="Each number carries a flag that says how solid it is. Filter by flag to see only the measured results, or only the scenarios."
        />

        <div role="group" aria-label="Filter projects by evidence flag" className="mt-6 flex flex-wrap gap-2">
          {(["All", ...flags] as const).map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                title={f === "All" ? "Show every project" : flagTitle[f]}
                onClick={() => setFilter(f)}
                className={`h-8 rounded-lg border px-3 text-sm transition-colors duration-150 ${
                  on
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong bg-paper text-ink-body hover:bg-raised hover:text-ink"
                }`}
              >
                {f}
                {f !== "All" && (
                  <span className="ml-1.5 font-mono text-xs opacity-70">{moreWork.filter((w) => w.flag === f).length}</span>
                )}
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2" data-testid="project-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((w) => (
              <motion.li
                key={w.title}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease }}
                className="card flex flex-col p-5 transition-colors duration-150 hover:border-line-strong"
              >
                <h3 className="text-base font-medium">{w.title}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="text-2xl font-medium leading-none tracking-tight">
                    <CountUp value={w.stat} />
                  </span>
                  <EvidenceFlag flag={w.flag} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-body">{w.line}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal>
          <h3 className="mt-10 text-base font-medium">Graduate school projects</h3>
          <ul className="mt-3 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {sideProjects.map((p) => (
              <li key={p.title} className="py-4 transition-colors duration-150 hover:bg-paper/50 sm:px-5 sm:first:pl-0">
                <p className="text-[15px] font-medium">{p.title}</p>
                <p className="text-sm text-ink-body">{p.subtitle}</p>
                <p className="mt-2 font-mono text-xs tabular-nums text-ink-muted">{p.metric}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
