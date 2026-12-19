/**
 * Evidence flags: the small tag after every number, like the H/L flag on a lab result.
 * Solid evidence reads in the accent; scenarios, designs and unmerged work read muted
 * with a dashed edge, so the strength of a claim is visible at a glance.
 */
export type Flag = "Measured" | "Tracked" | "Reported" | "Live" | "Restored" | "Scenario" | "Designed" | "PR open";

const strong: Flag[] = ["Measured", "Tracked", "Reported", "Live", "Restored"];

export const flagTitle: Record<Flag, string> = {
  Measured: "Measured before and after, or computed from the warehouse",
  Tracked: "Revenue traced to touchpoints, not incremental revenue",
  Reported: "Company figure",
  Live: "In daily use",
  Restored: "Visibility restored, not new revenue",
  Scenario: "A sizing scenario, not booked revenue",
  Designed: "Designed, not yet measured in production",
  "PR open": "Fix built; the pull request is not merged yet",
};

export function flagClass(flag: Flag) {
  return strong.includes(flag)
    ? "border-accent/25 bg-accent-soft text-accent-deep"
    : "border-dashed border-line-strong text-ink-body";
}
