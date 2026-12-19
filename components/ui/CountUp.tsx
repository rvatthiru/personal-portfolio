"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// "$108M", "~$75M", "4.4×", "25+", "+$4,072", "~$2.8M/mo", "11.3%": one number with an optional prefix and suffix.
const SIMPLE = /^([~+−-]?\$?)(\d[\d,]*(?:\.\d+)?)([A-Za-z×%+/]*)$/;

/** Counts a figure up from zero when it scrolls into view. Text it cannot parse renders as is. */
export default function CountUp({ value, duration = 1.1, delay = 0 }: { value: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const m = SIMPLE.exec(value);
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const grouped = !!m && m[2].includes(",");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m) return;
    // Decided after mount so the server and the first client render agree.
    if (reduce) {
      setN(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setN,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target, duration, delay]);

  if (!m) return <>{value}</>;

  const text = n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouped,
  });

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {m[1]}
        {text}
        {m[3]}
      </span>
    </span>
  );
}
