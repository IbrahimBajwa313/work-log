export type WorkLogArea = "work" | "deen" | "fitness";

export type WorkLogAreaColorSet = {
  color: string;
  border: string;
  softBg: string;
  btnText: string;
};

/**
 * Work / deen / fitness palette — black-and-white theme, so areas differ by brightness.
 */
export const WORK_LOG_AREA_COLORS: Record<WorkLogArea, WorkLogAreaColorSet> = {
  work: {
    color: "rgb(var(--fg))",
    border: "rgb(var(--fg)/0.34)",
    softBg: "rgb(var(--fg)/0.12)",
    btnText: "rgb(var(--bg))",
  },
  deen: {
    color: "rgb(var(--n-400))",
    border: "rgb(var(--fg)/0.34)",
    softBg: "rgb(var(--fg)/0.12)",
    btnText: "rgb(var(--bg))",
  },
  fitness: {
    color: "rgb(var(--n-500))",
    border: "rgb(var(--fg)/0.34)",
    softBg: "rgb(var(--fg)/0.12)",
    btnText: "rgb(var(--bg))",
  },
};

export const WORK_LOG_CUSTOM_PLAN_COLOR = "rgb(var(--n-400))";

export function workLogAreaColor(area: WorkLogArea): string {
  return WORK_LOG_AREA_COLORS[area].color;
}

export function workLogAreaColorForKind(kind: string | undefined): string {
  if (kind === "deen") return WORK_LOG_AREA_COLORS.deen.color;
  if (kind === "fitness") return WORK_LOG_AREA_COLORS.fitness.color;
  if (kind === "work") return WORK_LOG_AREA_COLORS.work.color;
  return WORK_LOG_CUSTOM_PLAN_COLOR;
}

export function workLogAreaColorsForKind(
  kind: string | undefined
): WorkLogAreaColorSet | { color: string; border: string; softBg: string; btnText: string } {
  if (kind === "deen") return WORK_LOG_AREA_COLORS.deen;
  if (kind === "fitness") return WORK_LOG_AREA_COLORS.fitness;
  if (kind === "work") return WORK_LOG_AREA_COLORS.work;
  return {
    color: WORK_LOG_CUSTOM_PLAN_COLOR,
    border: "rgb(var(--fg)/0.34)",
    softBg: "rgb(var(--fg)/0.12)",
    btnText: "rgb(var(--bg))",
  };
}
