import { useSiteContent } from "@/lib/useSiteContent";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Episodes } from "@/components/site/Episodes";
import { Footer } from "@/components/site/Footer";
import { GuestCalendar } from "@/components/site/GuestCalendar";
import { Guests } from "@/components/site/Guests";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { JoinUs } from "@/components/site/JoinUs";
import { Marquee } from "@/components/site/Marquee";
import { Sponsorship } from "@/components/site/Sponsorship";
import { Stats } from "@/components/site/Stats";

export type SiteSection =
  | "inicio"
  | "episodios"
  | "calendario"
  | "sobre"
  | "convidados"
  | "junte-se"
  | "contato";

const SECTION_TITLES: Record<SiteSection, string> = {
  inicio: "",
  episodios: "Episódios",
  calendario: "Calendário de Participações",
  sobre: "Sobre o Podcast",
  convidados: "Convidados",
  "junte-se": "Junte-se — Convidados e Parcerias",
  contato: "Contato e Patrocínio",
};

const LEGACY_HASH_MAP: Record<string, string> = {
  "#episodios": "/episodios",
  "#calendario": "/calendario",
  "#sobre": "/sobre",
  "#convidados": "/convidados",
  "#junte-se": "/convidados/junte-se",
  "#patrocinio": "/contato",
  "#contato": "/contato",
};

export default function Home({ section = "inicio" }: { section?: SiteSection }) {
  const { content } = useSiteContent();
  const [, navigate] = useLocation();

  // Redireciona links antigos com âncora (#calendario, #contato, #patrocinio, etc.) para a página individual
  useEffect(() => {
    if (section !== "inicio") return;
    const target = LEGACY_HASH_MAP[window.location.hash];
    if (target) {
      navigate(target, { replace: true });
    }
  }, [section, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [section]);

  useEffect(() => {
    const pageTitle = SECTION_TITLES[section];
    document.title = pageTitle
      ? `${pageTitle} — ${content.brand.name}`
      : `${content.brand.name} — ${content.brand.tagline}`;
  }, [section, content.brand.name, content.brand.tagline]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      <Header brand={content.brand} />

      <main className={section === "inicio" ? "flex-1" : "flex-1 pt-12"}>
        {section === "inicio" ? (
          <>
            <Hero content={content} />
            <Marquee items={content.marquee} />
            <Stats stats={content.stats} />
          </>
        ) : null}

        {section === "episodios" ? <Episodes content={content} /> : null}

        {section === "calendario" ? <GuestCalendar /> : null}

        {section === "sobre" ? (
          <>
            <About about={content.about} brand={content.brand} />
            <Stats stats={content.stats} />
          </>
        ) : null}

        {section === "convidados" ? <Guests content={content} /> : null}

        {section === "junte-se" ? <JoinUs content={content} /> : null}

        {section === "contato" ? (
          <>
            <Sponsorship sponsorship={content.sponsorship} />
            <Contact content={content} />
          </>
        ) : null}
      </main>

      <Footer content={content} />
    </div>
  );
}
