import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/story";

export default function Experience() {
  return (
    <section id="experience" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading label="Before Vibrant America" title="Experience and education" />

        <ol className="mt-8 divide-y divide-line border-y border-line">
          {experience.map((r) => (
            <li key={r.company + r.period} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
              <p className="font-mono text-sm tabular-nums text-ink-muted md:pt-0.5">{r.period}</p>
              <div className="min-w-0">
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
