# dystans.life

*Rozbrajamy rzeczywistość. Z dystansu.*

Kod bloga dystans.life — zbudowany w [Astro](https://astro.build), publikowany na Cloudflare.

## Jak dodać nowy tekst

1. Wejdź do folderu `src/content/wpisy/`.
2. Skopiuj plik `_szablon.md` i nadaj mu nazwę bez podkreślnika, np. `plecak-na-3-dni.md`.
   Nazwa pliku to adres wpisu: `dystans.life/plecak-na-3-dni`.
3. Uzupełnij górną część (tytuł, lead, dział, datę) i napisz tekst.
4. Gdy tekst jest gotowy, zmień `draft: true` na `draft: false`.
5. Zapisz zmiany (commit) — strona zaktualizuje się sama po minucie lub dwóch.

Zdjęcia wrzucaj do `src/content/wpisy/zdjecia/` i wskazuj je w tekście jako `./zdjecia/nazwa.jpg`.
Strona sama je zmniejszy i przytnie pod telefon i komputer.

**Uwaga:** dwa obecne teksty („Dystans to nie ucieczka”, „Poranek bez telefonu”) są przykładowe — podmień je albo usuń przed startem.

## Działy

| Plik `category` | Dział      | Adres                 |
|-----------------|-----------|-----------------------|
| `dokad`         | dokąd.    | dystans.life/dokad    |
| `dlaczego`      | dlaczego. | dystans.life/dlaczego |
| `jak`           | jak.      | dystans.life/jak      |
| `tutaj`         | tutaj.    | dystans.life/tutaj    |

## Ważne strony

- `dystans.life/ig` — strona „link w bio” do Instagrama (najnowsze teksty + newsletter).
- `dystans.life/o-mnie`, `dystans.life/polityka-prywatnosci` — do uzupełnienia przed startem.
- `dystans.life/rss.xml` — kanał RSS.

## Ustawienia

Pseudonim, adres Instagrama, e-mail i adres formularza newslettera ustawiasz w `src/site.ts`.

## Dla programisty

```bash
npm install
npm run dev      # podgląd lokalny na http://localhost:4321
npm run build    # gotowa strona w folderze dist/
```

Publikacja: Cloudflare Workers (konfiguracja w `wrangler.jsonc`), połączone z tym repozytorium —
build: `npm run build`, deploy: `npx wrangler deploy`.
