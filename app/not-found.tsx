import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-6">
      <Card className="w-full max-w-md">
        <CardHeader><CardTitle>Page not found</CardTitle></CardHeader>
        <CardContent><Button asChild><Link href="/">Back to dashboard</Link></Button></CardContent>
      </Card>
    </main>
  );
}
