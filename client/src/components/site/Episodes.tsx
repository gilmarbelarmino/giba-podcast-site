import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  Clock,
  Cpu,
  ExternalLink,
  HeartPulse,
  Play,
  Radio,
  Scissors,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  formatEpisodeDate,
  youtubeThumbnail,
  type Episode,
  type SiteContent,
  type Topic,
} from "@shared/content";
import { Reveal, SectionHeading, useSpotlight } from "./primitives";

const TOPIC_ICONS: Record<Topic["icon"], LucideIcon> = {
  briefcase: Briefcase,
  cpu: Cpu,
  book: BookOpen,
  users: Users,
  heart: HeartPulse,
};

const FILTERS = ["Todos", "Episódio", "Corte", "Short", "Ao vivo"] as const;
type Filter = (typeof FILTERS)[number];

function Thumb({ episode, className }: { episode: Episode; className?: string }) {
  const src = episode.thumbnail || youtubeThumbnail(episode.youtubeId);
  const handleError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    if (episode.thumbnail) return;
    const img = event.currentTarget;
    if (!img.dataset.fallback) {
      img.dataset.fallback = "1";
      img.src = youtubeThumbnail(episode.youtubeId, "hq");
    }
  };

  return (
    <div className="relative size-full overflow-hidden bg-[#050b14]">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        onError={handleError}
        className="absolute inset-0 size-full scale-110 object-cover opacity-45 blur-xl"
      />
      <img
        src={src}
        alt={`Capa do episódio: ${episode.title}`}
        loading="lazy"
        onError={handleError}
        className={cn("relative z-10 size-full object-contain", className)}
      />
    </div>
  );
}

type LiveApiStream = Episode & {
  isUpcoming?: boolean;
  url?: string;
};

type LiveApiResponse = {
  ok: boolean;
  latestLive?: LiveApiStream | null;
  upcomingLive?: LiveApiStream | null;
  streams?: LiveApiStream[];
};

const FILTER_LABELS: Record<Filter, string> = {
  Todos: "Todos",
  Episódio: "Episódios",
  Corte: "Cortes",
  Short: "Shorts",
  "Ao vivo": "Ao vivo",
};

function TypeBadge({ episode }: { episode: Episode }) {
  if (episode.isLiveNow) {
    return (
      <span className="chip border-red-400/50 bg-red-600/90 text-white shadow-[0_0_24px_rgba(239,68,68,0.65)] backdrop-blur">
        <span className="size-2 animate-pulse rounded-full bg-white" aria-hidden="true" />
        Ao vivo agora
      </span>
    );
  }
  const Icon = episode.type === "Ao vivo" ? Radio : episode.type === "Corte" || episode.type === "Short" ? Scissors : Play;
  return (
    <span className="chip border-white/20 bg-black/60 backdrop-blur">
      <Icon className="size-3 text-brand" aria-hidden="true" />
      {episode.type}
    </span>
  );
}

