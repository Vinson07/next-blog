import { FolderOpen } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
  { name: "前端工程", count: 26, desc: "组件化、构建体系、性能优化" },
  { name: "AI 开发", count: 18, desc: "模型接入、Agent、工作流编排" },
  { name: "后端实践", count: 15, desc: "Node.js、缓存、微服务架构" },
  { name: "设计系统", count: 12, desc: "Design Token、规范与落地" },
  { name: "DevOps", count: 10, desc: "部署、监控、CI/CD 自动化" },
  { name: "工具链", count: 9, desc: "编辑器、脚手架、效率工具" },
];

export default function CategoriesPage() {
  return (
    <main className="page-reveal mx-auto mt-5 max-w-[1360px] space-y-4 px-4 pb-10">
      <section className="rounded-2xl border border-border/60 bg-card px-5 py-4">
        <h1 className="font-serif text-2xl font-black tracking-tight">全部分类</h1>
        <p className="mt-1 text-sm text-muted-foreground">按主题浏览所有内容分类。</p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Card
            key={category.name}
            className="card-glow group rounded-2xl border-border/60 bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FolderOpen className="h-4 w-4 text-amber transition-transform duration-200 group-hover:scale-110" />
                {category.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{category.desc}</p>
              <Badge variant="secondary" className="rounded-full bg-amber/15 text-amber">
                {category.count} 篇文章
              </Badge>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
