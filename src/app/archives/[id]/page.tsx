"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  ChevronUp,
  Clock,
  Eye,
  Flame,
  Hash,
  Heart,
  LinkIcon,
  ListTree,
  MessageCircle,
  Share2,
  Tag,
  ThumbsUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

/* ── 模拟文章数据 ── */
const article = {
  id: "0tr5lmby",
  title: "洪绘历史记录发布！无限存储你的浏览器历史记录，防止历史记录被自动删除",
  category: "我的项目",
  tags: ["必看", "软件", "Chrome"],
  date: "2025-02-08",
  updated: "2025-03-15",
  readTime: "6 分钟",
  views: 3842,
  likes: 128,
  comments: 36,
  banner: "from-[#1b3a5c] via-[#2e6b8a] to-[#4a9ec4]",
  bannerText: "洪绘历史",
  copyright: "CC BY-NC-ND 4.0",
};

const contentSections = [
  {
    id: "intro",
    heading: null,
    body: "之前推荐过 History Trends Unlimited 这个插件，用来无限制存储，不过这个插件 UI 不太好看，很多操作反人类还不支持中文。于是想着自己写一个插件来作为替代。于是在春节假期的时候就写了这个插件：洪绘历史记录。",
  },
  {
    id: "problem",
    heading: "为什么需要这个插件？",
    body: "众所周知浏览器只能保存三个月的历史记录，有的时候想要翻找三个月之前的某个网页的时候，就困难极了。所以这类插件主要解决这个问题。\n\n但是既然写都写了，于是加了一点自己的小巧思。就是这个「简约」模式。",
  },
  {
    id: "simple-mode",
    heading: "简约模式",
    body: "简约模式可以将相同的网站进行折叠显示，就是我平常浏览历史记录的时候，大多数情况下就是有清晰的某一个站点的印象，所以全部铺开的时候找起来比较麻烦。折叠的方式就可以提升不少效率。\n\n同时支持按时间范围筛选、关键词搜索，以及收藏夹式的标记功能，让你可以更高效地管理浏览记录。",
  },
  {
    id: "features",
    heading: "核心功能",
    body: "**无限存储**：突破浏览器三个月的限制，永久保存你的浏览历史记录。\n\n**简约模式**：相同站点折叠显示，快速定位目标网站。\n\n**时间筛选**：支持按天、周、月、年进行历史记录筛选。\n\n**关键词搜索**：快速搜索历史记录中的标题和 URL。\n\n**数据导入**：支持从 History Trends Unlimited 导入已有的历史记录数据。\n\n**隐私保护**：插件不联网，所有数据保存在本地，无需担心隐私问题。",
  },
  {
    id: "install",
    heading: "安装地址",
    body: "你可以从以下渠道安装洪绘历史记录插件：\n\n- **Google Chrome 应用商店**：在 Chrome Web Store 搜索「洪绘历史记录」即可安装。\n\n- **Edge 插件商店**：同样支持 Microsoft Edge 浏览器的插件商店下载。\n\n安装后，插件会自动开始记录你的浏览历史。已有的浏览器历史记录也会被自动导入。",
  },
  {
    id: "migration",
    heading: "从 History Trends Unlimited 迁移",
    body: "因为我之前是使用 History Trends Unlimited 的，并且还推荐过，所以这个插件是支持 History Trends Unlimited 的历史记录导入。\n\n迁移步骤非常简单：在洪绘历史记录的设置页面中，选择「导入数据」，然后选择 History Trends Unlimited 的导出文件即可完成迁移。",
  },
  {
    id: "privacy",
    heading: "关于隐私",
    body: "插件不联网，无需担心隐私问题。所有的历史记录数据都保存在浏览器的本地存储中（IndexedDB），不会上传到任何服务器。\n\n你的浏览历史只属于你自己。",
  },
];

const tocItems = contentSections
  .filter((s) => s.heading)
  .map((s) => ({ id: s.id, label: s.heading! }));

const relatedPosts = [
  { title: "腾讯 QClaw 上手：打通微信很方便，但是性能上略有不足", category: "软件推荐", color: "from-[#2e6b8a] to-[#4a9ec4]", href: "/archives/bn8aror2" },
  { title: "阿里 JVS Claw 上手：养虾的门槛被打下来了吗？", category: "软件推荐", color: "from-[#4e8424] to-[#7cab55]", href: "/archives/ey4573gn" },
  { title: "洪绘图标助手更新：获取应用图标、适配 Mac", category: "我的项目", color: "from-[#7a4f2f] to-[#ba7e47]", href: "/archives/z9rm5p4p" },
  { title: "超级制图上手：图片上的文字如何用 AI 修改？", category: "软件推荐", color: "from-[#32347c] to-[#5457cf]", href: "/archives/yynnxi2c" },
];

const prevPost = { title: "如何创作 AI 歌曲？从生成歌词到音乐发行", href: "/archives/cpw1bogx" };
const nextPost = { title: "红包封面：祝大家新的一年发大财啦！", href: "/archives/ulnwjohw" };

