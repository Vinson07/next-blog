import Link from "next/link";
import {
  Circle,
  CircleUserRound,
  Github,
  Mail,
  Music2,
  RefreshCw,
  Tv,
  Youtube,
} from "lucide-react";

const footerCols = [
  {
    title: "导航",
    links: ["归档", "分类", "标签"],
  },
  {
    title: "娱乐",
    links: ["音乐馆", "评论", "相册"],
  },
  {
    title: "友链",
    links: ["Anime News", "摄影部落", "摄影集", "更多"],
  },
];

const socialButtons = [
  { label: "X", icon: null },
  { label: "Github", icon: Github },
  { label: "Mail", icon: Mail },
  { label: "Tv", icon: Tv },
  { label: "Music", icon: Music2 },
  { label: "Youtube", icon: Youtube },
];

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border/60 bg-muted/50">
      <div className="mx-auto max-w-[1360px] px-4 py-14">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          {socialButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/10 text-sm font-bold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background hover:shadow-lg"
            >
              {btn.icon ? <btn.icon className="h-4 w-4" /> : btn.label}
            </button>
          ))}
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-card text-foreground shadow-sm ring-1 ring-border/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <CircleUserRound className="h-7 w-7" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          {footerCols.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold uppercase tracking-widest text-foreground">
                {col.title}
                {col.title === "友链" ? <RefreshCw className="ml-1.5 inline h-3.5 w-3.5" /> : null}
              </h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                {col.links.map((link) => (
                  <p key={link} className="cursor-pointer transition-colors hover:text-foreground">{link}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border/60 bg-foreground/3">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-3 px-4 py-7 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-foreground">
              © 2025 - 2026 By <span className="font-serif font-bold">神烦老狗</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">框架：Hexo 主题：Solitude</p>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Link href="#" className="text-sm font-bold transition-colors hover:text-foreground">
              RSS
            </Link>
            <span className="text-border">·</span>
            <Circle className="h-3.5 w-3.5 transition-colors hover:text-foreground" />
            <Circle className="h-3.5 w-3.5 transition-colors hover:text-foreground" />
            <Circle className="h-3.5 w-3.5 transition-colors hover:text-foreground" />
            <Circle className="h-3.5 w-3.5 transition-colors hover:text-foreground" />
            <CircleUserRound className="h-4 w-4 transition-colors hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}
