import { CalendarDays, FolderOpen, Flame, Tag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const archives = [
  { month: "2026-03", count: 12 },
  { month: "2026-02", count: 18 },
  { month: "2026-01", count: 10 },
  { month: "2025-12", count: 14 },
];

const posts = Array.from({ length: 12 }).map((_, i) => ({
  title: `技术归档文章 #${i + 1}`,
  excerpt: "围绕 Next.js、AI 工程化、前端架构的实战总结与复盘。",
  date: `2026-03-${String(Math.max(1, 12 - i)).padStart(2, "0")}`,
  category: i % 2 === 0 ? "前端工程" : "AI 开发",
  tags: ["Next.js", "TypeScript", "工程化"],
}));

export default function ArchivesPage() {
  return (
    <main className="page-reveal mx-auto mt-5 grid max-w-[1360px] grid-cols-1 gap-4 px-4 pb-10 lg:grid-cols-[1fr_320px]">
      <section className="space-y-3">
        <Card className="rounded-2xl border-border/60 bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-serif text-2xl font-black tracking-tight">全部文章</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">按时间顺序浏览所有文章归档。</CardContent>
        </Card>

        {posts.map((post) => (
          <Card
            key={post.title}
            className="card-glow rounded-2xl border-border/60 bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{post.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FolderOpen className="h-3.5 w-3.5" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  {post.tags.join(" · ")}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <aside className="space-y-4">
        <Card className="rounded-2xl border-border/60 bg-card shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">归档统计</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {archives.map((item) => (
              <div
                key={item.month}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-muted px-3 py-2"
              >
                <span className="text-muted-foreground">{item.month}</span>
                <Badge variant="secondary" className="bg-amber/15 text-amber">{item.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 bg-foreground text-background shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <Flame className="h-4 w-4 text-[#e0915a]" />
              本周热门
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm opacity-70">
            <p>1. RAG 架构重构：向量与缓存协同</p>
            <p>2. App Router 与 Server Actions 最佳实践</p>
            <p>3. Prompt 版本管理体系搭建</p>
          </CardContent>
        </Card>
      </aside>
    </main>
  );
}