/* ── 简易 Markdown 渲染 ── */
function RenderParagraph({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|「[^」]+」)/g);
  const hasListPrefix = text.trimStart().startsWith("- ");

  if (hasListPrefix) {
    return (
      <span className="block pl-4">
        <span className="mr-2 text-amber">•</span>
        <RenderParagraph text={text.trimStart().slice(2)} />
      </span>
    );
  }

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("「") && part.endsWith("」")) {
          return <code key={i} className="rounded-md bg-muted px-1.5 py-0.5 text-[13px] font-medium text-foreground">{part}</code>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export default function ArticleDetailPage() {
  const [activeSection, setActiveSection] = useState("");
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowBackTop(scrollTop > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionEls = tocItems.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const tocObs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );
    sectionEls.forEach((el) => tocObs.observe(el));

    const revealObs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); }); },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".motion-reveal").forEach((n) => revealObs.observe(n));

    return () => { tocObs.disconnect(); revealObs.disconnect(); };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <main className="article-scene min-h-screen pb-16 text-foreground">
      {/* 阅读进度条 */}
      <div className="fixed top-0 left-0 z-60 h-[3px] w-full">
        <div className="h-full bg-linear-to-r from-amber to-[#e0915a] transition-[width] duration-150" style={{ width: `${readProgress}%` }} />
      </div>

      {/* 封面 Banner — 全宽 */}
      <section className={`article-banner motion-reveal relative flex min-h-[360px] items-end bg-linear-to-br ${article.banner} md:min-h-[460px]`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_30%_-20%,rgba(255,255,255,0.2),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1360px] space-y-4 px-4 pb-10 pt-20 md:px-6 md:pb-12">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/20 bg-white/15 text-white backdrop-blur-sm">{article.category}</Badge>
            {article.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="border-white/20 text-white/80">
                <Hash className="mr-0.5 h-3 w-3" />{tag}
              </Badge>
            ))}
          </div>
          <h1 className="max-w-4xl font-serif text-3xl leading-snug font-black text-white drop-shadow-lg md:text-5xl md:leading-tight">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
            <span className="inline-flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" />{article.views.toLocaleString()}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{article.readTime}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{article.date}</span>
            <span className="inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" />{article.comments}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-4">
        {/* 主体：正文 + 侧边栏 */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_260px]">
          <article ref={articleRef} className="space-y-6">
            {/* 面包屑 + 操作 */}
            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:100ms]">
              <CardContent className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Link href="/" className="transition-colors hover:text-foreground">首页</Link>
                  <span className="mx-1">/</span>
                  <Link href="/archives" className="transition-colors hover:text-foreground">文章</Link>
                  <span className="mx-1">/</span>
                  <span className="text-foreground">{article.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setLiked((p) => !p)} className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all ${liked ? "bg-red-500/10 text-red-500" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}>
                    <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                  </button>
                  <button type="button" onClick={() => setBookmarked((p) => !p)} className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all ${bookmarked ? "bg-amber/10 text-amber" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}>
                    <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
                  </button>
                  <button type="button" className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-accent hover:text-foreground"><Share2 className="h-4 w-4" /></button>
                  <button type="button" className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-accent hover:text-foreground"><LinkIcon className="h-4 w-4" /></button>
                </div>
              </CardContent>
            </Card>

            {/* 正文 */}
            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:200ms]">
              <CardContent className="article-body space-y-8 px-6 py-8 md:px-10 md:py-10">
                {contentSections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="scroll-mt-28">
                    {sec.heading && <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-foreground">{sec.heading}</h2>}
                    <div className="article-prose space-y-4 text-[15px] leading-relaxed text-foreground/85">
                      {sec.body.split("\n\n").map((p, i) => (
                        <div key={i}><RenderParagraph text={p} /></div>
                      ))}
                    </div>
                  </section>
                ))}
              </CardContent>
            </Card>

            {/* 标签 + 版权 */}
            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:300ms]">
              <CardContent className="space-y-5 px-6 py-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  {article.tags.map((tag) => (
                    <Link key={tag} href={`/tags/${tag}`} className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground hover:text-background">
                      # {tag}
                    </Link>
                  ))}
                </div>
                <div className="rounded-xl border border-dashed border-border bg-muted/50 p-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">版权声明</span>
                    <Badge variant="outline" className="text-xs">{article.copyright}</Badge>
                  </div>
                  <p className="mt-2 leading-relaxed">本文由 <span className="font-semibold text-foreground">神烦老狗</span> 原创发布。转载请注明出处，商业转载请联系作者获得授权。</p>
                </div>
              </CardContent>
            </Card>

            {/* 互动区 */}
            <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:350ms]">
              <CardContent className="flex flex-col items-center gap-5 px-6 py-8">
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setLiked((p) => !p)} className={`article-like-btn group inline-flex h-14 items-center gap-2 rounded-full px-6 text-base font-bold transition-all ${liked ? "bg-red-500 text-white shadow-lg shadow-red-500/25" : "bg-muted text-foreground hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25"}`}>
                    <ThumbsUp className={`h-5 w-5 transition-transform group-hover:scale-110 ${liked ? "fill-current" : ""}`} />
                    {liked ? "已点赞" : "点赞"} {article.likes + (liked ? 1 : 0)}
                  </button>
                  <button type="button" className="inline-flex h-14 items-center gap-2 rounded-full bg-linear-to-r from-amber to-[#e0915a] px-6 text-base font-bold text-white shadow-lg shadow-amber/25 transition-all hover:shadow-xl hover:shadow-amber/30">
                    <Flame className="h-5 w-5" />
                    打赏支持
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">如果这篇文章对你有帮助，请给予一个小小的支持</p>
              </CardContent>
            </Card>

            {/* 上下篇导航 */}
            <div className="motion-reveal grid grid-cols-1 gap-3 [animation-delay:400ms] md:grid-cols-2">
              <Link href={prevPost.href}>
                <Card className="article-nav-card group h-full cursor-pointer rounded-2xl border-border/60 bg-card transition-all hover:border-amber/30 hover:shadow-lg">
                  <CardContent className="flex items-center gap-3 px-5 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-amber group-hover:text-white"><ArrowLeft className="h-4 w-4" /></div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">上一篇</p>
                      <p className="truncate text-sm font-semibold">{prevPost.title}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href={nextPost.href}>
                <Card className="article-nav-card group h-full cursor-pointer rounded-2xl border-border/60 bg-card transition-all hover:border-amber/30 hover:shadow-lg">
                  <CardContent className="flex items-center gap-3 px-5 py-4">
                    <div className="min-w-0 flex-1 text-right">
                      <p className="text-xs text-muted-foreground">下一篇</p>
                      <p className="truncate text-sm font-semibold">{nextPost.title}</p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-amber group-hover:text-white"><ArrowRight className="h-4 w-4" /></div>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* 推荐文章 */}
            <div className="motion-reveal space-y-3 [animation-delay:450ms]">
              <h3 className="font-serif text-xl font-bold">推荐阅读</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedPosts.map((post) => (
                  <Link key={post.title} href={post.href}>
                    <Card className="article-related-card group cursor-pointer overflow-hidden rounded-2xl border-border/60 bg-card transition-all hover:shadow-lg">
                      <div className={`flex h-28 items-end bg-linear-to-br ${post.color} p-4 transition-transform duration-300 group-hover:scale-[1.03]`}>
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">{post.category}</span>
                      </div>
                      <CardContent className="px-4 py-3">
                        <p className="line-clamp-2 text-sm font-semibold leading-snug">{post.title}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* 侧边栏 */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {/* 作者卡片 */}
              <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:150ms]">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full border-2 border-border bg-muted" />
                    <div>
                      <p className="font-serif text-base font-bold">神烦老狗</p>
                      <p className="text-xs text-muted-foreground">热爱生活，无限进步</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-muted px-2 py-2">
                      <p className="text-lg font-bold text-foreground">89</p>
                      <p className="text-muted-foreground">文章</p>
                    </div>
                    <div className="rounded-lg bg-muted px-2 py-2">
                      <p className="text-lg font-bold text-foreground">17</p>
                      <p className="text-muted-foreground">标签</p>
                    </div>
                    <div className="rounded-lg bg-muted px-2 py-2">
                      <p className="text-lg font-bold text-foreground">5</p>
                      <p className="text-muted-foreground">分类</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 目录 TOC */}
              <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:250ms]">
                <CardContent className="p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                    <ListTree className="h-4 w-4 text-amber" />
                    目录
                  </div>
                  <nav className="space-y-0.5">
                    {tocItems.map((item) => (
                      <button key={item.id} type="button" onClick={() => scrollTo(item.id)} className={`article-toc-item block w-full rounded-lg px-3 py-2 text-left text-sm transition-all ${activeSection === item.id ? "bg-foreground font-semibold text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                        {item.label}
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>

              {/* 文章信息 */}
              <Card className="motion-reveal rounded-2xl border-border/60 bg-card [animation-delay:350ms]">
                <CardContent className="space-y-2 p-4 text-sm">
                  <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                    <span className="text-muted-foreground">发布日期</span>
                    <span className="font-semibold">{article.date}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                    <span className="text-muted-foreground">最后更新</span>
                    <span className="font-semibold">{article.updated}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                    <span className="text-muted-foreground">阅读时长</span>
                    <span className="font-semibold">{article.readTime}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                    <span className="text-muted-foreground">阅读量</span>
                    <span className="font-bold text-amber">{article.views.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>
        </section>
      </div>

      {/* 回到顶部 */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-6 bottom-8 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-all duration-300 hover:shadow-xl ${showBackTop ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"}`}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </main>
  );
}
