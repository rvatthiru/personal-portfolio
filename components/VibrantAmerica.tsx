"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import EvidenceFlag from "@/components/ui/EvidenceFlag";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SceneVisual from "@/components/vibrant/Visuals";
import { vibrant, vibrantScenes } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;
const TOUR_MS = 6000;
const iconBtn =
  "grid h-8 w-8 place-items-center rounded-lg border border-line bg-paper text-ink-body transition-colors duration-150 hover:bg-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-40";

export default function VibrantAmerica() {
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = vibrantScenes[active];
  const last = vibrantScenes.length - 1;

  const select = useCallback((index: number, focus = false) => {
    const next = (index + vibrantScenes.length) % vibrantScenes.length;
    setActive(next);
    if (focus) {
      const el = tabRefs.current[next];
      el?.focus();
      el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, []);

  // Any manual choice stops the tour.
  const choose = (index: number, focus = false) => {
    setTouring(false);
    select(index, focus);
  };

  // A tour is started by the visitor, plays through once and stops on the last scene.
  useEffect(() => {
    if (!touring) return;
    const t = setTimeout(() => {
      if (active >= last) setTouring(false);
      else setActive(active + 1);
    }, TOUR_MS);
    return () => clearTimeout(t);
  }, [touring, active, last]);

  // The skills section can send you to a scene.
  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = vibrantScenes.findIndex((s) => s.id === id);
      if (i >= 0) {
        setTouring(false);
        setActive(i);
      }
    };
    window.addEventListener("vibrant:select", onPick);
    return () => window.removeEventListener("vibrant:select", onPick);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => choose(active + 1, true),
      ArrowDown: () => choose(active + 1, true),
      ArrowLeft: () => choose(active - 1, true),
      ArrowUp: () => choose(active - 1, true),
      Home: () => choose(0, true),
      End: () => choose(last, true),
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

        <Reveal>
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
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
          <h3 id="built-heading" className="text-lg font-medium">
            What I built
          </h3>
          <p className="text-sm text-ink-muted">Pick a project, use the arrow keys, or play the tour</p>
        </div>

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
                  onClick={() => choose(i)}
                  className={`relative flex h-10 shrink-0 items-center justify-between gap-4 rounded-lg px-3 text-left text-sm transition-colors duration-150 ${
                    selected ? "text-ink" : "text-ink-body hover:bg-raised hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="vtab-pill"
                      className="absolute inset-0 rounded-lg border border-line bg-paper shadow-sm"
                      transition={{ duration: 0.25, ease }}
                    />
                  )}
                  <span className="relative flex items-center gap-2 whitespace-nowrap">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-150 ${
                        selected ? "bg-accent" : "bg-transparent"
                      }`}
                      aria-hidden
                    />
                    {s.tab}
                  </span>
                  <span className="relative hidden font-mono text-xs tabular-nums text-ink-muted xl:block" aria-hidden>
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
            <div className="mb-5 flex items-center gap-3">
              <div className="flex flex-1 gap-1" aria-hidden>
                {vibrantScenes.map((s, i) => (
                  <span key={s.id} className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-line-strong/60">
                    {i < active && <span className="absolute inset-0 bg-accent" />}
                    {i === active &&
                      (touring ? (
                        <motion.span
                          key={`tour-${active}`}
                          className="absolute inset-0 origin-left bg-accent"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: TOUR_MS / 1000, ease: "linear" }}
                        />
                      ) : (
                        <span className="absolute inset-0 bg-accent" />
                      ))}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs tabular-nums text-ink-muted" data-testid="scene-count">
                {active + 1} of {vibrantScenes.length}
              </span>
              <div className="flex gap-1.5">
                <button type="button" className={iconBtn} aria-label="Previous scene" onClick={() => choose(active - 1)}>
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button type="button" className={iconBtn} aria-label="Next scene" onClick={() => choose(active + 1)}>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className={iconBtn}
                  aria-label={touring ? "Pause tour" : "Play tour"}
                  aria-pressed={touring}
                  onClick={() => {
                    if (!touring && active >= last) setActive(0);
                    setTouring((t) => !t);
                  }}
                >
                  {touring ? (
                    <Pause className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Play className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease }}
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

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
                  {scene.tools.map((t) => (
                    <li key={t} className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-ink-body">
                      {t}
                    </li>
                  ))}
                </ul>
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
