type SectionHeadingProps = {
  label: string;
  title: string;
  intro?: string;
  id?: string;
};

/** Section header: a quiet sentence-case label above a serif title. */
export default function SectionHeading({ label, title, intro, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm text-ink-muted">{label}</p>
      <h2 id={id} className="title-md mt-1">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-ink-body">{intro}</p>}
    </div>
  );
}