function PlayerModal({ episode, onClose }: { episode: Episode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Player: ${episode.title}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
        aria-label="Fechar player"
      />
      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/12 bg-[#070b0c] shadow-[0_40px_120px_-30px_rgba(46,230,214,0.35)]">
        <div className="flex items-start justify-between gap-4 border-b border-white/8 px-5 py-4">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-brand">
              {episode.type} · {episode.category}
            </p>
            <h3 className="mt-1 truncate text-base font-semibold text-white">{episode.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/12 text-white transition hover:border-brand/60 hover:text-brand"
            aria-label="Fechar"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?autoplay=1&rel=0`}
            title={episode.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="size-full"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-muted-foreground">
          <span>
            {episode.guest ? `Com ${episode.guest} · ` : ""}
            {formatEpisodeDate(episode.date)}
          </span>
          <a
            href={
              episode.type === "Short"
                ? `https://www.youtube.com/shorts/${episode.youtubeId}`
                : `https://www.youtube.com/watch?v=${episode.youtubeId}`
            }
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-brand hover:text-brand-soft"
          >
            Abrir no YouTube
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Episodes({ content }: { content: SiteContent }) {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [playing, setPlaying] = useState<Episode | null>(null);
  const [liveStreams, setLiveStreams] = useState<LiveApiStream[]>([]);
  const [upcomingLive, setUpcomingLive] = useState<LiveApiStream | null>(null);
  const [syncedFromYouTube, setSyncedFromYouTube] = useState(false);
  const spotlight = useSpotlight();

  // Sincroniza automaticamente os vídeos ao vivo mais recentes do canal @gibapodcast
  useEffect(() => {
    let cancelled = false;
    fetch("/api/youtube-live.php")
      .then(res => (res.ok ? res.json() : null))
      .then((data: LiveApiResponse | null) => {
        if (cancelled || !data?.ok) return;
        if (Array.isArray(data.streams) && data.streams.length > 0) {
          setLiveStreams(data.streams);
          setSyncedFromYouTube(true);
        }
        if (data.upcomingLive) {
          setUpcomingLive(data.upcomingLive);
        }
      })
      .catch(() => {
        // Fallback silencioso para o catálogo local em shared/content.ts
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const mergedEpisodes = useMemo(() => {
    if (liveStreams.length === 0) return content.episodes;

    const existingByYoutubeId = new Map<string, Episode>();
    for (const ep of content.episodes) {
      if (!existingByYoutubeId.has(ep.youtubeId)) {
        existingByYoutubeId.set(ep.youtubeId, ep);
      }
    }

    const seenLiveIds = new Set<string>();
    const normalizedLives: Episode[] = liveStreams.map((stream, index) => {
      seenLiveIds.add(stream.youtubeId);
      const existing = existingByYoutubeId.get(stream.youtubeId);
      return {
        id: existing?.id ?? stream.id,
        title: stream.title || existing?.title || "Transmissão ao vivo · GIBA Podcast",
        guest: existing?.guest || stream.guest || "GIBA Podcast",
        date: stream.date || existing?.date || "",
        duration: stream.isLiveNow ? "Ao vivo agora" : (stream.duration || existing?.duration || "Ao vivo"),
        category: existing?.category ?? stream.category ?? "Vida Real",
        youtubeId: stream.youtubeId,
        thumbnail: existing?.thumbnail,
        description: existing?.description || stream.description,
        type: "Ao vivo",
        featured: index === 0,
        isLiveNow: Boolean(stream.isLiveNow),
        metaLabel: stream.metaLabel,
      };
    });

    const remaining = content.episodes
      .filter(ep => !seenLiveIds.has(ep.youtubeId))
      .map(ep => ({ ...ep, featured: false }));

    return [...normalizedLives, ...remaining];
  }, [content.episodes, liveStreams]);

  const featured = useMemo(
    () => mergedEpisodes.find(episode => episode.featured) ?? mergedEpisodes[0],
    [mergedEpisodes],
  );

  const list = useMemo(() => {
    const others = mergedEpisodes.filter(episode => episode.id !== featured?.id);
    if (filter === "Todos") return others;
    return others.filter(episode => episode.type === filter);
  }, [mergedEpisodes, featured?.id, filter]);

  if (!featured) return null;

  return (
    <section id="episodios" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand/5 blur-[140px]" />

      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow={content.episodesSection.eyebrow}
            title={content.episodesSection.title}
            description={content.episodesSection.description}
            action={
              <a
                href={content.brand.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Ver o canal
                <ArrowUpRight className="size-4" />
              </a>
            }
          />
        </Reveal>

        {/* Aviso compacto da próxima live agendada no canal, quando existir */}
        {upcomingLive ? (
          <Reveal delay={40} className="mt-8">
            <a
              href={`https://www.youtube.com/watch?v=${upcomingLive.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand/30 bg-brand/[0.07] px-5 py-3.5 transition hover:border-brand/60 hover:bg-brand/[0.12]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand/15 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand">
                  <Radio className="size-3" />
                  Próxima live
                </span>
                <p className="truncate text-sm font-medium text-white">
                  {upcomingLive.title}
                </p>
                {upcomingLive.metaLabel ? (
                  <span className="hidden text-xs text-muted-foreground md:inline">
                    · {upcomingLive.metaLabel}
                  </span>
                ) : null}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand group-hover:text-brand-soft">
                Ativar lembrete
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </Reveal>
        ) : null}

        {/* Destaque (sempre o último vídeo ao vivo do canal @gibapodcast) */}
        <Reveal delay={80} className={upcomingLive ? "mt-6" : "mt-12"}>
          <article
            {...spotlight}
            className="card-surface spotlight group grid overflow-hidden lg:grid-cols-[1.25fr_1fr]"
          >
            <button
              type="button"
              onClick={() => setPlaying(featured)}
              className="relative block aspect-video overflow-hidden bg-black text-left lg:aspect-auto lg:min-h-[380px]"
              aria-label={`Assistir: ${featured.title}`}
            >
              <Thumb
                episode={featured}
                className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <span className="absolute left-4 top-4">
                <TypeBadge episode={featured} />
              </span>
              <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand/70 bg-[#04100f]/75 text-brand shadow-[0_0_50px_-10px_rgba(46,230,214,0.8)] backdrop-blur transition-all duration-500 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                <Play className="size-7 translate-x-0.5 fill-current" />
              </span>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/80">
                <Clock className="size-3.5 text-brand" />
                {featured.duration || "Episódio completo"}
              </span>
            </button>

            <div className="flex flex-col justify-between gap-8 p-6 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                  <span className="rounded-full bg-brand/12 px-2.5 py-1 font-semibold text-brand">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-3.5" />
                    {formatEpisodeDate(featured.date)}
                  </span>
                  {syncedFromYouTube ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.62rem] text-white/75">
                      <span className="size-1.5 rounded-full bg-brand" />
                      Último ao vivo
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-[clamp(1.5rem,2.6vw,2.3rem)] font-semibold leading-tight text-white">
                  {featured.title}
                </h3>
                {featured.guest ? (
                  <p className="mt-2 text-sm text-brand-soft">Com {featured.guest}</p>
                ) : null}
                <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setPlaying(featured)} className="btn btn-primary">
                  <Play className="size-4 fill-current" />
                  {featured.isLiveNow ? "Assistir ao vivo" : "Assistir agora"}
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${featured.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  YouTube
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Filtros */}
        <div className="mt-14 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar episódios">
          {FILTERS.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300",
                filter === item
                  ? "border-brand bg-brand text-[#04100f] shadow-[0_10px_30px_-12px_rgba(46,230,214,0.8)]"
                  : "border-white/12 text-[#a9b8bd] hover:border-white/30 hover:text-white",
              )}
            >
              {FILTER_LABELS[item]}
            </button>
          ))}
          <span className="ml-auto text-[0.72rem] uppercase tracking-[0.16em] text-[#5f7178]">
            {list.length} {list.length === 1 ? "vídeo" : "vídeos"}
          </span>
        </div>

        {/* Grade */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((episode, index) => (
            <Reveal key={episode.id} delay={(index % 3) * 90}>
              <article
                {...spotlight}
                className="card-surface spotlight group flex h-full flex-col"
              >
                <button
                  type="button"
                  onClick={() => setPlaying(episode)}
                  className="relative block aspect-video overflow-hidden bg-black"
                  aria-label={`Assistir: ${episode.title}`}
                >
                  <Thumb
                    episode={episode}
                    className="opacity-90 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3">
                    <TypeBadge episode={episode} />
                  </span>
                  <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                    <Play className="size-4 translate-x-0.5 fill-current" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    <span className="text-brand">{episode.category}</span>
                    <span className="size-1 rounded-full bg-white/20" />
                    {formatEpisodeDate(episode.date)}
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-[1.02rem] font-semibold leading-snug text-white transition-colors group-hover:text-brand-soft">
                    {episode.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[0.84rem] leading-relaxed text-muted-foreground">
                    {episode.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[0.72rem] text-[#8fa0a6]">
                    <span className="truncate">{episode.guest}</span>
                    <button
                      type="button"
                      onClick={() => setPlaying(episode)}
                      className="inline-flex items-center gap-1 font-semibold text-brand transition hover:text-brand-soft"
                    >
                      Assistir
                      <Play className="size-3 fill-current" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-white/12 p-8 text-center text-sm text-muted-foreground">
            Ainda não há vídeos deste tipo. Experimente outro filtro.
          </p>
        ) : null}

        {/* Três pilares, uma conversa — integrado na parte inferior de Episódios */}
        <div className="mt-20 border-t border-white/8 pt-16">
          <Reveal>
            <SectionHeading
              eyebrow="Pilares editoriais"
              title="Três pilares, uma conversa"
              description="Cada episódio cruza vida real, tecnologia e esporte e qualidade de vida — porque nenhuma trajetória cabe em uma única caixa."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {content.topics.map((topic, index) => {
              const Icon = TOPIC_ICONS[topic.icon] ?? Briefcase;
              return (
                <Reveal key={topic.id} delay={index * 110}>
                  <article
                    {...spotlight}
                    className="card-surface spotlight group relative flex h-full flex-col gap-6 p-7 transition-transform duration-500 hover:-translate-y-1.5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl border border-brand/25 bg-brand/10 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-[#04100f]">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-display text-4xl leading-none text-white/8 transition-colors duration-500 group-hover:text-brand/30">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="display-title text-balance text-[1.45rem] leading-[1.12] text-white sm:text-[1.6rem]">
                        {topic.title}
                      </h3>
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-muted-foreground">
                        {topic.description}
                      </p>
                    </div>

                    <div className="mt-auto h-px w-full bg-gradient-to-r from-brand/60 via-white/10 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {playing ? <PlayerModal episode={playing} onClose={() => setPlaying(null)} /> : null}
    </section>
  );
}
