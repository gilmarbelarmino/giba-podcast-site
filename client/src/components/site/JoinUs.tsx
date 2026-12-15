import { cn } from "@/lib/utils";
import type { SiteContent } from "@shared/content";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Gem,
  Globe,
  Handshake,
  Lightbulb,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageCircleQuestion,
  Mic,
  MonitorPlay,
  PlayCircle,
  Scissors,
  Share2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { Link } from "wouter";
import { PlatformIcon, Reveal, useSpotlight } from "./primitives";

const WHATSAPP_NUMBER = "5511961526673";
const WHATSAPP_DISPLAY = "(11) 96152-6673";

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function GuestsSubNav({ active }: { active: "convidados" | "junte-se" }) {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
      <div
        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0a1114]/90 p-1.5 backdrop-blur"
        role="tablist"
        aria-label="Seções de Convidados"
      >
        <Link
          href="/convidados"
          role="tab"
          aria-selected={active === "convidados"}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:px-5 sm:text-[0.78rem]",
            active === "convidados"
              ? "bg-brand text-[#04100f] shadow-[0_8px_24px_-8px_rgba(46,230,214,0.85)]"
              : "text-[#a9b8bd] hover:bg-white/[0.05] hover:text-white",
          )}
        >
          <Users className="size-3.5" aria-hidden="true" />
          Convidados
        </Link>
        <Link
          href="/convidados/junte-se"
          role="tab"
          aria-selected={active === "junte-se"}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:px-5 sm:text-[0.78rem]",
            active === "junte-se"
              ? "bg-brand text-[#04100f] shadow-[0_8px_24px_-8px_rgba(46,230,214,0.85)]"
              : "text-[#a9b8bd] hover:bg-white/[0.05] hover:text-white",
          )}
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
          Junte-se
        </Link>
      </div>

      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#7a8f96]">
        {active === "junte-se"
          ? "Proposta oficial · Participação e Parcerias"
          : "Conheça quem já passou pelo estúdio ou junte-se ao podcast"}
      </p>
    </div>
  );
}

const DEFAULT_SOCIAL_URLS: Record<"Instagram" | "YouTube" | "TikTok" | "Spotify", string> = {
  Instagram: "https://www.instagram.com/gibapodcast/",
  YouTube: "https://www.youtube.com/@gibapodcast",
  TikTok: "https://www.tiktok.com/@gibaaz4",
  Spotify: "https://open.spotify.com/show/6HUyKY9XyqDy8qrh77NIuh",
};

function resolveSocialUrl(
  content: SiteContent,
  platform: "Instagram" | "YouTube" | "TikTok" | "Spotify",
) {
  const fromContent = content.social.find(item => item.platform === platform)?.url;
  return fromContent || DEFAULT_SOCIAL_URLS[platform];
}

const AUDIENCE_CARDS = [
  {
    platform: "Instagram" as const,
    value: "7.620",
    label: "seguidores no",
    badge: "Instagram",
    accent: "from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    delay: "0s",
  },
  {
    platform: "YouTube" as const,
    value: "1.159",
    label: "inscritos no",
    badge: "YouTube",
    accent: "from-[#ff3131] to-[#c40000]",
    delay: "-1.6s",
  },
  {
    platform: "TikTok" as const,
    value: "780",
    label: "seguidores no",
    badge: "TikTok",
    accent: "from-[#182226] via-[#0c1012] to-[#19282c]",
    delay: "-3.2s",
  },
  {
    platform: "Spotify" as const,
    value: "890",
    label: "visualizações no",
    badge: "Spotify",
    accent: "from-[#22e066] to-[#129b44]",
    delay: "-4.8s",
  },
];

const AUDIENCE_HIGHLIGHTS = [
  { icon: CalendarDays, text: "Média de 4 podcasts mensais" },
  { icon: Handshake, text: "3 empresas apoiadoras" },
  { icon: Star, text: "1 empresa patrocinadora" },
  { icon: Globe, text: "Site oficial: www.gibapodcast.com.br" },
];

const STRUCTURE_ITEMS = [
  {
    icon: Mic,
    title: "Estúdio profissional",
    detail: "Áudio cristalino, múltiplas câmeras e ambientação de alto padrão.",
  },
  {
    icon: CalendarDays,
    title: "Média de 4 podcasts mensais",
    detail: "Frequência constante mantendo audiência ativa e recorrente.",
  },
  {
    icon: MonitorPlay,
    title: "Divulgação multiplataforma",
    detail: "Distribuição estratégica no Instagram, YouTube, TikTok, Spotify e Site Oficial.",
    showPlatforms: true,
  },
  {
    icon: Users,
    title: "3 empresas apoiadoras",
    detail: "Espaço reservado para marcas parceiras presentes na grade do programa.",
  },
  {
    icon: Handshake,
    title: "1 empresa patrocinadora",
    detail: "Cota principal com presença máxima e exclusividade mensal.",
  },
];

