"use client";

import Link from "next/link";
import { Bell, CalendarDays, ChevronDown, Image as ImageIcon } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const topics = [
  "推荐",
  "全部文章",
  "浏览器怎么用",
  "AI纪元",
  "公告",
  "工具教程",
  "搭建网站",
  "项目分享",
  "TBug",
  "影视后期",
];

const heroIcons = [
  { label: "HTML", color: "bg-[#f26430]", delay: "[animation-delay:40ms]" },
  { label: "JS", color: "bg-[#f2c94c]", delay: "[animation-delay:120ms]" },
  { label: "Docker", color: "bg-[#53b2df]", delay: "[animation-delay:200ms]" },
  {
    label: "Flutter",
    color: "bg-[#f5f5f5] text-[#2fa9dd]",
    delay: "[animation-delay:300ms]",
  },
];

const articleCards = [
  {
    id: "skills-guide",
    title: "关于 Skills，知道这些就够了",
    subtitle: "首页  AI纪元  未读",
    tags: ["# AI Agent", "# Skills", "# MCP", "# 自动化", "# 效率工具"],
    time: "1 个月前",
    color: "from-[#ce6947] to-[#d78865]",
    banner: "看完就懂",
  },
  {
    id: "gpt4-apple-gift",
    title: "低价升级开通GPT4、Claude等服务Apple礼品卡支付!",
    subtitle: "首页  AI纪元  精选",
    tags: ["# ChatGPT", "# 升级ChatGPT", "# Apple礼品卡"],
    time: "5 个月前",
    color: "from-[#4e8424] to-[#7cab55]",
    banner: "低价升级",
  },
  {
    id: "keep-your-style",
    title: "拒绝GPT写版，保留自己的表达风格",
    subtitle: "首页  AI纪元  推荐",
    tags: ["# Prompt", "# 写作", "# 工作流"],
    time: "3 个月前",
    color: "from-[#0f1015] to-[#2f3240]",
    banner: "拒绝写版",
  },
  {
    id: "android-tools",
    title: "安卓稳定版，常用效率工具合集",
    subtitle: "首页  工具教程  推荐",
    tags: ["# 安卓", "# 工具", "# 体验"],
    time: "6 个月前",
    color: "from-[#2da8c6] to-[#3385c6]",
    banner: "安卓版本",
  },
  {
    id: "qwen3-omni",
    title: "Qwen3-Omni 使用全攻略（在线 Demo / Transformers / vLLM）",
    subtitle: "首页  AI纪元  未读",
    tags: ["# Qwen", "# Qwen3", "# 全模态"],
    time: "5 个月前",
    color: "from-[#1f4db0] to-[#2e6ce0]",
    banner: "全模开源",
  },
  {
    id: "wan22-animate",
    title: "Wan2.2-Animate 使用全攻略（ComfyUI/在线体验）",
    subtitle: "首页  AI纪元  未读",
    tags: ["# Wan", "# Wan2.2", "# ComfyUI"],
    time: "5 个月前",
    color: "from-[#0e0f1b] to-[#272a3f]",
    banner: "攻守易形",
  },
  {
    id: "cursor-claude-flow",
    title: "Cursor + Claude 协作流：从需求到上线的完整实战",
    subtitle: "首页  工具教程  推荐",
    tags: ["# Cursor", "# Claude", "# 工程实践"],
    time: "2 个月前",
    color: "from-[#7a4f2f] to-[#ba7e47]",
    banner: "提效实战",
  },
  {
    id: "vercel-edge-perf",
    title: "Vercel + Edge Functions 性能调优：降低冷启动",
    subtitle: "首页  搭建网站  推荐",
    tags: ["# Vercel", "# Edge", "# 性能"],
    time: "1 个月前",
    color: "from-[#1b5a42] to-[#379c76]",
    banner: "云端加速",
  },
  {
    id: "rag-pitfalls",
    title: "RAG 系统的 10 个真实坑位与修复策略",
    subtitle: "首页  项目分享  深度",
    tags: ["# RAG", "# 检索", "# LLM"],
    time: "4 个月前",
    color: "from-[#32347c] to-[#5457cf]",
    banner: "踩坑手记",
  },
  {
    id: "playwright-auto",
    title: "Playwright UI 自动化：从录制到稳定执行",
    subtitle: "首页  工具教程  推荐",
    tags: ["# Playwright", "# E2E", "# 自动化"],
    time: "2 个月前",
    color: "from-[#0f6e86] to-[#29a9c8]",
    banner: "自动测试",
  },
  {
    id: "sora-prompts",
    title: "Sora 视频提示词体系：镜头语言与结构化模板",
    subtitle: "首页  影视后期  推荐",
    tags: ["# Sora", "# Prompt", "# 视频"],
    time: "3 个月前",
    color: "from-[#702e62] to-[#b24f9a]",
    banner: "镜头语法",
  },
  {
    id: "blog-growth",
    title: "从 0 到 1 构建个人技术博客的内容增长机制",
    subtitle: "首页  搭建网站  推荐",
    tags: ["# 内容", "# SEO", "# 博客"],
    time: "1 个月前",
    color: "from-[#2f3a4d] to-[#5a6d8f]",
    banner: "增长闭环",
  },
];

