import { Hash } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tagGroups: [string, number][] = [
  ["Next.js", 18],
  ["TypeScript", 15],
  ["React", 14],
  ["Tailwind", 11],
  ["shadcn/ui", 9],
  ["Node.js", 12],
  ["AI Agent", 17],
  ["RAG", 8],
  ["Vercel", 7],
  ["Docker", 9],
  ["Redis", 8],
  ["Prompt", 10],
  ["Playwright", 6],
  ["Prisma", 7],
];

export default function TagsPage() {
  return (
    <main className="page-reveal mx-auto mt-5 max-w-[1360px] px-4 pb-10">
      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-2xl font-black tracking-tight">
            <Hash className="h-5 w-5 text-amber" />
            全部标签
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {tagGroups.map(([tag, count]) => (
              <Badge
                key={tag}
                variant="secondary"
                className="cursor-pointer rounded-full border border-border/60 bg-muted px-4 py-2 text-sm text-foreground/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background"
              >
                {tag} ({count})
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
