"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { sceneData, type VibrantSceneId } from "@/data/story";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Each scene's visual is drawn as a result sheet: a quiet frame, mono labels,
 * a muted grid, and the accent on the one series that matters. Bars draw in once
 * when the scene opens; nothing loops.
 */
function Sheet({ title, meta, children }: { title: string; meta?: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col rounded-md border border-line bg-canvas">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3">
        <span className="text-sm font-medium">{title}</span>
        {meta && <span className="text-right font-mono text-xs text-ink-muted">{meta}</span>}
      </figcaption>
      <div className="flex flex-1 flex-col gap-5 p-4">{children}</div>
    </figure>
  );
}

function Bar({ pct, tone, delay = 0 }: { pct: number; tone: "accent" | "neutral"; delay?: number }) {
  return (
    <div className="h-2 min-w-0 flex-1 rounded-sm bg-raised">
      <motion.div
        className={`h-full origin-left rounded-sm ${tone === "accent" ? "bg-accent" : "bg-ink-muted/45"}`}
        style={{ width: `${pct}%` }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay, ease }}
      />
    </div>
  );
}

function Flow({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          {i > 0 && <ArrowRight className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden />}
          <span className="rounded border border-line bg-paper px-2 py-1">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function FoundationVisual() {
  const d = sceneData.foundation;
  return (
    <Sheet title="Analytics stack" meta="Live">
      <ol className="relative">
        <span className="absolute bottom-4 left-[11px] top-4 w-px bg-line-strong" aria-hidden />
        {d.stack.map((s, i) => {
          const key = s.name === "Cube.js";
          return (
            <li key={s.name} className="relative flex items-center gap-3 py-2">
              <span
                className={`relative grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-xs ${
                  key ? "border-accent bg-accent text-white" : "border-line-strong bg-paper text-ink-muted"
                }`}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 text-[15px] font-medium">{s.name}</span>
              <span className="shrink-0 text-right text-sm text-ink-body">{s.role}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-auto flex gap-2 border-t border-line pt-4 text-sm text-ink-body">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden />
        Data contracts with IT catch column, type and naming changes before they break a report.
      </p>
    </Sheet>
  );
}

function AttributionVisual() {
  const d = sceneData.attribution;
  const pct = (d.tracked / d.total) * 100;
  return (
    <Sheet title="2025 revenue" meta="Tracked, not incremental">
      <div>
        <div className="relative h-8 overflow-hidden rounded bg-raised">
          <motion.div
            className="h-full origin-left bg-accent"
            style={{ width: `${pct}%` }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, ease }}
          />
        </div>
        <div className="mt-2 flex justify-between gap-4 text-sm">
          <span className="text-accent-deep">
            <span className="font-medium tabular-nums">~${d.tracked}M</span> traced to touchpoints
          </span>
          <span className="text-ink-muted tabular-nums">${d.total}M total</span>
        </div>
      </div>
      <dl className="mt-auto divide-y divide-line border-t border-line">
        {d.metrics.map((m) => (
          <div key={m.k} className="grid grid-cols-[3.5rem_1fr] gap-3 py-3">
            <dt className="font-mono text-sm font-medium">{m.k}</dt>
            <dd className="text-sm text-ink-body">{m.line}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}

function DiagnosisVisual() {
  const d = sceneData.diagnosis;
  const max = 25;
  const fmt = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)}%`;

  const Diverging = ({ v, tone, delay }: { v: number; tone: "accent" | "neutral"; delay: number }) => {
    const w = (Math.abs(v) / max) * 50;
    return (
      <div className="relative h-2.5 flex-1">
        <span className="absolute inset-y-[-4px] left-1/2 w-px bg-line-strong" aria-hidden />
        <motion.span
          className={`absolute inset-y-0 rounded-sm ${tone === "accent" ? "bg-accent" : "bg-ink-muted/45"} ${
            v >= 0 ? "origin-left" : "origin-right"
          }`}
          style={v >= 0 ? { left: "50%", width: `${w}%` } : { right: "50%", width: `${w}%` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay, ease }}
        />
      </div>
    );
  };

  return (
    <Sheet title="Growth vs last year, four markets" meta="Q1 · Q2">
      <div className="flex gap-4 text-xs text-ink-body">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-3 rounded-sm bg-ink-muted/45" aria-hidden /> Q1
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-3 rounded-sm bg-accent" aria-hidden /> Q2
        </span>
      </div>
      <div className="space-y-4">
        {d.rows.map((r, i) => (
          <div key={r.label}>
            <p className="text-sm font-medium">{r.label}</p>
            {[
              { q: "Q1", v: r.q1, tone: "neutral" as const },
              { q: "Q2", v: r.q2, tone: "accent" as const },
            ].map((b, j) => (
              <div key={b.q} className="mt-1.5 flex items-center gap-3">
                <span className="w-6 font-mono text-xs text-ink-muted">{b.q}</span>
                <Diverging v={b.v} tone={b.tone} delay={0.05 * (i * 2 + j)} />
                <span
                  className={`w-14 text-right font-mono text-xs tabular-nums ${
                    b.tone === "accent" ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {fmt(b.v)}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4">
        <div>
          <dt className="text-sm text-ink-body">New signups, Q2 vs last year</dt>
          <dd className="mt-1 text-2xl font-medium tabular-nums">−{Math.abs(d.signups)}%</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-body">Lifetime value, top vs bottom tier by order 10</dt>
          <dd className="mt-1 text-2xl font-medium tabular-nums">{d.ltv}×</dd>
        </div>
      </dl>
    </Sheet>
  );
}

function CrmVisual() {
  const d = sceneData.crm;
  return (
    <Sheet title="Customer health in HubSpot" meta="Synced from the warehouse">
      <Flow steps={d.flow} />
      <div>
        <p className="text-sm text-ink-body">11 health signals</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {d.signals.map((s) => (
            <li key={s} className="rounded border border-line bg-paper px-2 py-1 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto border-t border-line pt-4">
        <p className="text-sm text-ink-body">Account priority tiers in each rep&apos;s view</p>
        <ol className="mt-2 grid grid-cols-3 gap-2">
          {d.tiers.map((t, i) => (
            <li
              key={t}
              className={`rounded border px-2 py-2 text-center text-sm ${
                i === 0 ? "border-accent/30 bg-accent-soft text-accent-deep" : "border-line bg-paper"
              }`}
            >
              {t}
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  );
}

function ReportingVisual() {
  const d = sceneData.reporting;
  const total = d.audience.reduce((a, b) => a + b.count, 0);
  const tones = ["bg-accent", "bg-ink-muted/60", "bg-ink-muted/30"];
  return (
    <Sheet title="Revenue email cadence" meta="Live">
      <dl className="divide-y divide-line border-y border-line">
        {d.rhythm.map((r) => (
          <div key={r.name} className="grid grid-cols-[4.5rem_1fr] gap-3 py-3">
            <dt className="text-sm font-medium">{r.name}</dt>
            <dd className="text-sm text-ink-body">{r.note}</dd>
          </div>
        ))}
      </dl>
      <p className="flex gap-2 text-sm text-ink-body">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
        A send is held when its totals don&apos;t match the database.
      </p>
      <div className="mt-auto">
        <p className="text-sm text-ink-body">
          <span className="font-medium tabular-nums text-ink">{total}</span> readers
        </p>
        <div className="mt-2 flex h-3 gap-0.5 overflow-hidden rounded-sm">
          {d.audience.map((a, i) => (
            <motion.span
              key={a.role}
              className={`h-full origin-left ${tones[i]}`}
              style={{ width: `${(a.count / total) * 100}%`, minWidth: 8 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease }}
            />
          ))}
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-body">
          {d.audience.map((a, i) => (
            <li key={a.role} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-sm ${tones[i]}`} aria-hidden />
              {a.role} <span className="font-mono tabular-nums text-ink-muted">{a.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}

function SlackVisual() {
  const d = sceneData.slack;
  return (
    <Sheet title="Tokens per query" meta="Indexed, before = 100">
      <div className="space-y-4">
        {[
          { t: "Without the metric layer", v: d.tokens.before, tone: "neutral" as const },
          { t: "With the Cube.js layer", v: d.tokens.after, tone: "accent" as const },
        ].map((b, i) => (
          <div key={b.t}>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-ink-body">{b.t}</span>
              <span className="font-mono tabular-nums">{i === 1 ? "~" : ""}{b.v}</span>
            </div>
            <div className="mt-1.5 flex">
              <Bar pct={b.v} tone={b.tone} delay={i * 0.1} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-line pt-4">
        <p className="text-sm text-ink-body">How a question is answered</p>
        <div className="mt-2">
          <Flow steps={d.path} />
        </div>
      </div>
    </Sheet>
  );
}

function AlertsVisual() {
  const d = sceneData.alerts;
  return (
    <Sheet title="Turnaround, 75th percentile" meta={d.window}>
      <div className="space-y-5">
        {d.rows.map((r, i) => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm font-medium">{r.label}</p>
              <p className="font-mono text-xs tabular-nums text-accent-deep">{r.delta}</p>
            </div>
            {[
              { t: "Before", v: r.before, tone: "neutral" as const },
              { t: "After", v: r.after, tone: "accent" as const },
            ].map((b, j) => (
              <div key={b.t} className="mt-1.5 flex items-center gap-3">
                <span className="w-12 text-xs text-ink-muted">{b.t}</span>
                <Bar pct={(b.v / r.before) * 100} tone={b.tone} delay={0.05 * (i * 2 + j)} />
                <span className="w-12 text-right font-mono text-xs tabular-nums">{b.v}h</span>
              </div>
            ))}
          </div>
        ))}
        <p className="text-xs text-ink-muted">Each pair is scaled to its own before value.</p>
      </div>
      <div className="mt-auto border-t border-line pt-4">
        <Flow steps={d.flow} />
      </div>
    </Sheet>
  );
}

export default function SceneVisual({ id }: { id: VibrantSceneId }) {
  switch (id) {
    case "foundation":
      return <FoundationVisual />;
    case "attribution":
      return <AttributionVisual />;
    case "diagnosis":
      return <DiagnosisVisual />;
    case "crm":
      return <CrmVisual />;
    case "reporting":
      return <ReportingVisual />;
    case "slack":
      return <SlackVisual />;
    case "alerts":
      return <AlertsVisual />;
  }
}
