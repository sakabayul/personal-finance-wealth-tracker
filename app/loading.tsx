import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8" aria-busy="true" aria-label="Loading finance dashboard">
      <div className="h-10 w-64 animate-pulse rounded-md bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Card key={index}><CardHeader><div className="h-4 w-24 animate-pulse rounded bg-muted" /></CardHeader><CardContent><div className="h-7 w-32 animate-pulse rounded bg-muted" /></CardContent></Card>
        ))}
      </div>
    </main>
  );
}
