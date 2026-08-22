"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-6">
      <Card className="w-full max-w-md">
        <CardHeader><CardTitle>Something went wrong</CardTitle></CardHeader>
        <CardContent className="space-y-4"><p className="text-sm text-muted-foreground">We could not load this finance view.</p><Button onClick={reset}>Try again</Button></CardContent>
      </Card>
    </main>
  );
}
