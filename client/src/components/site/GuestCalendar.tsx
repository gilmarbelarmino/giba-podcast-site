import { cn } from "@/lib/utils";
import {
  GUEST_CALENDAR_ENTRIES,
  groupCalendarEntriesByMonth,
  type CalendarGuestEntry,
} from "@shared/calendar";
import { youtubeThumbnail } from "@shared/content";
import { CalendarDays, ExternalLink, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Reveal, SectionHeading } from "./primitives";

function sendYouTubeCommand(
  iframe: HTMLIFrameElement | null,
  func: string,
  args: unknown[] = [],
) {
  if (!iframe?.contentWindow) return;
  try {
    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func,
        args,
      }),
      "*",
    );
  } catch {
    /* ignore cross-origin postMessage errors */
  }
}

type CalendarVideoCardProps = {
  entry: CalendarGuestEntry & { day: string; dayNumber: number };
  monthName: string;
  monthShort: string;
  year: number;
  isUnmuted: boolean;
  onToggleAudio: (entryId: string) => void;
};

function CalendarVideoCard({
  entry,
  monthName,
  monthShort,
  year,
  isUnmuted,
  onToggleAudio,
}: CalendarVideoCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [inView, setInView] = useState(false);

  // Ativa o iframe automaticamente (sem áudio) quando o card entra na área visível
  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(item => item.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "260px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sincroniza o estado de áudio (com som / sem som) via API do YouTube
  useEffect(() => {
    if (!inView) return;
    if (isUnmuted) {
      sendYouTubeCommand(iframeRef.current, "unMute");
      sendYouTubeCommand(iframeRef.current, "setVolume", [100]);
      sendYouTubeCommand(iframeRef.current, "playVideo");
    } else {
      sendYouTubeCommand(iframeRef.current, "mute");
    }
  }, [isUnmuted, inView]);

  const embedSrc = useMemo(() => {
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : "";
    return `https://www.youtube-nocookie.com/embed/${entry.youtubeId}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${entry.youtubeId}&controls=1&modestbranding=1&rel=0&enablejsapi=1${origin}`;
  }, [entry.youtubeId]);

  const youtubeUrl = entry.isShort
    ? `https://www.youtube.com/shorts/${entry.youtubeId}`
    : `https://www.youtube.com/watch?v=${entry.youtubeId}`;

  return (
    <article
      ref={cardRef}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-[#0b1012] transition-all duration-300 sm:rounded-2xl",
        isUnmuted
          ? "border-brand shadow-[0_18px_50px_-18px_rgba(46,230,214,0.65)]"
          : "border-white/10 hover:border-brand/45",
      )}
    >
      {/* Área do vídeo (reproduz automaticamente sem áudio) */}
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#040708]">
        {inView ? (
          <iframe
            ref={iframeRef}
            src={embedSrc}
            title={`${entry.guest} — ${entry.day} de ${monthName} de ${year}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="size-full border-0"
          />
        ) : (
          <img
            src={youtubeThumbnail(entry.youtubeId, "hq")}
            alt={`Participação de ${entry.guest}`}
            loading="lazy"
            className="size-full object-cover opacity-80"
          />
        )}

        {/* Folhinha criativa de calendário (Dia + Mês) */}
        <div
          className="pointer-events-none absolute left-1.5 top-1.5 z-10 flex w-9 flex-col overflow-hidden rounded-lg border border-brand/40 bg-[#05080a]/90 text-center shadow-[0_10px_25px_rgba(0,0,0,0.7)] backdrop-blur-md sm:left-2.5 sm:top-2.5 sm:w-12 sm:rounded-xl"
          aria-label={`Dia ${entry.day} de ${monthName} de ${year}`}
        >
          <span className="bg-brand px-0.5 py-0.5 text-[0.48rem] font-extrabold uppercase tracking-[0.1em] text-[#031110] sm:px-1 sm:text-[0.58rem] sm:tracking-[0.14em]">
            {monthShort}
          </span>
          <span className="font-display py-0.5 text-base leading-none text-white sm:py-1 sm:text-xl">
            {entry.day}
          </span>
        </div>

        {/* Botão de áudio: Escutar / Sem áudio */}
        <button
          type="button"
          onClick={() => onToggleAudio(entry.id)}
          aria-pressed={isUnmuted}
          aria-label={
            isUnmuted
              ? `Silenciar vídeo de ${entry.guest}`
              : `Escutar vídeo de ${entry.guest}`
          }
          className={cn(
            "absolute right-1.5 top-1.5 z-10 inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[0.56rem] font-bold uppercase tracking-[0.08em] shadow-lg backdrop-blur-md transition-all duration-300 sm:right-2.5 sm:top-2.5 sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[0.66rem] sm:tracking-[0.12em]",
            isUnmuted
              ? "border-brand bg-brand text-[#031110] shadow-[0_0_24px_rgba(46,230,214,0.85)]"
              : "border-white/25 bg-black/75 text-white hover:border-brand hover:bg-black/90 hover:text-brand-soft",
          )}
        >
          {isUnmuted ? (
            <>
              <Volume2 className="size-3 sm:size-3.5" aria-hidden="true" />
              <span className="sm:hidden">Som</span>
              <span className="hidden sm:inline">Com áudio</span>
            </>
          ) : (
            <>
              <VolumeX className="size-3 text-brand sm:size-3.5" aria-hidden="true" />
              <span>Escutar</span>
            </>
          )}
        </button>
      </div>

      {/* Informações compactas da participação */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
        <div>
          <p className="truncate text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-brand sm:text-[0.65rem] sm:tracking-[0.14em]">
            Dia {entry.day} {monthShort} · {year}
          </p>
          <h4 className="mt-1 line-clamp-1 text-xs font-semibold text-white sm:text-sm">
            {entry.guest}
          </h4>
          <p className="mt-1 line-clamp-2 text-[0.68rem] leading-snug text-muted-foreground sm:text-[0.75rem] sm:leading-relaxed">
            {entry.subtitle}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-white/8 pt-2 sm:mt-3 sm:pt-2.5">
          <button
            type="button"
            onClick={() => onToggleAudio(entry.id)}
            className={cn(
              "inline-flex items-center gap-1 text-[0.62rem] font-semibold transition sm:text-[0.7rem]",
              isUnmuted ? "text-brand" : "text-[#b6c4c9] hover:text-brand",
            )}
          >
            {isUnmuted ? (
              <>
                <Volume2 className="size-3 sm:size-3.5" aria-hidden="true" />
                <span className="sm:hidden">Mudo</span>
                <span className="hidden sm:inline">Silenciar</span>
              </>
            ) : (
              <>
                <VolumeX className="size-3 text-brand sm:size-3.5" aria-hidden="true" />
                <span className="sm:hidden">Ouvir</span>
                <span className="hidden sm:inline">Ativar áudio</span>
              </>
            )}
          </button>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[0.62rem] font-medium text-[#8fa0a6] transition hover:text-brand sm:gap-1 sm:text-[0.7rem]"
            aria-label={`Abrir vídeo de ${entry.guest} no YouTube`}
          >
            <span>YouTube</span>
            <ExternalLink className="size-2.5 sm:size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function GuestCalendar() {
  const monthGroups = useMemo(
    () => groupCalendarEntriesByMonth(GUEST_CALENDAR_ENTRIES),
    [],
  );
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  const visibleGroups = useMemo(() => {
    if (selectedMonth === "all") return monthGroups;
    return monthGroups.filter(group => group.key === selectedMonth);
  }, [monthGroups, selectedMonth]);

  const handleToggleAudio = (entryId: string) => {
    setActiveAudioId(current => (current === entryId ? null : entryId));
  };

  if (monthGroups.length === 0) return null;

  return (
    <section
      id="calendario"
      className="relative border-t border-white/8 bg-[#06090b] py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute right-0 top-12 -z-10 size-[420px] rounded-full bg-brand/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Calendário de participações"
            title="Quem passou por aqui mês a mês"
            description="Acompanhe os convidados por mês. Os vídeos reproduzem automaticamente sem áudio — clique em Escutar no vídeo que quiser ouvir."
            action={
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filtrar calendário por mês"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMonth === "all"}
                  onClick={() => setSelectedMonth("all")}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300",
                    selectedMonth === "all"
                      ? "border-brand bg-brand text-[#04100f] shadow-[0_10px_28px_-12px_rgba(46,230,214,0.85)]"
                      : "border-white/12 text-[#a9b8bd] hover:border-white/30 hover:text-white",
                  )}
                >
                  Todos os meses
                </button>
                {monthGroups.map(group => (
                  <button
                    key={group.key}
                    type="button"
                    role="tab"
                    aria-selected={selectedMonth === group.key}
                    onClick={() => setSelectedMonth(group.key)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300",
                      selectedMonth === group.key
                        ? "border-brand bg-brand text-[#04100f] shadow-[0_10px_28px_-12px_rgba(46,230,214,0.85)]"
                        : "border-white/12 text-[#a9b8bd] hover:border-white/30 hover:text-white",
                    )}
                  >
                    <span>{group.monthName}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[0.62rem]",
                        selectedMonth === group.key
                          ? "bg-black/15 text-[#04100f]"
                          : "bg-white/8 text-brand-soft",
                      )}
                    >
                      {group.entries.length}
                    </span>
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>

        <div className="mt-12 space-y-12">
          {visibleGroups.map(group => (
            <div key={group.key}>
              {/* Cabeçalho criativo do Mês */}
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/12 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-soft">
                  <CalendarDays className="size-3.5 text-brand" aria-hidden="true" />
                  Mês {group.monthName} · {group.year}
                </span>
                <span className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#7a8c94]">
                  {group.entries.length}{" "}
                  {group.entries.length === 1 ? "participação" : "participações"}
                </span>
                <div
                  className="hidden h-px flex-1 bg-gradient-to-r from-brand/30 via-white/10 to-transparent sm:block"
                  aria-hidden="true"
                />
              </div>

              {/* Grade dividida em 2 colunas no celular e 4 colunas no computador */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
                {group.entries.map((entry, idx) => (
                  <Reveal key={entry.id} delay={(idx % 4) * 70}>
                    <CalendarVideoCard
                      entry={entry}
                      monthName={group.monthName}
                      monthShort={group.monthShort}
                      year={group.year}
                      isUnmuted={activeAudioId === entry.id}
                      onToggleAudio={handleToggleAudio}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