const PODCAST_BENEFITS = [
  {
    icon: Crown,
    title: "Autoridade e Notoriedade",
    description: "Reforce sua credibilidade e seja referência no seu segmento.",
  },
  {
    icon: Award,
    title: "Marketing Pessoal",
    description: "Conte sua história, compartilhe conhecimentos e fortaleça sua marca pessoal.",
  },
  {
    icon: Users,
    title: "Novos Clientes e Seguidores",
    description: "Conquiste um público qualificado e gere oportunidades de negócios.",
  },
  {
    icon: TrendingUp,
    title: "Expansão da Presença Digital",
    description: "Amplie seu alcance com conteúdo relevante e cortes estratégicos para as redes sociais.",
  },
];

const STRATEGY_STEPS = [
  {
    icon: MessageCircleQuestion,
    title: "Perguntas com ganchos virais",
    detail: "que despertam interesse e engajamento",
  },
  {
    icon: Brain,
    title: "PNL ativa",
    detail: "comunicação, conexão e notoriedade",
  },
  {
    icon: Scissors,
    title: "Cortes planejados",
    detail: "focados no seu objetivo",
  },
  {
    icon: Target,
    title: "Conteúdo alinhado à sua meta",
    detail: "marca pessoal, serviço ou projeto",
  },
];

const STRATEGY_RESULTS = [
  { icon: TrendingUp, label: "Mais visibilidade e reconhecimento." },
  { icon: Users, label: "Fortalecimento da sua autoridade." },
  { icon: Handshake, label: "Atração de novos clientes e oportunidades." },
  { icon: PlayCircle, label: "Conteúdo reutilizável em diversas plataformas." },
];

const SERIES_EPISODES = [
  {
    number: "01",
    icon: Award,
    description: "Sua história, trajetória e propósito.",
  },
  {
    number: "02",
    icon: Lightbulb,
    description: "Seu conhecimento na prática.",
  },
  {
    number: "03",
    icon: Users,
    description: "Como você gera valor para as pessoas.",
  },
  {
    number: "04",
    icon: TrendingUp,
    description: "Resultados, conquistas e próximos passos.",
  },
];

const SERIES_BENEFITS = [
  { icon: PlayCircle, label: "Entrevista profissional" },
  { icon: Scissors, label: "Conteúdo multiplicado" },
  { icon: Share2, label: "Maior visibilidade" },
  { icon: Gem, label: "Mais autoridade" },
  { icon: Megaphone, label: "Fortalecimento da sua marca pessoal e profissional" },
];

const STUDIOS = [
  {
    name: "Estúdio Embu das Artes",
    totalCost: "R$ 590,00",
    guestCost: "R$ 290,00",
    gibaCost: "R$ 290,00",
    whatsappMsg:
      "Olá, Gilmar! Vi a página Junte-se do GIBA Podcast e quero saber mais sobre a gravação no Estúdio Embu das Artes (R$ 290,00 convidado).",
  },
  {
    name: "Estúdio Vila Mariana",
    totalCost: "R$ 980,00",
    guestCost: "R$ 490,00",
    gibaCost: "R$ 490,00",
    whatsappMsg:
      "Olá, Gilmar! Vi a página Junte-se do GIBA Podcast e quero saber mais sobre a gravação no Estúdio Vila Mariana (R$ 490,00 convidado).",
  },
];

const DISTRIBUTION_ITEMS = [
  { platform: "YouTube" as const, label: "Divulgação no YouTube" },
  { platform: "Instagram" as const, label: "Conteúdo para Instagram" },
  { platform: "TikTok" as const, label: "Alcance no TikTok" },
  { icon: TrendingUp, label: "Mais visibilidade para sua marca" },
];

const PLAN_FEATURES = [
  { icon: Award, label: "Divulgação da marca", apoiadora: true, patrocinadora: true },
  { icon: Users, label: "Divulgação dos serviços", apoiadora: true, patrocinadora: true },
  { icon: MapPin, label: "Endereço e contatos", apoiadora: true, patrocinadora: true },
  { icon: Mic, label: "Propaganda nos podcasts", apoiadora: true, patrocinadora: true },
  { icon: MonitorPlay, label: "Podcast exclusivo mensal", apoiadora: false, patrocinadora: true },
  { icon: Scissors, label: "7 cortes profissionais mensais", apoiadora: false, patrocinadora: true },
  { icon: PlayCircle, label: "4 vídeos em colaboração", apoiadora: false, patrocinadora: true },
  {
    icon: TrendingUp,
    label: "Média de 4 inserções publicitárias mensais",
    apoiadora: true,
    patrocinadora: true,
  },
];

const QUICK_SECTIONS = [
  { href: "#junte-alcance", label: "O Poder do Podcast" },
  { href: "#junte-estrutura", label: "Estrutura" },
  { href: "#junte-beneficios", label: "Benefícios" },
  { href: "#junte-estrategia", label: "Estratégia" },
  { href: "#junte-serie", label: "Série Exclusiva" },
  { href: "#junte-investimento", label: "Investimento" },
  { href: "#junte-planos", label: "Apoiadora ou Patrocinadora" },
];

