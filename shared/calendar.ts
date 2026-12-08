/**
 * Calendário de participações do GIBA Podcast.
 *
 * Para adicionar uma nova participação no mês:
 * basta incluir um objeto na lista `GUEST_CALENDAR_ENTRIES` abaixo com a data
 * no formato "AAAA-MM-DD", o nome do convidado, uma legenda curta e o `youtubeId`.
 * A página agrupa automaticamente por mês em 4 colunas e novas linhas conforme a demanda.
 */

export type CalendarGuestEntry = {
  id: string;
  /** Data no formato AAAA-MM-DD */
  date: string;
  guest: string;
  subtitle: string;
  youtubeId: string;
  /** true para YouTube Shorts (vertical 9:16), false para vídeo horizontal */
  isShort?: boolean;
};

export const GUEST_CALENDAR_ENTRIES: CalendarGuestEntry[] = [
  // Novembro 2026
  {
    id: "nov-02-queli",
    date: "2026-11-02",
    guest: "Dra. Queli Meireles",
    subtitle: "De enfermeira a médica: escolhas, desafios e aprovação no Revalida",
    youtubeId: "19SQF3WkYdc",
    isShort: true,
  },
  {
    id: "nov-12-thiago",
    date: "2026-11-12",
    guest: "Thiago Campoi",
    subtitle: "Você consegue aprender inglês com músicas? (IW English School)",
    youtubeId: "X9jeEfsIkDg",
    isShort: true,
  },
  {
    id: "nov-24-talentos-capao",
    date: "2026-11-24",
    guest: "ONG Talentos do Capão",
    subtitle: "Do Capão para o pódio: esporte transformando vidas",
    youtubeId: "4kNQLSi_BlU",
    isShort: true,
  },

  // Dezembro 2026
  {
    id: "dez-08-selma-lar",
    date: "2026-12-08",
    guest: "Selma Aparecida",
    subtitle: "Lar Nossa Senhora Aparecida no GIBA Podcast",
    youtubeId: "slquSL0qTEA",
    isShort: true,
  },
  {
    id: "dez-15-tatiane",
    date: "2026-12-15",
    guest: "Tatiane Schavareto",
    subtitle: "Tatiane Schavareto no GIBA Podcast",
    youtubeId: "EzcKSHB40FI",
    isShort: true,
  },
  {
    id: "dez-22-andre-montes",
    date: "2026-12-22",
    guest: "André Montes",
    subtitle: "Corrida de rua e treinamento (Assessoria MPR)",
    youtubeId: "32NxHganYWU",
    isShort: true,
  },
];

const MONTH_NAMES_PT = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const MONTH_SHORT_PT = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ",
];

export type CalendarMonthGroup = {
  key: string; // "2026-11"
  year: number;
  monthIndex: number; // 0-11
  monthName: string; // "Novembro"
  monthShort: string; // "NOV"
  entries: Array<CalendarGuestEntry & { day: string; dayNumber: number }>;
};

export function groupCalendarEntriesByMonth(
  entries: CalendarGuestEntry[],
): CalendarMonthGroup[] {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const map = new Map<string, CalendarMonthGroup>();

  for (const entry of sorted) {
    const [yearStr, monthStr, dayStr] = entry.date.split("-");
    const year = Number(yearStr);
    const monthIndex = Number(monthStr) - 1;
    const dayNumber = Number(dayStr);
    if (Number.isNaN(year) || Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
      continue;
    }

    const key = `${yearStr}-${monthStr}`;
    if (!map.has(key)) {
      map.set(key, {
        key,
        year,
        monthIndex,
        monthName: MONTH_NAMES_PT[monthIndex],
        monthShort: MONTH_SHORT_PT[monthIndex],
        entries: [],
      });
    }

    map.get(key)!.entries.push({
      ...entry,
      day: String(dayNumber).padStart(2, "0"),
      dayNumber,
    });
  }

  return Array.from(map.values());
}