const hotTags = [
  { label: "Bookmarklet", count: 1 },
  { label: "浏览器小书签", count: 1 },
  { label: "Google", count: 1 },
  { label: "3D重建", count: 1 },
  { label: "高斯泼溅", count: 1 },
  { label: "Luma教程", count: 1 },
  { label: "手机3D扫描", count: 1 },
  { label: "AI应用", count: 1 },
  { label: "GPT4", count: 2 },
  { label: "Claude3.5", count: 2 },
  { label: "Cursor", count: 2 },
  { label: "14天Pro计划", count: 1 },
  { label: "飞书", count: 1 },
  { label: "文档下载", count: 1 },
  { label: "浏览器扩展", count: 1 },
  { label: "ChatGPT", count: 2 },
  { label: "OpenAI", count: 2 },
  { label: "订阅指南", count: 1 },
  { label: "避坑", count: 1 },
  { label: "降本增效", count: 1 },
  { label: "AI Agent", count: 1 },
];

const targetStats = {
  cats: 5,
  tags: 17,
  posts: 89,
};

const perPage = 10;

export default function Home() {
  const [activeTopic, setActiveTopic] = useState(0);
  const [stats, setStats] = useState({ cats: 0, tags: 0, posts: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [isTagsExpanded, setIsTagsExpanded] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const totalPages = Math.ceil(articleCards.length / perPage);
  const visibleCards = articleCards.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => {
    const ticker = window.setInterval(() => {
      setActiveTopic((prev) => (prev + 1) % topics.length);
    }, 3600);
    return () => window.clearInterval(ticker);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.16 }
    );

    const nodes = document.querySelectorAll(".motion-reveal");
    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, [currentPage]);

  useEffect(() => {
    const duration = 900;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStats({
        cats: Math.round(targetStats.cats * eased),
        tags: Math.round(targetStats.tags * eased),
        posts: Math.round(targetStats.posts * eased),
      });
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  const handleCardMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 7;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${px}%`);
    el.style.setProperty("--my", `${py}%`);
  };

  const resetHeroMove = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "75%");
    el.style.setProperty("--my", "20%");
  };

  return (
    <main className="home-scene min-h-screen pb-10 text-foreground">
      <div className="mx-auto mt-5 max-w-[1360px] space-y-3 px-4">
        <Card className="motion-reveal rounded-2xl border-border/60 bg-card">
          <CardContent className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold">
            <div className="inline-flex min-w-0 flex-1 items-center gap-2 text-muted-foreground">
              <Bell className="h-4 w-4 text-amber" />
              <div className="announcement-marquee">
                <div className="announcement-track">
                  <span>奇怪，Vercel好像换了主机地址，完全走 Vercel 流量也能用</span>
                  <ImageIcon className="h-4 w-4" />
                  <span>奇怪，Vercel好像换了主机地址，完全走 Vercel 流量也能用</span>
                  <ImageIcon className="h-4 w-4" />
                </div>
              </div>
            </div>
            <span className="text-muted-foreground/60">›</span>
          </CardContent>
        </Card>

        <section className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1fr]">
          <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:90ms]">
            <CardContent className="grid h-full grid-cols-[1.2fr_1fr] gap-4 p-6">
              <div className="space-y-6">
                <h2 className="font-serif text-6xl leading-[1.02] font-black tracking-tight">
                  热爱生活，
                  <br />
                  无限进步！
                </h2>
                <p className="text-sm text-muted-foreground">神烦老狗</p>
                <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                  <span className="rounded-full bg-[#c2654a] px-4 py-2 text-white dark:bg-[#e0915a]">🔥 热门</span>
                  <span className="rounded-full bg-[#c2884a] px-4 py-2 text-white dark:bg-[#e0b06a]">🖼 图集</span>
                  <span className="rounded-full bg-[#2e6b8a] px-4 py-2 text-white dark:bg-[#6ab4e0] dark:text-[#0c0e14]">🎞 视频</span>
                  <span className="rounded-full bg-[#5a4a8a] px-4 py-2 text-white dark:bg-[#b08ae0] dark:text-[#0c0e14]">✎ 随笔</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {heroIcons.map((it) => (
                  <div
                    key={it.label}
                    className={`home-tech-tile motion-reveal flex h-32 items-center justify-center rounded-3xl text-4xl font-black shadow-sm ${it.color} ${it.delay}`}
                  >
                    {it.label}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <article
            ref={heroRef}
            onMouseMove={handleHeroMove}
            onMouseLeave={resetHeroMove}
            className="home-hero-visual motion-reveal relative h-[420px] overflow-hidden rounded-2xl bg-linear-to-br from-[#3a2415] via-[#6d4a2e] to-[#c2884a] shadow-lg dark:from-[#1a1208] dark:via-[#4a3220] dark:to-[#e0b06a] [animation-delay:160ms]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,75%)_var(--my,20%),rgba(255,255,255,0.45),transparent_35%)]" />
            <div className="absolute bottom-7 left-7 text-white">
              <p className="mb-1 text-sm font-medium tracking-wide opacity-80">一切从此开始</p>
              <h3 className="font-serif text-5xl font-black">目标星辰大海</h3>
            </div>
          </article>
        </section>

        <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:220ms]">
          <CardContent className="flex items-center gap-2 overflow-x-auto px-3 py-2 text-sm font-semibold whitespace-nowrap">
            {topics.map((t, i) => (
              <button
                key={t}
                type="button"
                onMouseEnter={() => setActiveTopic(i)}
                onClick={() => {
                  setActiveTopic(i);
                  setCurrentPage(1);
                }}
                className={`home-topic-pill rounded-full px-4 py-1.5 ${
                  i === activeTopic
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                {t}
              </button>
            ))}
            <span className="ml-auto rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
              更多
            </span>
          </CardContent>
        </Card>

        <section className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_290px]">
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
              {visibleCards.map((item, idx) => {
                const absoluteIndex = (currentPage - 1) * perPage + idx;
                return (
                  <Link key={`${item.title}-${absoluteIndex}`} href={`/archives/${item.id}`}>
                    <Card
                      onMouseMove={handleCardMove}
                      onMouseLeave={handleCardLeave}
                      className="home-post-card card-glow motion-reveal cursor-pointer overflow-hidden rounded-2xl border-border/60 bg-card"
                      style={{ animationDelay: `${280 + idx * 70}ms` }}
                    >
                      <div
                        className={`home-post-banner h-48 bg-gradient-to-r ${item.color} px-8 text-white`}
                      >
                        <div className="flex h-full items-center text-7xl font-black tracking-tight">
                          {item.banner}
                        </div>
                      </div>
                      <CardContent className="relative z-10 space-y-3 p-4">
                        <p className="text-[11px] text-muted-foreground">{item.subtitle}</p>
                        <h3 className="text-4xl leading-snug font-bold">{item.title}</h3>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span>{item.tags.join("  ")}</span>
                          <span>{item.time}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>

            <div className="motion-reveal flex items-center justify-center gap-2 [animation-delay:520ms]">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                上一页
              </Button>
              {Array.from({ length: totalPages }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                下一页
              </Button>
            </div>
          </div>

          <aside className="space-y-3">
            <Card className="motion-reveal rounded-2xl border-0 bg-foreground text-background [animation-delay:330ms]">
              <CardContent className="p-5">
                <div className="mb-4 inline-flex rounded-full bg-background/15 px-3 py-1 text-xs">
                  🙂 不好好
                </div>
                <div className="mx-auto mb-3 h-24 w-24 rounded-full border-4 border-background/80 bg-background/10" />
                <p className="font-serif text-3xl font-black">神烦老狗</p>
                <p className="mt-1 text-xs opacity-60">只有烟屁，风穿才能飞得更高。</p>
                <div className="mt-4 grid grid-cols-3 text-center">
                  <div>
                    <p className="text-4xl font-black">{String(stats.cats).padStart(2, "0")}</p>
                    <p className="text-[11px] opacity-50">分类</p>
                  </div>
                  <div>
                    <p className="text-4xl font-black">{String(stats.tags).padStart(2, "0")}</p>
                    <p className="text-[11px] opacity-50">标签</p>
                  </div>
                  <div>
                    <p className="text-4xl font-black">{stats.posts}</p>
                    <p className="text-[11px] opacity-50">文章</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:410ms]">
              <CardContent className="space-y-2 p-4 text-xs text-foreground">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>第9周 周四</span>
                  <CalendarDays className="h-4 w-4 text-amber" />
                </div>
                <div className="font-serif text-7xl leading-none font-black">05</div>
                <div className="text-muted-foreground">2026年3月 第64天</div>
              </CardContent>
            </Card>

            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:470ms]">
              <CardContent className="space-y-2 p-4 text-sm">
                <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                  <span className="text-muted-foreground">距离除夕</span>
                  <span className="font-bold text-amber">-17 天</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                  <span className="text-muted-foreground">本年</span>
                  <span className="font-bold">17.2%</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                  <span className="text-muted-foreground">本月</span>
                  <span className="font-bold">16.1%</span>
                </div>
              </CardContent>
            </Card>

            <div className="sticky top-24">
              <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:540ms]">
                <CardContent className="space-y-4 p-4">
                  <div
                    className={`relative overflow-hidden transition-all duration-300 ease-in-out ${
                      isTagsExpanded ? "max-h-[460px]" : "max-h-[126px]"
                    }`}
                  >
                    <div className="flex flex-wrap gap-x-4 gap-y-3 text-base text-foreground/80">
                      {hotTags.map((tag) => (
                        <button
                          key={tag.label}
                          type="button"
                          className="text-left transition-colors hover:text-foreground"
                        >
                          {tag.label}
                          <sup className="ml-0.5 text-xs text-muted-foreground">{tag.count}</sup>
                        </button>
                      ))}
                    </div>
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-card to-transparent transition-opacity duration-300 ${
                        isTagsExpanded ? "opacity-0" : "opacity-100"
                      }`}
                    />
                  </div>

                    <button
                      type="button"
                      onClick={() => setIsTagsExpanded((prev) => !prev)}
                      className="inline-flex h-10 w-full items-center justify-center gap-1 rounded-lg border border-border bg-muted text-base font-semibold text-foreground/80 transition-colors hover:bg-accent"
                    >
                    {isTagsExpanded ? "收起标签" : "展开标签"}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isTagsExpanded ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  <div className="border-t border-dashed border-border pt-3 text-base text-foreground/80">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-muted-foreground">文章总数：</span>
                      <span className="font-semibold">48</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-muted-foreground">建站天数：</span>
                      <span className="font-semibold">186 天</span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-muted-foreground">最后更新：</span>
                      <span className="font-semibold">1 个月前</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
