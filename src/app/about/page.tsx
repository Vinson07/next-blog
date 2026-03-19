import { BookUser, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skills = ["Ae", "Figma", "Vue", "Node", "Zod", "Framer", "JS", "VS Code"];

const storyCards = [
  { title: "神烦老狗 | 现状", desc: "脑子里循环开发流程，手里落实执行细节。", dark: true },
  { title: "开启动力", desc: "做能沉淀的方法，写能复用的代码。", dark: false },
  { title: "远离徒步", desc: "减少无效忙碌，聚焦长期价值。", dark: false },
];

const statCards = [
  { label: "访问统计", value: "74 / 152 / 623" },
  { label: "文章总览", value: "107 / 199 / 72294" },
  { label: "建站时长", value: "1999" },
  { label: "计算机专业", value: "是" },
  { label: "互联网", value: "从业" },
];

const sponsors = [
  "RunJS.cn",
  "框架指南",
  "KeyWord",
  "算法路线",
  "云服务",
  "前端收藏",
  "CyberFuture",
  "视觉研究",
  "AI日报",
  "Node周刊",
  "LearnNextJS",
  "Leetland1024",
];

export default function AboutPage() {
  return (
    <main className="page-reveal mx-auto mt-5 max-w-[1360px] space-y-4 px-4 pb-10">
      <section className="rounded-2xl border border-border/60 bg-card px-5 py-4">
        <h1 className="font-serif text-2xl font-black tracking-tight">关于我</h1>
        <p className="mt-1 text-sm text-muted-foreground">持续输出前端、AI 工程化与效率工作流实践。</p>
      </section>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="items-center pb-3 text-center">
          <div className="mb-2 h-20 w-20 rounded-full bg-foreground/90 ring-4 ring-amber/20" />
          <CardTitle className="font-serif text-2xl font-black">神烦老狗</CardTitle>
        </CardHeader>
      </Card>

      <section className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {storyCards.map((card) => (
          <Card
            key={card.title}
            className={`rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${card.dark ? "border-0 bg-foreground text-background" : "border-border/60 bg-card"}`}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{card.title}</CardTitle>
            </CardHeader>
            <CardContent className={card.dark ? "opacity-70" : "text-muted-foreground"}>
              <p className="text-sm leading-6">{card.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold text-muted-foreground">技能仓库</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-8">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-lg border border-border/60 bg-muted px-2 py-3 text-center text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-amber/40 hover:shadow-sm"
            >
              {skill}
            </div>
          ))}
        </CardContent>
      </Card>

      <section className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
        {statCards.map((item) => (
          <Card key={item.label} className="rounded-2xl border-border/60 bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-black text-amber">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold text-muted-foreground">为什么建站？</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-7 text-muted-foreground">
          一个站的意义，不只是记录，还要让经验有复利。把踩坑、复盘和方案整理成可检索的内容，帮助未来的自己和同行少走弯路。
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <BookUser className="h-4 w-4" />
            赞赏名单
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {sponsors.map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-full bg-muted text-foreground/80 transition-colors hover:bg-amber/20 hover:text-amber">
              <Star className="mr-1 h-3 w-3" />
              {tag}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
