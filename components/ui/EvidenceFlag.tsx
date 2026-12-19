"use client";

import { useId, useRef, useState } from "react";
import { flagClass, flagTitle, type Flag } from "@/lib/accent";

const TIP_WIDTH = 224; // w-56

/** The evidence flag. Hover or focus it to read what the flag means. */
export default function EvidenceFlag({ flag }: { flag: Flag }) {
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const [alignRight, setAlignRight] = useState(false);

  // Open toward the side that has room, so the tip never runs off a phone screen.
  const place = () => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setAlignRight(r.left + TIP_WIDTH > window.innerWidth - 16);
  };

  return (
    <span ref={ref} className="group relative inline-flex" onMouseEnter={place} onFocus={place}>
      <span
        tabIndex={0}
        aria-describedby={id}
        className={`inline-flex h-5 shrink-0 cursor-help items-center rounded border px-1.5 font-mono text-xs leading-none ${flagClass(flag)}`}
      >
        <span className="sr-only">Evidence: </span>
        {flag}
      </span>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-20 mb-1.5 hidden w-56 rounded-md bg-ink px-2.5 py-1.5 text-xs leading-snug text-paper group-focus-within:block group-hover:block ${
          alignRight ? "right-0" : "left-0"
        }`}
      >
        {flagTitle[flag]}
      </span>
    </span>
  );
}