export function JoinUs({ content }: { content: SiteContent }) {
  const spotlight = useSpotlight();

  return (
    <div id="junte-se" className="relative py-20 lg:py-24">
      {/* Glow ambiental */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-brand/8 blur-[150px]" />

      <div className="container-x">
        {/* ================================================================
            BLOCO 1 — CAPA / APRESENTAÇÃO (Imagem 1)
           ================================================================ */}
        <Reveal>
          <section className="relative overflow-hidden rounded-[1.75rem] border border-brand/25 bg-gradient-to-br from-[#06171d] via-[#050c10] to-[#04090c] p-6 shadow-[0_32px_100px_-40px_rgba(46,230,214,0.35)] sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/15 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-24 size-80 rounded-full bg-brand/10 blur-[110px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
              {/* Lado visual da marca */}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="relative flex items-center justify-center">
                  <span className="absolute -inset-4 rounded-full bg-brand/20 blur-2xl" />
                  <img
                    src={content.brand.logoUrl}
                    alt="Logotipo oficial GIBA Podcast"
                    className="relative size-36 rounded-full border-2 border-brand/50 bg-black object-cover shadow-[0_0_50px_-10px_rgba(46,230,214,0.6)] sm:size-44"
                    width={176}
                    height={176}
                  />
                </div>

                {/* Ondas sonoras decorativas */}
                <div className="mt-6 flex items-end gap-1.5" aria-hidden="true">
                  {[14, 26, 18, 34, 22, 42, 24, 32, 16, 28, 20, 14].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}px` }}
                      className="w-1 rounded-full bg-gradient-to-t from-brand-deep via-brand to-brand-soft opacity-80"
                    />
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#c7d6dc] lg:justify-start">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá, Gilmar! Vim pela página Junte-se do site GIBA Podcast e gostaria de conversar.",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-brand"
                  >
                    <MessageCircle className="size-4 text-brand" />
                    {WHATSAPP_DISPLAY}
                  </a>
                  <span className="hidden text-white/20 sm:inline">|</span>
                  <span className="inline-flex items-center gap-2 text-[#a9bdc4]">
                    <Globe className="size-4 text-brand" />
                    gibapodcast.com.br
                  </span>
                </div>
              </div>

              {/* Conteúdo principal da capa */}
              <div className="text-center lg:text-left">
                <span className="eyebrow justify-center lg:justify-start">
                  Participe do GIBA Podcast
                </span>

                <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 lg:justify-start">
                  <h1 className="display-title text-[clamp(3rem,7vw,5.2rem)] leading-none text-white">
                    GIBA
                  </h1>
                  <span className="font-script text-[clamp(2rem,4.2vw,3.3rem)] leading-none text-brand-soft">
                    Podcast
                  </span>
                </div>

                <p className="mt-5 text-[clamp(1.2rem,2.4vw,1.85rem)] font-medium leading-snug text-white/95">
                  Conhecimento, autoridade e visibilidade para{" "}
                  <span className="mt-1 inline-block rounded-full bg-brand px-4 py-1 font-bold text-[#04100f] shadow-[0_8px_28px_-8px_rgba(46,230,214,0.85)]">
                    sua marca.
                  </span>
                </p>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem] lg:mx-0 mx-auto">
                  Conheça nossos números, estrutura de estúdio, formatos de participação e planos
                  para empresas apoiadoras e patrocinadoras.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá, Gilmar! Vi a página Participe do GIBA Podcast e quero saber como participar ou divulgar minha marca.",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle className="size-4" />
                    Falar no WhatsApp
                  </a>
                  <a href="#junte-investimento" className="btn btn-ghost">
                    Ver valores e planos
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Navegação rápida entre as seções da página */}
            <nav
              aria-label="Seções da proposta Participe"
              className="relative mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-6 lg:justify-start"
            >
              {QUICK_SECTIONS.map((sec, idx) => (
                <a
                  key={sec.href}
                  href={sec.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#c0d0d6] transition hover:border-brand/50 hover:bg-brand/10 hover:text-white"
                >
                  <span className="font-semibold text-brand">0{idx + 1}</span>
                  {sec.label}
                </a>
              ))}
            </nav>
          </section>
        </Reveal>

        {/* ================================================================
            BLOCO 2 — O PODER DO GIBA PODCAST (Imagem 2)
           ================================================================ */}
        <section id="junte-alcance" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">01 · Alcance e audiência</span>
              <h2 className="display-title mt-4 text-[clamp(2.2rem,5vw,3.8rem)] text-white">
                O PODER DO{" "}
                <span className="inline-block -skew-x-6 rounded-lg bg-brand px-4 py-1 text-[#04100f]">
                  <span className="inline-block skew-x-6">GIBA PODCAST</span>
                </span>
              </h2>
            </div>
          </Reveal>

          {/* 4 cards de redes sociais com ícones 3D sutis e link direto */}
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {AUDIENCE_CARDS.map((card, index) => {
              const href = resolveSocialUrl(content, card.platform);
              return (
                <Reveal key={card.badge} delay={index * 75}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${card.badge} do GIBA Podcast`}
                    {...spotlight}
                    className="card-surface spotlight group flex h-full flex-col items-center justify-between rounded-[1.35rem] border border-brand/25 bg-gradient-to-b from-[#0a181e] to-[#060d10] p-5 text-center shadow-[0_20px_50px_-30px_rgba(46,230,214,0.4)] transition duration-300 hover:-translate-y-1.5 hover:border-brand/75 hover:shadow-[0_28px_60px_-24px_rgba(46,230,214,0.55)] sm:p-7"
                  >
                    <div className="icon-3d-stage pt-1">
                      <span
                        style={{ animationDelay: card.delay }}
                        className={cn(
                          "icon-3d-tile grid size-14 place-items-center rounded-2xl border border-white/25 bg-gradient-to-br text-white sm:size-16",
                          card.accent,
                        )}
                      >
                        <PlatformIcon
                          platform={card.platform}
                          className="size-7 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)] sm:size-8"
                        />
                      </span>
                      <span
                        style={{ animationDelay: card.delay }}
                        className="icon-3d-shadow"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-3">
                      <p className="font-display text-[clamp(2.1rem,4.5vw,3.15rem)] leading-none tracking-tight text-white tabular-nums">
                        {card.value}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#b5c7cd] sm:text-sm">
                        {card.label}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-bold tracking-wide text-[#04100f] transition group-hover:brightness-110 sm:text-sm">
                      {card.badge}
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Barra destacada de total somado */}
          <Reveal delay={160} className="mt-6">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-brand/45 bg-gradient-to-r from-brand/10 via-brand/18 to-brand/10 px-6 py-5 text-center shadow-[0_0_45px_-18px_rgba(46,230,214,0.65)] sm:flex-row sm:gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-brand/40 bg-[#051216] text-brand">
                <Users className="size-6" />
              </span>
              <p className="text-lg font-semibold text-white sm:text-2xl lg:text-3xl">
                <span className="font-display mr-2 text-[clamp(1.9rem,4vw,2.75rem)] text-brand-soft tabular-nums">
                  9.559
                </span>
                seguidores e inscritos somados
              </p>
            </div>
          </Reveal>

          {/* 4 indicadores complementares */}
          <Reveal delay={220} className="mt-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {AUDIENCE_HIGHLIGHTS.map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#081014]/90 px-4 py-3.5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-medium leading-snug text-[#dce7eb] sm:text-[0.82rem]">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* ================================================================
            BLOCO 3 — UMA ESTRUTURA PROFISSIONAL PARA SUA MARCA (Imagem 3)
           ================================================================ */}
        <section id="junte-estrutura" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">02 · Infraestrutura e produção</span>
              <h2 className="display-title mt-4 text-[clamp(2.1rem,4.8vw,3.6rem)] text-white">
                UMA ESTRUTURA PROFISSIONAL{" "}
                <span className="mt-1 inline-block -skew-x-6 rounded-lg bg-brand px-4 py-1 text-[#04100f]">
                  <span className="inline-block skew-x-6">PARA SUA MARCA</span>
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            {/* Foto real do estúdio */}
            <Reveal className="flex">
              <div className="relative flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-brand/25 bg-[#071014]">
                <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden lg:min-h-[420px]">
                  <img
                    src="/assets/estudio-giba.jpg"
                    alt="Estúdio oficial do GIBA Podcast durante gravação"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05090b] via-[#05090b]/25 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 backdrop-blur">
                    <img
                      src={content.brand.logoUrl}
                      alt=""
                      className="size-7 rounded-full border border-brand/50 object-cover"
                    />
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white">
                      Estúdio GIBA Podcast
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-2xl uppercase leading-tight text-white sm:text-3xl">
                      Produção completa em áudio e vídeo
                    </p>
                    <p className="mt-2 max-w-md text-sm text-[#c4d3d9]">
                      Ambiente preparado para entrevistas, conversas ao vivo e geração de conteúdo
                      de alta qualidade para posicionar sua marca.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 5 cards empilhados com borda ciano */}
            <div className="flex flex-col justify-between gap-3.5">
              {STRUCTURE_ITEMS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 65}>
                    <div className="group flex items-center gap-4 rounded-2xl border border-brand/30 bg-gradient-to-r from-[#08171d] to-[#060c10] px-5 py-4 shadow-[0_12px_32px_-22px_rgba(46,230,214,0.55)] transition hover:border-brand/70 hover:bg-[#0a1d24]">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-brand/35 bg-brand/12 text-brand transition group-hover:bg-brand group-hover:text-[#04100f]">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1 border-l border-white/10 pl-4">
                        <h3 className="text-base font-bold leading-snug text-white sm:text-[1.05rem]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-[0.8rem]">
                          {item.detail}
                        </p>
                        {item.showPlatforms ? (
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            {(["Instagram", "YouTube", "TikTok", "Spotify"] as const).map(p => (
                              <a
                                key={p}
                                href={resolveSocialUrl(content, p)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] font-medium text-white/90 transition hover:border-brand/60 hover:bg-brand/15 hover:text-brand-soft"
                              >
                                <PlatformIcon platform={p} className="size-3.5 text-brand" />
                                {p}
                              </a>
                            ))}
                            <Link
                              href="/"
                              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] font-medium text-white/90 transition hover:border-brand/60 hover:bg-brand/15 hover:text-brand-soft"
                            >
                              <Globe className="size-3.5 text-brand" />
                              Site
                            </Link>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            BLOCO 4 — BENEFÍCIOS DE ESTAR NO GIBA PODCAST
           ================================================================ */}
        <section id="junte-beneficios" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">03 · Valor para você e sua marca</span>
              <h2 className="display-title mt-4 text-[clamp(2.1rem,4.8vw,3.6rem)] text-white">
                BENEFÍCIOS DE ESTAR NO{" "}
                <span className="mt-1 inline-block -skew-x-6 rounded-lg bg-brand px-4 py-1 text-[#04100f]">
                  <span className="inline-block skew-x-6">GIBA PODCAST</span>
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#c6d6dc] sm:text-base">
                Uma vitrine estratégica para você se posicionar, conquistar visibilidade e gerar
                novas oportunidades.
              </p>
            </div>
          </Reveal>

          {/* 4 cards em grade 2x2 */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PODCAST_BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={index * 75}>
                  <article
                    {...spotlight}
                    className="card-surface spotlight group flex h-full items-start gap-5 rounded-[1.45rem] border border-brand/35 bg-gradient-to-br from-[#091c23] via-[#071217] to-[#050b0e] p-6 shadow-[0_18px_50px_-28px_rgba(46,230,214,0.45)] transition hover:-translate-y-1 hover:border-brand/75 sm:p-7"
                  >
                    <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-brand/60 bg-brand/10 text-brand shadow-[0_0_28px_-8px_rgba(46,230,214,0.75)] transition group-hover:bg-brand group-hover:text-[#04100f]">
                      <Icon className="size-7" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold leading-snug text-brand-soft sm:text-2xl">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#d4e2e7] sm:text-[0.95rem]">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Faixa de conversão de Benefícios */}
          <Reveal delay={180} className="mt-7">
            <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-brand/45 bg-gradient-to-r from-[#071920] via-[#0a232b] to-[#071920] px-6 py-4 text-center shadow-[0_0_45px_-20px_rgba(46,230,214,0.65)] md:flex-row md:rounded-full md:px-7 md:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand/45 bg-brand/12 text-brand">
                  <Target className="size-5" />
                </span>
                <p className="text-sm font-semibold leading-snug text-white sm:text-base">
                  O Giba Podcast conecta você a mais visibilidade,{" "}
                  <span className="text-brand-soft">relacionamento e resultados reais.</span>
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Olá, Gilmar! Vi os benefícios de participar do GIBA Podcast e quero planejar o meu episódio.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-extrabold text-[#04100f] shadow-[0_10px_28px_-8px_rgba(46,230,214,0.85)] transition hover:brightness-105 sm:text-sm"
              >
                <PlayCircle className="size-4" />
                Fale conosco e planeje o seu episódio!
              </a>
            </div>
          </Reveal>
        </section>

        {/* ================================================================
            BLOCO 5 — ESTRATÉGIA DE CONTEÚDO
           ================================================================ */}
        <section id="junte-estrategia" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">04 · Método de produção</span>
              <h2 className="display-title mt-4 text-[clamp(2.2rem,5vw,3.8rem)] text-white">
                ESTRATÉGIA DE{" "}
                <span className="mt-1 inline-block -skew-x-6 rounded-lg bg-brand px-4 py-1 text-[#04100f]">
                  <span className="inline-block skew-x-6">CONTEÚDO</span>
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#c6d6dc] sm:text-base">
                Como transformamos a sua entrevista em visibilidade, autoridade e resultados.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-[1.22fr_0.78fr]">
            {/* Esquerda: Nossa Estratégia no Episódio (fluxo em 4 passos) */}
            <Reveal className="flex">
              <div className="flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-brand/40 bg-gradient-to-b from-[#091c24] to-[#050c10] shadow-[0_24px_65px_-34px_rgba(46,230,214,0.45)]">
                <div className="border-b border-brand/25 bg-brand px-6 py-3.5 text-[#04100f]">
                  <h3 className="font-display text-xl uppercase tracking-wide sm:text-2xl">
                    NOSSA ESTRATÉGIA NO EPISÓDIO
                  </h3>
                </div>

                <div className="grid flex-1 grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
                  {STRATEGY_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.title}
                        className="relative flex flex-col items-center rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-center"
                      >
                        {idx < STRATEGY_STEPS.length - 1 ? (
                          <ChevronRight
                            className="pointer-events-none absolute -right-3.5 top-1/2 hidden size-5 -translate-y-1/2 text-brand lg:block"
                            aria-hidden="true"
                          />
                        ) : null}

                        <span className="grid size-13 place-items-center rounded-2xl border border-brand/35 bg-brand/12 text-brand">
                          <Icon className="size-6" />
                        </span>
                        <h4 className="mt-4 text-sm font-bold leading-snug text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#a8bfc7]">
                          ({step.detail})
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Direita: Resultado da Estratégia (4 cards empilhados) */}
            <Reveal delay={100} className="flex">
              <div className="flex w-full flex-col gap-3">
                <div className="flex items-center gap-2.5 rounded-full bg-brand px-5 py-2.5 text-[#04100f] shadow-[0_10px_28px_-10px_rgba(46,230,214,0.85)]">
                  <CheckCircle2 className="size-5 shrink-0" />
                  <h3 className="font-display text-lg uppercase tracking-wide sm:text-xl">
                    RESULTADO DA ESTRATÉGIA
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  {STRATEGY_RESULTS.map(res => {
                    const Icon = res.icon;
                    return (
                      <div
                        key={res.label}
                        className="flex items-center gap-3.5 rounded-2xl border border-brand/35 bg-gradient-to-r from-[#081a21] to-[#060d11] px-4 py-3.5 transition hover:border-brand/70"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/30 bg-brand/12 text-brand">
                          <Icon className="size-5" />
                        </span>
                        <p className="text-sm font-semibold leading-snug text-white">
                          {res.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Faixa de conversão de Estratégia */}
          <Reveal delay={180} className="mt-7">
            <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-brand/45 bg-gradient-to-r from-[#071920] via-[#0a232b] to-[#071920] px-6 py-4 text-center shadow-[0_0_45px_-20px_rgba(46,230,214,0.65)] md:flex-row md:rounded-full md:px-7 md:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand/45 bg-brand/12 text-brand">
                  <Target className="size-5" />
                </span>
                <p className="text-sm font-semibold leading-snug text-white sm:text-base">
                  Tudo pensado para que a sua participação{" "}
                  <span className="text-brand-soft">gere impacto real e resultados duradouros.</span>
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Olá, Gilmar! Gostei muito da estratégia de conteúdo do GIBA Podcast e quero participar!",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-extrabold text-[#04100f] shadow-[0_10px_28px_-8px_rgba(46,230,214,0.85)] transition hover:brightness-105 sm:text-sm"
              >
                <PlayCircle className="size-4" />
                Participe do Giba Podcast!
              </a>
            </div>
          </Reveal>
        </section>

        {/* ================================================================
            BLOCO 6 — SÉRIE EXCLUSIVA: PROMOÇÃO DO ENTREVISTADO
           ================================================================ */}
        <section id="junte-serie" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">05 · Formato estratégico</span>
              <h2 className="display-title mt-4 text-[clamp(2.2rem,5vw,3.8rem)] text-white">
                SÉRIE EXCLUSIVA
              </h2>
              <div className="mt-3">
                <span className="inline-block -skew-x-6 rounded-xl bg-brand px-5 py-1.5 font-display text-[clamp(1.35rem,3.4vw,2.4rem)] uppercase tracking-wide text-[#04100f] shadow-[0_12px_36px_-12px_rgba(46,230,214,0.85)]">
                  <span className="inline-block skew-x-6">PROMOÇÃO DO ENTREVISTADO</span>
                </span>
              </div>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#c6d6dc] sm:text-base">
                Uma sequência de <strong className="text-white">4 episódios estratégicos</strong>{" "}
                para fortalecer sua imagem, compartilhar seu conhecimento e ampliar seu alcance.
              </p>
            </div>
          </Reveal>

          {/* Grade dos 4 episódios */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERIES_EPISODES.map((ep, index) => {
              const Icon = ep.icon;
              return (
                <Reveal key={ep.number} delay={index * 80}>
                  <article
                    {...spotlight}
                    className="card-surface spotlight group relative flex h-full flex-col items-center rounded-[1.4rem] border border-brand/30 bg-gradient-to-b from-[#091a21] to-[#050b0e] p-6 text-center shadow-[0_20px_50px_-30px_rgba(46,230,214,0.45)] transition hover:-translate-y-1.5 hover:border-brand/70"
                  >
                    <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-[#04100f]">
                      Episódio
                    </span>

                    <div className="mt-3 inline-block -skew-x-6 rounded-lg bg-brand px-5 py-1 font-display text-4xl leading-none text-[#04100f] shadow-[0_8px_24px_-8px_rgba(46,230,214,0.8)]">
                      <span className="inline-block skew-x-6">{ep.number}</span>
                    </div>

                    <span className="mt-6 grid size-14 place-items-center rounded-2xl border border-brand/30 bg-brand/10 text-brand transition group-hover:scale-105 group-hover:bg-brand group-hover:text-[#04100f]">
                      <Icon className="size-7" />
                    </span>

                    <p className="mt-5 text-base font-semibold leading-snug text-white">
                      {ep.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand/80">
                        <Mic className="size-3.5" />
                        GIBA Podcast
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Barra dos 5 benefícios */}
          <Reveal delay={180} className="mt-7">
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#071116] p-5 sm:grid-cols-2 lg:grid-cols-5">
              {SERIES_BENEFITS.map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3.5 py-3 lg:border-0 lg:bg-transparent lg:px-2"
                  >
                    <Icon className="size-6 shrink-0 text-brand" />
                    <span className="text-xs font-semibold leading-snug text-white sm:text-[0.8rem]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={220} className="mt-7 text-center">
            <a
              href={buildWhatsAppUrl(
                "Olá, Gilmar! Tenho interesse na Série Exclusiva (4 episódios estratégicos) do GIBA Podcast. Como funciona?",
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="size-4" />
              Quero saber mais sobre a Série Exclusiva
            </a>
          </Reveal>
        </section>

        {/* ================================================================
            BLOCO 7 — INVESTIMENTO NO GIBA PODCAST
           ================================================================ */}
        <section id="junte-investimento" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">06 · Participação em estúdio</span>
              <h2 className="display-title mt-4 text-[clamp(2.2rem,5vw,3.8rem)] text-white">
                INVESTIMENTO NO{" "}
                <span className="mt-1 inline-block -skew-x-6 rounded-lg bg-brand px-4 py-1 text-[#04100f]">
                  <span className="inline-block skew-x-6">GIBA PODCAST</span>
                </span>
              </h2>
              <p className="mt-4 text-base font-medium text-white sm:text-lg">
                Conhecimento que conecta.{" "}
                <span className="text-brand-soft">Conteúdo que engaja.</span>
              </p>
            </div>
          </Reveal>

          {/* 2 cards de estúdios */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STUDIOS.map((studio, index) => (
              <Reveal key={studio.name} delay={index * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand/35 bg-gradient-to-b from-[#0b1f27] to-[#060d11] shadow-[0_24px_60px_-32px_rgba(46,230,214,0.45)]">
                  {/* Cabeçalho do estúdio */}
                  <div className="flex items-center gap-3 border-b border-brand/20 bg-[#07151c] px-6 py-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                      <MapPin className="size-5" />
                    </span>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{studio.name}</h3>
                  </div>

                  {/* Painel de valores de alto contraste */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div className="overflow-hidden rounded-2xl bg-[#f4f8fa] text-[#08171e] shadow-inner">
                      <div className="border-b border-[#08171e]/10 px-5 py-5 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#174652]">
                          Custo do Estúdio
                        </p>
                        <p className="mt-1 font-display text-[clamp(2.3rem,5vw,3.1rem)] leading-none text-[#06151c] tabular-nums">
                          {studio.totalCost}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 divide-x divide-[#08171e]/12 bg-[#e8f3f6]">
                        <div className="px-4 py-4 text-center">
                          <p className="text-xs font-semibold text-[#174652]">
                            Convidado (paga):
                          </p>
                          <p className="mt-1 text-xl font-extrabold text-[#06151c] tabular-nums sm:text-2xl">
                            {studio.guestCost}
                          </p>
                        </div>
                        <div className="px-4 py-4 text-center">
                          <p className="text-xs font-semibold text-[#174652]">Giba (paga):</p>
                          <p className="mt-1 text-xl font-extrabold text-[#06151c] tabular-nums sm:text-2xl">
                            {studio.gibaCost}
                          </p>
                        </div>
                      </div>
                    </div>

                    <a
                      href={buildWhatsAppUrl(studio.whatsappMsg)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary mt-5 w-full"
                    >
                      <MessageCircle className="size-4" />
                      Agendar em {studio.name.replace("Estúdio ", "")}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 2 cards de Cortes */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal delay={120}>
              <div className="flex h-full items-center gap-5 rounded-[1.35rem] border border-brand/35 bg-gradient-to-r from-[#081b22] to-[#060f14] p-6 shadow-[0_16px_45px_-28px_rgba(46,230,214,0.55)]">
                <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-brand/55 bg-brand/10 text-brand shadow-[0_0_24px_-6px_rgba(46,230,214,0.75)]">
                  <Scissors className="size-7" />
                </span>
                <div>
                  <p className="text-base font-bold text-white sm:text-lg">
                    Edição de Cortes{" "}
                    <span className="block text-xs font-medium text-[#9fb7bf] sm:inline">
                      (opcional do convidado)
                    </span>
                  </p>
                  <p className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-3xl text-brand sm:text-4xl tabular-nums">
                      R$ 49,99
                    </span>
                    <span className="text-sm font-medium text-[#cfe0e6]">por corte</span>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="flex h-full items-center gap-5 rounded-[1.35rem] border border-brand/35 bg-gradient-to-r from-[#081b22] to-[#060f14] p-6 shadow-[0_16px_45px_-28px_rgba(46,230,214,0.55)]">
                <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-brand/55 bg-brand/10 text-brand shadow-[0_0_24px_-6px_rgba(46,230,214,0.75)]">
                  <Clock className="size-7" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#dce9ed] sm:text-base">
                    Em um podcast de 60 min, a média será de
                  </p>
                  <p className="mt-1 font-display text-3xl leading-none text-brand sm:text-4xl">
                    13 cortes
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#b8ccd3] sm:text-sm">
                    próprios para as redes sociais.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Barra clara de entregáveis de divulgação */}
          <Reveal delay={220} className="mt-6">
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f4f8fa] px-5 py-4 text-[#071820] shadow-lg lg:grid-cols-4">
              {DISTRIBUTION_ITEMS.map(item => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl px-2 py-1.5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#071820] text-brand">
                    {"platform" in item && item.platform ? (
                      <PlatformIcon platform={item.platform} className="size-5" />
                    ) : item.icon ? (
                      <item.icon className="size-5" />
                    ) : null}
                  </span>
                  <span className="text-xs font-bold leading-snug text-[#071820] sm:text-sm">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ================================================================
            BLOCO 8 — APOIADORA OU PATROCINADORA
           ================================================================ */}
        <section id="junte-planos" className="pt-20 lg:pt-28">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow justify-center">07 · Planos mensais para marcas</span>
              <div className="mt-4 inline-flex flex-wrap items-center justify-center rounded-full border border-brand/45 bg-[#07171d] px-6 py-2.5 shadow-[0_0_40px_-16px_rgba(46,230,214,0.6)] sm:px-9">
                <h2 className="display-title text-[clamp(1.75rem,4.4vw,3.1rem)] text-white">
                  APOIADORA <span className="text-brand">OU</span> PATROCINADORA
                </h2>
              </div>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Compare os benefícios mensais e escolha o plano ideal para conectar sua empresa ao
                público do GIBA Podcast.
              </p>
            </div>
          </Reveal>

          {/* Comparativo lado a lado */}
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* PLANO 1 — APOIADORA */}
            <Reveal delay={60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#f7fafb] text-[#071920] shadow-[0_28px_80px_-40px_rgba(0,0,0,0.9)]">
                <div className="flex items-center gap-4 border-b border-[#071920]/10 bg-gradient-to-r from-[#0c857d] via-[#17a9a0] to-[#0a5b58] px-6 py-5 text-white">
                  <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                    <Megaphone className="size-7 text-white" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                      Plano Mensal
                    </p>
                    <h3 className="font-display text-3xl leading-none tracking-wide text-white">
                      APOIADORA
                    </h3>
                    <p className="mt-1 text-base font-extrabold text-[#dffef9] sm:text-lg">
                      R$ 300,00 mensais
                    </p>
                  </div>
                </div>

                <ul className="flex flex-1 flex-col divide-y divide-[#071920]/8 px-5 py-3 sm:px-6">
                  {PLAN_FEATURES.map(feature => {
                    const Icon = feature.icon;
                    const included = feature.apoiadora;
                    return (
                      <li
                        key={`apoiadora-${feature.label}`}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            className={cn(
                              "size-5 shrink-0",
                              included ? "text-[#0a5b58]" : "text-[#8ea0a6]",
                            )}
                          />
                          <span
                            className={cn(
                              "text-sm font-semibold sm:text-[0.94rem]",
                              included ? "text-[#071920]" : "text-[#7a8d94] line-through",
                            )}
                          >
                            {feature.label}
                          </span>
                        </div>
                        {included ? (
                          <CheckCircle2
                            className="size-6 shrink-0 text-[#19a94b]"
                            aria-label="Incluso"
                          />
                        ) : (
                          <XCircle
                            className="size-6 shrink-0 text-[#df2b2b]"
                            aria-label="Não incluso"
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-[#071920]/10 bg-[#eef5f7] p-5 sm:p-6">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá, Gilmar! Quero saber mais para minha empresa ser APOIADORA do GIBA Podcast (R$ 300,00 mensais).",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071920] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0d2d39]"
                  >
                    <MessageCircle className="size-4 text-brand" />
                    Quero ser Empresa Apoiadora
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* PLANO 2 — PATROCINADORA */}
            <Reveal delay={140}>
              <article className="relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border-2 border-brand bg-[#f7fafb] text-[#071920] shadow-[0_28px_90px_-30px_rgba(46,230,214,0.45)]">
                <div className="flex items-center justify-between gap-4 border-b border-[#071920]/10 bg-gradient-to-r from-[#072129] via-[#0c5d63] to-[#139c94] px-6 py-5 text-white">
                  <div className="flex items-center gap-4">
                    <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-brand/25 backdrop-blur">
                      <Crown className="size-7 text-brand-soft" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-soft">
                        Plano Completo
                      </p>
                      <h3 className="font-display text-3xl leading-none tracking-wide text-white">
                        PATROCINADORA
                      </h3>
                      <p className="mt-1 text-base font-extrabold text-brand-soft sm:text-lg">
                        R$ 1.200,00 mensais
                      </p>
                    </div>
                  </div>

                  <span className="hidden rounded-full bg-brand px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#04100f] sm:inline-flex">
                    Tudo incluso
                  </span>
                </div>

                <ul className="flex flex-1 flex-col divide-y divide-[#071920]/8 px-5 py-3 sm:px-6">
                  {PLAN_FEATURES.map(feature => {
                    const Icon = feature.icon;
                    return (
                      <li
                        key={`patrocinadora-${feature.label}`}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="size-5 shrink-0 text-[#0a5b58]" />
                          <span className="text-sm font-semibold text-[#071920] sm:text-[0.94rem]">
                            {feature.label}
                          </span>
                        </div>
                        <CheckCircle2
                          className="size-6 shrink-0 text-[#19a94b]"
                          aria-label="Incluso"
                        />
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-[#071920]/10 bg-[#e6f7f5] p-5 sm:p-6">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá, Gilmar! Quero saber mais para minha empresa ser PATROCINADORA do GIBA Podcast (R$ 1.200,00 mensais).",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-extrabold text-[#04100f] shadow-[0_12px_30px_-10px_rgba(46,230,214,0.85)] transition hover:brightness-105"
                  >
                    <MessageCircle className="size-4" />
                    Quero ser Empresa Patrocinadora
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ================================================================
            CTA FINAL DE CONVERSÃO
           ================================================================ */}
        <Reveal delay={120} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-brand/30 bg-gradient-to-r from-[#071a20] via-[#061116] to-[#081b21] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                Pronto para começar?
              </p>
              <h3 className="display-title mt-2 text-[clamp(1.7rem,3.6vw,2.6rem)] text-white">
                Leve sua história ou sua marca para o GIBA Podcast
              </h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                Fale direto pelo WhatsApp {WHATSAPP_DISPLAY} para verificar agenda de estúdio,
                disponibilidade da Série Exclusiva ou cotas de apoio e patrocínio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  "Olá, Gilmar! Li toda a proposta da página Junte-se e quero agendar uma conversa sobre o GIBA Podcast.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle className="size-4" />
                Chamar no WhatsApp
              </a>
              <Link href="/contato" className="btn btn-ghost">
                Ir para Contato
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
