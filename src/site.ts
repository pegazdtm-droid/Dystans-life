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
  dokad: { name: 'dokąd', color: 'var(--amber)', desc: 'Miejsca, do których warto dojść. Albo przynajmniej zgubić się po drodze z klasą.' },
  dlaczego: { name: 'dlaczego', color: 'var(--ember)', desc: 'Głowa od środka. Pytania, na które odpowiedź bywa niewygodna. I dobrze.' },
  jak: { name: 'jak', color: 'var(--rust)', desc: 'Instrukcje bez motywacyjnych bzdur. Działa albo nie działa.' },
  tutaj: { name: 'tutaj', color: 'var(--neon)', desc: 'Rzeczy, rytuały, codzienność. Życie dzieje się teraz, nie od poniedziałku.' },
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
