import EvidenceFlag from "@/components/ui/EvidenceFlag";
import SectionHeading from "@/components/ui/SectionHeading";
import { moreWork, sideProjects } from "@/data/story";

export default function Projects() {
  return (
    <section id="projects" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          label="More work"
          title="Other projects"
          intro="Each number carries a flag that says how solid it is: measured, live, designed or only a scenario."
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {moreWork.map((w) => (
            <li key={w.title} className="card flex flex-col p-5">
              <h3 className="text-base font-medium">{w.title}</h3>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-medium leading-none tabular-nums tracking-tight">{w.stat}</span>
                <EvidenceFlag flag={w.flag} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">{w.line}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 text-base font-medium">Graduate school projects</h3>
        <ul className="mt-3 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {sideProjects.map((p) => (
            <li key={p.title} className="py-4 sm:px-5 sm:first:pl-0">
              <p className="text-[15px] font-medium">{p.title}</p>
              <p className="text-sm text-ink-body">{p.subtitle}</p>
              <p className="mt-2 font-mono text-xs tabular-nums text-ink-muted">{p.metric}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
