"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import SectionHeading from "@/components/ui/SectionHeading";
import SceneVisual from "@/components/vibrant/Visuals";
import { vibrant, vibrantScenes } from "@/data/story";

export default function VibrantAmerica() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = vibrantScenes[active];

  const select = (index: number, focus = false) => {
    const next = (index + vibrantScenes.length) % vibrantScenes.length;
    setActive(next);
    if (focus) {
      const el = tabRefs.current[next];
      el?.focus();
      el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1, true),
      ArrowDown: () => select(active + 1, true),
      ArrowLeft: () => select(active - 1, true),
      ArrowUp: () => select(active - 1, true),
      Home: () => select(0, true),
      End: () => select(vibrantScenes.length - 1, true),
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      run();
    }
  };

  const blocks = [
    { label: "Problem", body: scene.situation },
    { label: "What I did", body: scene.action },
    { label: "Result", body: scene.result },
  ];

  return (
    <section id="vibrant" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading label={`Current role · ${vibrant.period}`} title="Vibrant America" />

        <article className="mt-6 grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-12">
          <header>
            <h3 className="text-lg font-medium">{vibrant.role}</h3>
            <p className="text-base text-ink-body">{vibrant.focus}</p>
            <p className="mt-2 text-sm text-ink-muted">
              {vibrant.location} · {vibrant.context}
            </p>
          </header>
          <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            {vibrant.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-ink-body">
                <span className="mt-[9px] h-1 w-1 shrink-0 bg-ink-muted" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </article>

        <h3 id="built-heading" className="mt-12 text-lg font-medium">
          What I built
        </h3>
        <div className="mt-4 grid gap-4 xl:grid-cols-[14rem_1fr] xl:gap-6">
          <div
            role="tablist"
            aria-labelledby="built-heading"
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 md:-mx-8 md:px-8 xl:mx-0 xl:flex-col xl:overflow-visible xl:px-0 xl:pb-0"
          >
            {vibrantScenes.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`vtab-${s.id}`}
                  aria-selected={selected}
                  aria-controls="vpanel"
                  tabIndex={selected ? 0 : -1}
                  type="button"
                  onClick={() => select(i)}
                  className={`flex h-10 shrink-0 items-center justify-between gap-4 rounded-lg border px-3 text-left text-sm transition-colors duration-150 ${
                    selected
                      ? "border-line bg-paper text-ink shadow-sm"
                      : "border-transparent text-ink-body hover:bg-raised hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-accent" : "bg-transparent"}`}
                      aria-hidden
                    />
                    {s.tab}
                  </span>
                  <span className="hidden font-mono text-xs tabular-nums text-ink-muted xl:block" aria-hidden>
                    {s.metric.value}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="vpanel"
            aria-labelledby={`vtab-${scene.id}`}
            tabIndex={0}
            className="card min-w-0 p-5 md:p-6"
          >
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-[28px] font-medium leading-none tabular-nums tracking-tight">
                    {scene.metric.value}
                  </span>
                  <span className="text-sm text-ink-body">{scene.metric.label}</span>
                  <EvidenceFlag flag={scene.metric.flag} />
                </div>
                <h4 className="mt-4 text-xl font-medium leading-snug">{scene.title}</h4>

                <dl className="mt-4 space-y-3">
                  {blocks.map((b) => (
                    <div key={b.label} className="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
                      <dt className="text-sm font-medium text-ink-muted sm:pt-px">{b.label}</dt>
                      <dd className="text-[15px] leading-relaxed text-ink-body">{b.body}</dd>
                    </div>
                  ))}
                </dl>

                {scene.caveat && (
                  <p className="mt-4 border-l-2 border-line-strong pl-3 text-sm text-ink-body">{scene.caveat}</p>
                )}

                <p className="mt-4 font-mono text-xs text-ink-muted">
                  <span className="sr-only">Tools: </span>
                  {scene.tools.join(" · ")}
                </p>
              </div>

              <div className="min-w-0">
                <SceneVisual id={scene.id} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
