"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/story";

/** A rail that fills as you scroll, and a dot per role that turns on once you reach it. */
export default function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });

  return (
    <section id="experience" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading label="Before Vibrant America" title="Experience and education" />

        <ol ref={list} className="relative mt-8 divide-y divide-line border-y border-line">
          <span aria-hidden className="absolute inset-y-0 left-[calc(11rem+1rem)] hidden w-px bg-line-strong/70 md:block" />
          <motion.span
            aria-hidden
            data-testid="timeline-fill"
            className="absolute inset-y-0 left-[calc(11rem+1rem)] hidden w-px origin-top bg-accent md:block"
            style={{ scaleY: scrollYProgress }}
          />
          {experience.map((r) => (
            <li
              key={r.company + r.period}
              className="group relative grid gap-2 py-6 transition-colors duration-150 md:grid-cols-[11rem_1fr] md:gap-8 md:hover:bg-paper/50"
            >
              <motion.span
                aria-hidden
                className="absolute left-[calc(11rem+1rem-3px)] top-[34px] hidden h-[7px] w-[7px] rounded-full border border-line-strong bg-canvas md:block"
                initial={{ backgroundColor: "#F7F4EE", borderColor: "rgba(31,27,22,0.2)" }}
                whileInView={{ backgroundColor: "#0E6B5C", borderColor: "#0E6B5C" }}
                viewport={{ once: true, margin: "0px 0px -55% 0px" }}
                transition={{ duration: 0.25 }}
              />
              <p className="font-mono text-sm tabular-nums text-ink-muted md:pt-0.5">{r.period}</p>
              <div className="min-w-0 md:pl-4">
                <h3 className="text-base font-medium">{r.role}</h3>
                <p className="text-sm text-ink-body">
                  {r.company} · {r.location}
                  {r.kind === "education" && <span className="text-ink-muted"> · Education</span>}
                </p>
                <ul className="mt-3 space-y-2">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-ink-body">
                      <span className="mt-[9px] h-1 w-1 shrink-0 bg-ink-muted" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
