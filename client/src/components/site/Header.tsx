import { cn } from "@/lib/utils";
import { ChevronDown, Menu, Play, Sparkles, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import type { SiteContent } from "@shared/content";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Episódios", href: "/episodios" },
  { label: "Calendário", href: "/calendario" },
  { label: "Sobre", href: "/sobre" },
  {
    label: "Convidados",
    href: "/convidados",
    children: [
      {
        label: "Convidados",
        href: "/convidados",
        description: "Histórias que já passaram pelo estúdio",
      },
      {
        label: "Junte-se",
        href: "/convidados/junte-se",
        description: "Participe, divulgue ou patrocine sua marca",
      },
    ],
  },
  { label: "Contato", href: "/contato" },
  { label: "Conheça o Giba", href: "/gibaz4" },
];

export function Header({ brand }: { brand: SiteContent["brand"] }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 24);
      setProgress(height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/contato" && location === "/patrocinio") return true;
    if (href === "/convidados" && (location === "/convidados/junte-se" || location === "/junte-se")) {
      return true;
    }
    return location === href;
  };

  const isJoinActive = location === "/convidados/junte-se" || location === "/junte-se";

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-brand-deep via-brand to-brand-soft transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[65] transition-all duration-500",
          scrolled || location !== "/"
            ? "border-b border-white/8 bg-[#050708]/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="GIBA Podcast — início">
            <span className="relative grid size-11 place-items-center">
              <span className="absolute inset-0 rounded-full bg-brand/25 blur-md transition group-hover:bg-brand/40" />
              <img
                src={brand.logoUrl}
                alt="Logotipo GIBA Podcast"
                className="relative size-11 rounded-full border border-white/15 object-cover"
                width={44}
                height={44}
              />
            </span>
            <span className="leading-none">
              <span className="font-display block text-lg tracking-[0.12em] text-white">
                {brand.name.toUpperCase()}
              </span>
              <span className="mt-1 hidden text-[0.62rem] font-medium uppercase tracking-[0.34em] text-muted-foreground sm:block">
                {brand.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            {NAV_ITEMS.map(item => {
              const active = isActive(item.href);

              if (item.children) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                        active
                          ? "border border-brand/35 bg-brand/12 text-brand-soft"
                          : "text-[#c3ced3] hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      {item.label}
                      <ChevronDown className="size-3.5 opacity-75 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    {/* Submenu dropdown */}
                    <div className="pointer-events-none absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#071014]/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                        {item.children.map(child => {
                          const childActive =
                            child.href === "/convidados/junte-se"
                              ? isJoinActive
                              : location === child.href;
                          const isJoinItem = child.href === "/convidados/junte-se";
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "flex items-start gap-3 rounded-xl px-3 py-2.5 transition",
                                childActive
                                  ? "bg-brand/15 text-brand-soft"
                                  : "text-[#d2dde2] hover:bg-white/[0.06] hover:text-white",
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border",
                                  isJoinItem
                                    ? "border-brand/40 bg-brand/15 text-brand"
                                    : "border-white/12 bg-white/[0.04] text-[#9eb2b9]",
                                )}
                              >
                                {isJoinItem ? (
                                  <Sparkles className="size-4" />
                                ) : (
                                  <Users className="size-4" />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold leading-tight">
                                  {child.label}
                                </span>
                                <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted-foreground">
                                  {child.description}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                    active
                      ? "border border-brand/35 bg-brand/12 text-brand-soft"
                      : "text-[#c3ced3] hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={brand.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary hidden h-11 px-5 text-[0.85rem] sm:inline-flex"
            >
              <Play className="size-4 fill-current" />
              Assistir
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full border border-white/12 text-white transition hover:border-brand/60 hover:text-brand lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[80] transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={() => setOpen(false)}
          aria-label="Fechar menu"
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col gap-6 overflow-y-auto border-l border-white/10 bg-[#070b0c] p-6 transition-transform duration-500",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xl tracking-[0.14em] text-white">
              {brand.name.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-full border border-white/12 text-white"
              aria-label="Fechar menu"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_ITEMS.map((item, index) => {
              const active = isActive(item.href);
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active && !isJoinActive ? "page" : undefined}
                    className={cn(
                      "flex items-baseline gap-4 rounded-xl px-3 py-2.5 font-display text-2xl uppercase tracking-wide transition",
                      active && !(item.children && isJoinActive)
                        ? "bg-brand/12 text-brand"
                        : "text-white/90 hover:bg-white/5 hover:text-brand",
                    )}
                  >
                    <span className="font-sans text-[0.65rem] font-semibold tracking-[0.2em] text-brand/70">
                      0{index + 1}
                    </span>
                    {item.label}
                  </Link>

                  {item.children ? (
                    <div className="mb-1 ml-9 mt-0.5 flex flex-col gap-1 border-l border-brand/25 pl-3">
                      <Link
                        href="/convidados/junte-se"
                        onClick={() => setOpen(false)}
                        aria-current={isJoinActive ? "page" : undefined}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold uppercase tracking-[0.14em] transition",
                          isJoinActive
                            ? "bg-brand text-[#04100f]"
                            : "bg-brand/10 text-brand-soft hover:bg-brand/20",
                        )}
                      >
                        <Sparkles className="size-3.5" />
                        Junte-se
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <a
            href={brand.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-auto w-full"
          >
            <Play className="size-4 fill-current" />
            Assistir no YouTube
          </a>
        </div>
      </div>
    </>
  );
}
