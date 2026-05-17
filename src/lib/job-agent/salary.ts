import type { Salary } from "./types";

const moneyPattern =
  /\$?\s*(\d{2,3}(?:,\d{3})?|\d{2,3}(?:\.\d+)?)\s*(k|K|000)?/g;

function normalizeAmount(value: string, suffix: string | undefined, period: Salary["period"]) {
  const numeric = Number(value.replace(",", ""));
  if (!Number.isFinite(numeric)) return null;
  if (suffix?.toLowerCase() === "k") return Math.round(numeric * 1000);
  if (suffix === "000") return Math.round(numeric * 1000);
  if (period === "year" && numeric < 1000 && numeric >= 40) return Math.round(numeric * 1000);
  return Math.round(numeric);
}

export function parseSalary(input: string | null | undefined): Salary {
  const raw = input?.replace(/\s+/g, " ").trim() || null;
  if (!raw) {
    return { min: null, max: null, currency: "unknown", period: "unknown", raw: null };
  }

  const lower = raw.toLowerCase();
  const period = lower.includes("hour") || lower.includes("/hr") ? "hour" : "year";
  const amounts: number[] = [];
  for (const match of raw.matchAll(moneyPattern)) {
    const amount = normalizeAmount(match[1], match[2], period);
    if (amount) amounts.push(amount);
  }

  if (amounts.length === 0) {
    return { min: null, max: null, currency: "unknown", period: "unknown", raw };
  }

  const annualized = amounts.map((amount) =>
    period === "hour" && amount < 1000 ? Math.round(amount * 2080) : amount,
  );

  return {
    min: Math.min(...annualized),
    max: Math.max(...annualized),
    currency: lower.includes("$") || lower.includes("usd") ? "USD" : "unknown",
    period,
    raw,
  };
}

export function isBelowSalaryFloor(salary: Salary, floor: number) {
  return salary.max !== null && salary.max < floor;
}

export function formatSalary(salary: Salary) {
  if (!salary.raw && salary.min === null && salary.max === null) return "Salary not listed";
  if (salary.min !== null && salary.max !== null && salary.min !== salary.max) {
    return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()}`;
  }
  if (salary.min !== null) return `$${salary.min.toLocaleString()}+`;
  return salary.raw ?? "Salary not listed";
}
