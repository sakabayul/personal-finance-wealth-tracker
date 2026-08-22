import { AlertTriangle, CheckCircle2, CircleAlert, Lightbulb, Trophy } from "lucide-react";
import type { FinancialInsight, InsightType } from "@/models/finance";
import { formatDate, formatPercentage } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const labels: Record<InsightType, string> = { positive: "Positive", warning: "Warning", neutral: "Neutral", milestone: "Milestone" };
const icons: Record<InsightType, typeof Lightbulb> = { positive: CheckCircle2, warning: AlertTriangle, neutral: CircleAlert, milestone: Trophy };
export function InsightsView({ insights }: { insights: FinancialInsight[] }) {
  return <main className="mx-auto w-full max-w-5xl space-y-6 px-6 py-8 lg:px-10"><div><h1 className="text-3xl font-semibold tracking-tight">Financial insights</h1><p className="mt-1 text-muted-foreground">Simple signals from your financial activity.</p></div><div className="grid gap-4 sm:grid-cols-2">{insights.map((insight) => { const Icon = icons[insight.type]; return <Card key={insight.id}><CardHeader className="flex flex-row items-start gap-4"><span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted"><Icon className="size-5" aria-hidden="true" /></span><div className="space-y-1"><div className="flex flex-wrap items-center gap-2"><CardTitle className="text-base">{insight.title}</CardTitle><Badge variant={insight.type === "warning" ? "destructive" : "secondary"}>{labels[insight.type]}</Badge></div><CardDescription>{formatDate(insight.createdAt)}</CardDescription></div></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">{insight.description}</p>{insight.metric !== undefined && <p className="mt-4 text-sm font-semibold">Metric: {insight.type === "positive" ? formatPercentage(insight.metric) : insight.type === "milestone" ? formatPercentage(insight.metric) : insight.metric}</p>}</CardContent></Card>; })}</div></main>;
}
