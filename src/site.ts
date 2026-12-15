// Podstawowe ustawienia strony. Zmieniaj tutaj, a zmiana pojawi się wszędzie.
export const SITE = {
  name: 'dystans.life',
  tagline: 'Rozbrajamy rzeczywistość. Z dystansu.',
  description:
    'Blog o podróżach, psychologii codzienności, praktycznych poradach i życiu — wszystko oglądane z dystansu.',
  author: 'Ernest',
  instagram: 'https://www.instagram.com/dystans.life/',
  // Adres kontaktowy — zostaw pusty, a strona go nie pokaże.
  email: '',
  // Adres formularza newslettera od dostawcy (np. MailerLite, Buttondown).
  // Dopóki jest pusty, zamiast formularza jest zaproszenie na Instagram.
  newsletterAction: '',
};

export const CATEGORIES = {
  droga: { name: 'Droga', color: 'var(--amber)', desc: 'Miejsca, trasy i to, co dzieje się z człowiekiem po drodze.' },
  glowa: { name: 'Głowa', color: 'var(--ember)', desc: 'Psychologia codzienności — uwaga, emocje, granice, odpoczynek.' },
  jak: { name: 'Jak', color: 'var(--rust)', desc: 'Konkretne poradniki: od pakowania plecaka po cyfrowy odwyk.' },
  zycie: { name: 'Życie', color: 'var(--neon)', desc: 'Rzeczy, rytuały i drobne wybory, które robią różnicę.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export const TYPES = {
  esej: 'Esej',
  poradnik: 'Poradnik',
  fotoreportaz: 'Fotoreportaż',
} as const;

/** Czas czytania w minutach — ok. 200 słów na minutę. */
export function readingMinutes(body: string = ''): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
