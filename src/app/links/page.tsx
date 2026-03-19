import { ExternalLink, Link2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const avatars = [
  "from-[#89a7c9] to-[#314760]",
  "from-[#5f6a52] to-[#2d3b25]",
  "from-[#7ba8bf] to-[#29617e]",
  "from-[#8f6f64] to-[#452f2a]",
  "from-[#f39b4b] to-[#86341e]",
  "from-[#dcc17c] to-[#705c24]",
  "from-[#8cc3cc] to-[#2e7985]",
  "from-[#9ea5b1] to-[#596070]",
  "from-[#ad9478] to-[#69543f]",
  "from-[#7ea2b8] to-[#355d74]",
];

const starLinks = [
  { name: "老狗の图床", desc: "图片托管服务", color: "from-[#8ea4c2] to-[#455a7d]" },
  { name: "HEO", desc: "博客主题灵感", color: "from-[#ff8a63] to-[#f63f71]" },
  { name: "Solitude", desc: "前端与生活", color: "from-[#83a4bd] to-[#2c4b70]" },
];

const groups = [
  {
    title: "小伙伴 (9)",
    items: [
      "景小安",
      "新手村",
      "前端星球",
      "云海书店",
      "花火文档",
      "沧海一刀",
      "雾散星落",
      "故山秋",
      "往事如烟",
    ],
  },
  {
    title: "技术伙伴 (5)",
    items: ["Hexo", "Vite", "Node.js", "Vercel", "Nuxt.js"],
  },
  {
    title: "生活系 (3)",
    items: ["微风摄影", "城市漫记", "慢生活实验室"],
  },
  {
    title: "最新时光 (3)",
    items: ["Yunson", "程序员小黑板", "Autumn Diary"],
  },
];

export default function LinksPage() {
  return (
    <main className="page-reveal mx-auto mt-5 max-w-[1360px] space-y-4 px-4 pb-10">
      <section className="rounded-2xl border border-border/60 bg-card px-5 py-4">
        <h1 className="font-serif text-2xl font-black tracking-tight">友情链接</h1>
        <p className="mt-1 text-sm text-muted-foreground">发现优质站点，连接更多内容创作者。</p>
      </section>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardContent className="pt-5">
          <div className="flex flex-wrap gap-2">
            {avatars.map((color, idx) => (
              <div key={idx} className={`h-16 w-16 rounded-full bg-linear-to-br shadow-sm ring-2 ring-border/30 transition-transform duration-200 hover:-translate-y-1 hover:scale-105 ${color}`} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold text-muted-foreground">框架关注组 (3)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {starLinks.map((site) => (
            <article
              key={site.name}
              className="group rounded-xl border border-border/60 bg-muted p-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`mb-2 h-20 rounded-lg bg-linear-to-br ${site.color} transition-transform duration-200 group-hover:scale-[1.02]`} />
              <p className="text-sm font-semibold">{site.name}</p>
              <p className="text-xs text-muted-foreground">{site.desc}</p>
            </article>
          ))}
        </CardContent>
      </Card>

      {groups.map((group) => (
        <Card key={group.title} className="rounded-2xl border-border/60 bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground">{group.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <a
                key={item}
                href="#"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-muted px-3 py-1.5 text-xs text-foreground/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background"
              >
                <Link2 className="h-3 w-3" />
                {item}
              </a>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card className="rounded-2xl border-border/60 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold text-muted-foreground">评论</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted p-3">
            <p className="text-sm font-semibold">AI编程工具箱</p>
            <p className="text-xs text-muted-foreground">非常受用，收藏了。</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-muted p-3">
            <p className="text-sm font-semibold">Ryker Pro</p>
            <p className="text-xs text-muted-foreground">
              Ryker Pro excels at transforming AI-generated text into natural, human-like writing.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              className="h-9 w-full rounded-lg border border-border/60 bg-muted px-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-amber/30"
              placeholder="说点什么..."
            />
            <Badge className="h-8 cursor-pointer rounded-full bg-foreground px-3 text-background transition-all duration-200 hover:bg-amber hover:text-background">
              发送
              <ExternalLink className="ml-1 h-3 w-3" />
            </Badge>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
