import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/story";

export default function Skills() {
  return (
    <section id="skills" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading label="Toolkit" title="Skills" />

        <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.name}>
              <dt className="border-b border-line pb-2 text-sm font-medium">{g.name}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-ink-body sm:block sm:space-y-1.5">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
