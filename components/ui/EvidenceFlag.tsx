import { flagClass, flagTitle, type Flag } from "@/lib/accent";

export default function EvidenceFlag({ flag }: { flag: Flag }) {
  return (
    <span
      title={flagTitle[flag]}
      className={`inline-flex h-5 shrink-0 items-center rounded border px-1.5 font-mono text-xs leading-none ${flagClass(flag)}`}
    >
      <span className="sr-only">Evidence: </span>
      {flag}
    </span>
  );
}
