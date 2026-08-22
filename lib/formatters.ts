export function formatCurrency(value: number, currency = "IDR"): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
}

export function formatPercentage(value: number): string {
  return `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(value)}%`;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(value));
}

export function formatRelativeDate(value: string, referenceDate = new Date()): string {
  const differenceInDays = Math.round((new Date(value).getTime() - referenceDate.getTime()) / 86400000);
  return new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" }).format(differenceInDays, "day");
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}
