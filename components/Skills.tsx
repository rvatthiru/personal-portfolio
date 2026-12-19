"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience, skillKeys, skills, vibrantScenes, type VibrantSceneId } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

function keysFor(skill: string) {
  return (skillKeys[skill] ?? [skill.toLowerCase()]).map((k) => k.toLowerCase());
}

/** Where a skill shows up: the Vibrant America projects and the earlier roles. */
function usage(skill: string) {
  const keys = keysFor(skill);
  if (!keys.length) return { scenes: [], roles: [] };
  const has = (text: string) => keys.some((k) => text.toLowerCase().includes(k));
  return {
    scenes: vibrantScenes.filter((s) => s.tools.some(has) || has(`${s.action} ${s.result}`)),
    roles: experience.filter((r) => r.bullets.some(has)),
  };
}

export default function Skills() {
  const [sel, setSel] = useState<string | null>(null);
  const found = useMemo(() => (sel ? usage(sel) : null), [sel]);

  const goToScene = (id: VibrantSceneId) => {
    window.dispatchEvent(new CustomEvent("vibrant:select", { detail: id }));
  };

  return (
    <section id="skills" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          label="Toolkit"
          title="Skills"
          intro="Select a skill to see where I used it."
        />

        <Reveal>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((g) => (
              <div key={g.name}>
                <dt className="border-b border-line pb-2 text-sm font-medium">{g.name}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((item) => {
                      const on = sel === item;
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => setSel(on ? null : item)}
                            className={`rounded-md border px-2 py-1 text-sm transition-colors duration-150 ${
                              on
                                ? "border-accent bg-accent text-white"
                                : "border-line bg-paper text-ink-body hover:border-line-strong hover:text-ink"
                            }`}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div aria-live="polite" className="mt-6">
          <AnimatePresence mode="wait">
            {sel && found && (
              <motion.div
                key={sel}
                data-testid="skill-usage"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease }}
                className="card p-5"
              >
                <p className="text-sm font-medium">Where I used {sel}</p>
                {found.scenes.length === 0 && found.roles.length === 0 ? (
                  <p className="mt-2 text-sm text-ink-body">Not tied to one project listed here.</p>
                ) : (
                  <div className="mt-3 grid gap-6 sm:grid-cols-2">
                    {found.scenes.length > 0 && (
                      <div>
                        <p className="text-sm text-ink-muted">At Vibrant America</p>
                        <ul className="mt-2 space-y-1.5">
                          {found.scenes.map((s) => (
                            <li key={s.id}>
                              <a
                                href="#vibrant"
                                onClick={() => goToScene(s.id)}
                                className="link text-[15px] text-ink-body hover:text-ink"
                              >
                                {s.tab}: {s.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {found.roles.length > 0 && (
                      <div>
                        <p className="text-sm text-ink-muted">Earlier roles</p>
                        <ul className="mt-2 space-y-1.5">
                          {found.roles.map((r) => (
                            <li key={r.company} className="text-[15px] text-ink-body">
                              {r.company}
                              <span className="text-ink-muted"> · {r.role}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
