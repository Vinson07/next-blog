"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import {
  BookText,
  FolderOpen,
  Grid2x2,
  MessageSquare,
  Package2,
  Search,
  Tag,
  User,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const articleMenu = [
  { href: "/archives", label: "全部文章", icon: BookText },
  { href: "/categories", label: "全部分类", icon: FolderOpen },
  { href: "/tags", label: "全部标签", icon: Tag },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isArticleMenuOpen, setIsArticleMenuOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navBaseClass =
    "inline-flex h-10 items-center rounded-full px-6 text-sm font-semibold tracking-wide transition-all duration-200";

  const openArticleMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsArticleMenuOpen(true);
  };

  const closeArticleMenuWithDelay = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setIsArticleMenuOpen(false);
    }, 180);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3 text-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground/5 dark:bg-foreground/10">
            <Grid2x2 className="h-4 w-4" />
          </div>
          <Link href="/" className="font-serif text-xl font-bold tracking-tight">
            神烦老狗
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className={`${navBaseClass} ${
              pathname === "/"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            首页
          </Link>
          <div
            className="relative"
            onMouseEnter={openArticleMenu}
            onMouseLeave={closeArticleMenuWithDelay}
          >
            <button
              type="button"
              onClick={() => setIsArticleMenuOpen((prev) => !prev)}
              className={`${navBaseClass} ${
                ["/archives", "/categories", "/tags"].some((p) => pathname.startsWith(p))
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-foreground hover:text-background"
              }`}
            >
              文章
            </button>
            <div className="absolute top-full left-0 h-3 w-full" />
            <div
              className={`absolute top-[calc(100%+8px)] left-1/2 w-max -translate-x-1/2 rounded-2xl border border-border/60 bg-card/95 px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-200 dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] ${
                isArticleMenuOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              }`}
              onMouseEnter={openArticleMenu}
              onMouseLeave={closeArticleMenuWithDelay}
            >
              <div className="flex items-center gap-1 text-sm">
                {articleMenu.map((item) => {
                  const Icon = item.icon;
                  const active = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsArticleMenuOpen(false)}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 transition-all duration-200 ${
                        active
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-foreground hover:text-background"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          <Link
            href="/links"
            className={`${navBaseClass} ${
              pathname === "/links"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            友链
          </Link>
          <Link
            href="/about"
            className={`${navBaseClass} ${
              pathname === "/about"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            我的
          </Link>
        </nav>

        <div className="flex items-center gap-1 text-muted-foreground">
          <ThemeToggle />
          <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors hover:bg-accent hover:text-accent-foreground">
            <MessageSquare className="h-4 w-4" />
          </button>
          <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors hover:bg-accent hover:text-accent-foreground">
            <Package2 className="h-4 w-4" />
          </button>
          <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors hover:bg-accent hover:text-accent-foreground">
            <Search className="h-4 w-4" />
          </button>
          <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors hover:bg-accent hover:text-accent-foreground">
            <User className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
