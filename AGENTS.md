# Kuchnia Vikinga — Brand, UI & CSS Design System (`AGENTS.md`)

Ten dokument stanowi referencyjny system projektowy (**Design System + tokeny CSS + katalog komponentów**) opracowany na podstawie analizy starej aplikacji mobilnej **Kuchnia Vikinga (v3.13.0)**. Wszystkie nowe widoki budowane wewnątrz kontenera `#kv-app` (w mockupie iPhone iOS) powinny korzystać z opisanych poniżej zmiennych CSS, proporcji i wzorców UI.

---

## 1. Tożsamość brandu i zasady wizualne

- **Styl ogólny:** Czysty, jasny interfejs użytkowy (`#FFFFFF`) o wysokim kontraście typografii (`#1B2432`), przełamany ciepłym, energetycznym złotem marki (**Viking Gold** `#F5B800`).
- **Charakter fotografii i ilustracji:**
  - Zdjęcia diet prezentowane są na jednolitym, nasyconym żółto-złotym tle (zestawy pudełek cateringowych z góry).
  - Zdjęcia dodatków (np. sezonowych/świątecznych) mogą używać bogatych teł tematycznych (głęboka czerwień, ciemna zieleń).
  - Puste stany (*Empty States*) i placeholder posiłków wykorzystują ilustracje **outline** (czarna/ciemnoszara linia `2px`) z punktowymi wypełnieniami w kolorze **Viking Gold** (`#F5B800`) oraz czerwieni (`#DC2626`) lub szarości (`#94A3B8`).
- **Kluczowa zasada układu:** Wyraźna separacja między strefą treści (przewijalną) a przypiętą strefą akcji na dole ekranu (nawigacja dolna lub pasek `Do zapłaty` + przycisk CTA).

---

## 2. Paleta kolorów i tokeny CSS (`:root`)

```css
:root {
  /* === Brand Primary (Viking Gold) === */
  --kv-gold: #f5b800;          /* Główny kolor CTA, aktywne dni kalendarza, FAB +, aktywna zakładka */
  --kv-gold-hover: #e0a800;    /* Stan hover / active przycisków */
  --kv-gold-soft: #fef9e7;     /* Delikatne tło podświetlonych elementów / checkboxów */
  --kv-gold-text: #d99b00;     /* Złoty tekst cen, linków i liczników (np. "15 dań", "84.99 zł") */

  /* === Neutral / Ink === */
  --kv-ink: #1b2432;           /* Główne nagłówki H1, tytuły sekcji, kluczowe etykiety */
  --kv-ink-secondary: #334155; /* Treść zasadnicza, nazwy dań i opcji */
  --kv-muted: #64748b;         /* Opisy pomocnicze, podtytuły, metadane ("99+ opinii", "1500 kcal") */
  --kv-subtle: #94a3b8;        /* Nieaktywne ikony, niedostępne/przeszłe dni kalendarza */

  /* === Surfaces & Borders === */
  --kv-bg: #ffffff;            /* Główne tło ekranów */
  --kv-surface: #f8fafc;       /* Tło segment control track, aktywny/alternatywny wiersz listy */
  --kv-surface-alt: #f1f5f9;   /* Tło placeholderów (np. 0 kcal), nieaktywnego przycisku CTA */
  --kv-border: #e2e8f0;        /* Standardowe obramowanie kart, komórek kalendarza, separatorów */
  --kv-border-dashed: #cbd5e1; /* Przerywana ramka kart wyboru diety na ekranie głównym */

  /* === Semantic & Status === */
  --kv-green: #16a34a;         /* Ceny po rabacie, ceny dodatków, ukończone kroki, licznik "5/5", oceny % */
  --kv-green-soft: #dcfce7;    /* Opcjonalne delikatne tło sukcesu */
  --kv-red: #dc2626;           /* Ikony zamknięcia/braku danych w ilustracjach empty state */
  --kv-info: #1d4ed8;          /* Ikona informacyjna (i) przy polach formularza */
  --kv-slate-badge: #8d9aa8;   /* Pigułka oceny z kciukiem w górę (np. "95%") */

  /* === Typography === */
  --kv-font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Roboto", "Segoe UI", sans-serif;

  /* === Radii === */
  --kv-radius-sm: 6px;         /* Tagi (BASIC, Dieta Light), małe badge'e */
  --kv-radius-md: 10px;        /* Przyciski CTA, komórki kalendarza, chipy dni/posiłków */
  --kv-radius-lg: 14px;        /* Karty diet, karty posiłków, kafelki dodatków, kontener kalendarza */
  --kv-radius-pill: 999px;     /* Segmented control, pigułka ceny "od 65.99 zł / dzień", FAB */

  /* === Shadows === */
  --kv-shadow-card: 0 4px 16px rgba(15, 23, 42, 0.06);
  --kv-shadow-bar: 0 -2px 12px rgba(15, 23, 42, 0.06);
  --kv-shadow-fab: 0 4px 12px rgba(245, 184, 0, 0.38);

  /* === Layout === */
  --kv-topbar-height: 56px;
  --kv-bottombar-height: 64px;
}
```

### Mapa użycia kolorów
| Kolor | Zastosowanie w starej aplikacji |
| :--- | :--- |
| `#F5B800` (Viking Gold) | Przyciski główne (`Dalej →`, `Wybierz`, `Dodaj pierwszą dietę`), aktywny tab `Wybór menu`, zaznaczone dni w kalendarzu, ramka i ptaszek aktywnych checkboxów (`Soboty`, `Śniadanie`), aktywny dzień w karuzeli (`14 pon`), ikona powrotu `←` i zamknięcia `×` w kreatorze, ikona koszyka, centralny FAB `+`, gwiazdka oceny `4.8`. |
| `#D99B00` | Złoty tekst: `pokaż składniki i alergeny` (podkreślony link), `Więcej`, `od 65.99 zł`, `84.99 zł`, `15` w `15 dań dziennie do wyboru`. |
| `#16A34A` (Green) | Ceny promocyjne/rabatowe (`1499,75 zł`, `1631,76 zł`), ceny dodatków (`9,99 zł`, `249,99 zł`), ikona ukończonego kroku (zielone kółko z ptaszkiem), licznik `5/5`, procentowe oceny posiłków (`95%`, `94%`, `97%`). |
| `#1B2432` (Ink) | Tytuły ekranów (`Twoje zamówienia`, `Skarbonka`, `Historia zamówień`, `Cześć, Wojciech 👋`), nagłówki sekcji, nazwy pakietów (`BASIC`, `COMFORT`), etykiety pozycji menu. |
| `#64748B` (Muted) | Tekst wprowadzający pod nagłówkami, wartości kaloryczności `(1500 kcal)`, `(min. 3)`, daty dni nieaktywnych. |
| `#F1F5F9` / `#94A3B8` | Nieaktywny przycisk `Dalej →` (przed spełnieniem warunku), przeszłe/niedostępne dni w kalendarzu, tło kafelka `0 kcal`. |

---

## 3. Typografia i skala

| Rola | Rozmiar | Waga (`font-weight`) | Kolor | Przykład z aplikacji |
| :--- | :--- | :--- | :--- | :--- |
| **Screen H1** | `24px–26px` | `700` | `--kv-ink` | `Twoje zamówienia`, `Skarbonka`, `Cześć, Wojciech 👋` |
| **Top Bar Title** | `16px–17px` | `600` | `--kv-ink` | `Wybierz dietę`, `Wybierz dni`, `Szczegóły diety` |
| **Top Bar Subtitle** | `12px` | `400` | `--kv-muted` | `Kuchnia Vikinga` |
| **Section Heading** | `16px–17px` | `700` | `--kv-ink` | `Wybierz dietę:`, `Wybierz czas trwania`, `Twoje zamówienie` |
| **Card Title** | `15px–16px` | `700` | `--kv-ink` | `Wybór menu`, `Dieta START`, `BASIC`, `Kalendarz Adwentowy` |
| **Body / Helper** | `13px–14px` | `400` | `--kv-muted` / `--kv-ink-secondary` | `Możesz wybrać ciągły okres...`, nazwy dań |
| **Link / Action** | `13px–14px` | `500–600` | `--kv-gold-text` | `pokaż składniki i alergeny`, `Więcej`, `Pokaż opis i menu >` |
| **Micro / Badge** | `11px–12px` | `600` | `--kv-ink` / `--kv-muted` | `BASIC`, `0 kcal`, `pt`, `sob`, `Zamówienia` |

---

## 4. Katalog komponentów UI i reguły CSS

### 4.1. Top App Bar (`.kv-topbar`)
Dwa warianty używane w aplikacji:
1. **Ekran główny / zakładki:** duży tytuł `H1` po lewej + ikona żółtej torby zakupowej po prawej (bez paska wstecz).
2. **Ekran kreatora / szczegółów:** wysokość `56px`, po lewej strzałka `←` (żółta lub ciemna), wyśrodkowany tytuł + opcjonalny podtytuł `Kuchnia Vikinga`, po prawej przycisk `×` (żółty lub w białym kółku na zdjęciu).

```css
.kv-topbar {
  height: var(--kv-topbar-height);
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--kv-bg);
  border-bottom: 1px solid var(--kv-border);
  flex-shrink: 0;
}
```

### 4.2. Bottom Tab Bar z centralnym FAB (`.kv-bottom-nav`)
- 5 pozycji w układzie poziomym: `Zamówienia`, `Historia`, **`+ Nowe zamówienie`** (centralny przycisk kołowy `52px × 52px`, wysunięty ponad górną krawędź paska), `Skarbonka`, `Profil`.
- Aktywna zakładka ma ikonę i etykietę w kolorze `--kv-gold` / `--kv-gold-text`, nieaktywne w `--kv-muted`.

```css
.kv-bottom-nav {
  height: var(--kv-bottombar-height);
  background: var(--kv-bg);
  border-top: 1px solid var(--kv-border);
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  align-items: center;
  padding: 4px 6px;
  flex-shrink: 0;
}

.kv-fab {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--kv-gold);
  color: #ffffff;
  box-shadow: var(--kv-shadow-fab);
  transform: translateY(-14px);
  display: grid;
  place-items: center;
  margin: 0 auto;
}
```

### 4.3. Sticky Checkout Footer (`.kv-checkout-bar`)
Przypięty do dołu ekranów kreatora (`Wybierz dietę`, `Wybierz dni`, `Wybierz dodatki`, `Szczegóły diety`):
- Górny wiersz: po lewej `Do zapłaty` (opcjonalnie `• 24 dni`), po prawej przekreślona cena bazowa (`--kv-muted`, `line-through`) oraz aktualna cena (`--kv-green` przy rabacie lub `--kv-gold-text`).
- Dolny wiersz: pełnoszerokościowy przycisk `.kv-btn-primary` (`height: 48px`, `border-radius: var(--kv-radius-md)`).
  - Stan aktywny: tło `--kv-gold`, biały tekst pogrubiony (`font-weight: 700`), ikona `→`.
  - Stan nieaktywny (`disabled`): tło `--kv-surface-alt`, tekst `--kv-subtle`.

### 4.4. Segmented Control (`.kv-segmented`)
Przełącznik `Wybór menu` | `Gotowa dieta`:
- Tor zewnętrzny: `background: var(--kv-surface-alt)`, `border-radius: var(--kv-radius-pill)`, `padding: 4px`.
- Aktywna pigułka: `background: var(--kv-gold)`, `color: #ffffff`, `font-weight: 600`, `border-radius: var(--kv-radius-pill)`.

### 4.5. Karty diet, pakietów i posiłków
1. **Karta wyboru diety (ekran `Twoje zamówienia`):**
   - Obramowanie `1px dashed var(--kv-border-dashed)`, `border-radius: var(--kv-radius-lg)`, `padding: 12px`.
   - Kwadratowe/pionowe zdjęcie na żółtym tle, poniżej tytuł, link `Pokaż opis i menu >`, gwiazdka i ocena `4.8 (12750)`.
2. **Karta pakietu (`BASIC`):**
   - Górny banner ze zdjęciem na żółtym tle, w prawym dolnym rogu zdjęcia biała pigułka ceny (`od 65.99 zł / dzień`).
   - Poniżej nazwa pakietu (`BASIC`), wyróżniona liczba dań (`15 dań dziennie do wyboru`) oraz przycisk `Więcej ⌄`.
3. **Karta posiłku w podglądzie menu:**
   - Lewy kafelek (`84px × 84px`, `background: var(--kv-surface-alt)`, `border-radius: 10px`) z etykietą `0 kcal` i ikoną posiłku.
   - Środek: nazwa dania.
   - Prawa strona: zielona ocena `%` (np. `95%`) + `99+ opinii`.
   - Dół karty: szary tag diety (np. `BASIC`).

### 4.6. Kontrolki konfiguratora (`Wybierz czas trwania`, `Wybierz posiłki`)
- **Nagłówek kroku:** ikona koła `20px` (zielony obrys z ptaszkiem po ukończeniu lub szary obrys przed wyborem) + pogrubiony tytuł.
- **Chipy szybkiego wyboru (`5 dni`, `10 dni`, `15 dni`, `20 dni`):** obramowanie `1px solid var(--kv-border)`, `border-radius: var(--kv-radius-md)`, `padding: 10px 14px`.
- **Checkboxy posiłków i dni weekendowych (`Soboty`, `Niedziele`, `Śniadanie`–`Kolacja`):**
  - Zaznaczony chip: `border: 1.5px solid var(--kv-gold)`, tekst `--kv-gold-text`, mały kwadratowy checkbox po lewej z żółtym ptaszkiem.
- **Stepper (`Liczba dni`):** przyciski `-` i `+` (`40px × 40px`, żółte ikony, obramowanie `--kv-border`) otaczające pole z liczbą.
- **Kalendarz miesięczny:**
  - Kontener `background: var(--kv-surface)`, `border-radius: var(--kv-radius-lg)`, `padding: 14px`.
  - Siatka 7 kolumn (`Pon–Ndz`).
  - Dzień niedostępny/przeszły: tło `--kv-surface-alt`, tekst `--kv-subtle`.
  - Dzień dostępny: tło `#ffffff`, obramowanie `1px solid var(--kv-border)`, tekst `--kv-ink`.
  - Dzień wybrany: tło `--kv-gold`, tekst `#ffffff`, `font-weight: 600`.
  - Dzisiejszy dzień (gdy nie wybrany): subtelna żółta kreska podkreślenia u dołu komórki.

### 4.7. Siatka dodatków (2 kolumny)
- `display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;`
- Zdjęcie produktu: `aspect-ratio: 1 / 1`, `border-radius: var(--kv-radius-lg)`, w prawym górnym rogu biały kwadratowy przycisk `+` (`32px × 32px`, `border-radius: 8px`).
- Poniżej: nazwa produktu (maks. 2 linie) + cena w kolorze `--kv-green` (`font-weight: 700`).

### 4.8. Tabela podsumowania (`Twoje zamówienie`) i lista profilu
- **Podsumowanie:** wiersze `display: flex; justify-content: space-between; padding: 6px 0;` (etykieta `--kv-muted`, wartość `--kv-ink`), oddzielone linią `1px solid var(--kv-border)` przed wyróżnionym wierszem `Cena za dzień` (`--kv-gold-text`).
- **Lista ustawień (Profil / Skarbonka):** wiersze `height: 52px`, ikona po lewej (`--kv-subtle`), etykieta `--kv-ink`, separator `1px solid var(--kv-border)`.

---

## 5. Zasady adaptacji do mockupu iPhone iOS (`#kv-app`)

1. **Bez duplikowania systemowego paska statusu:** Zegar, Dynamic Island, zasięg/bateria oraz dolny Home Indicator są renderowane przez ramkę mockupu (`.iphone-screen`). Aplikacja renderuje się wyłącznie wewnątrz `#kv-app`.
2. **Szerokość bazowa:** Projektować pod szerokość logiczną `~369px` (wnętrze ekranu `393px` pomniejszone o ramkę) z responsywnym skalowaniem przez `flex` / `grid`.
3. **Przewijanie wewnętrzne:** `#kv-app` ma `overflow-y: auto`; górny pasek (`.kv-topbar`) oraz dolna nawigacja / pasek `Do zapłaty` powinny pozostawać przypięte wewnątrz kontenera `#kv-app` (np. układ `display: flex; flex-direction: column; height: 100%;` ze środkowym obszarem `.kv-content { flex: 1; overflow-y: auto; }`).

---

## 6. Nowoczesny styl UI & CSS dla nowej aplikacji (Soft-Card & Food-First)

Ta sekcja rozszerza bazowy Design System **Kuchnia Vikinga** (sekcje 1–5) o nowoczesną estetykę **Soft-Card Elevation & Food-First UI** opracowaną na bazie analizy współczesnych aplikacji mobilnych iOS (food delivery, social food feed, nowoczesny checkout). **Wszystkie kolory nadal pochodzą z tokenów brandu `--kv-*`**, natomiast zmienia się sposób budowania głębi, ekspozycji zdjęć i mikro-interakcji.

### 6.1. Główne zasady nowego stylu

1. **Miękka głębia zamiast ciężkich ramek (Soft-Card Elevation):**
   - Karty nie polegają na kontrastowych obramowaniach `1px` — unoszą się nad lekko złamanym tłem (`--kv-surface` / `#F8FAFC`) dzięki dużym, rozproszonym cieniom (`--kv-shadow-soft`) i większym zaokrągleniom (`18px–24px`).
2. **Food-First Photography:**
   - Zamiast szarych kafelków zastępczych (`0 kcal`), karty posiłków i diet eksponują wysokiej jakości zdjęcia potraw z pływającymi pigułkami (`tag`, `kalorie 🔥`, `ocena ⭐`) oraz przyciskiem szybkiego dodawania `+`.
3. **Pastelowe akcenty statusów i lekkie pigułki:**
   - Filtry kategorii, etykiety i potwierdzenia używają miękkich teł pastelowych (`--kv-gold-soft`, `--kv-green-soft`) oraz zaokrągleń `pill` (`999px`).
4. **Przyjazny checkout i płatności iOS:**
   - Podsumowanie zamówienia prezentowane jest jako czysty biały arkusz (*bottom sheet*) z przerywaną linią przed sumą końcową, czytelnym stepperem ilości `[-] 1 [+]` oraz kartami metod płatności (`Apple Pay`, karta z radio buttonem).
5. **Subtelne detale w nagłówkach:**
   - Kolorowe/złote banery (np. promocje, onboarding, nagłówek diety) mogą posiadać delikatny wzór line-art składników (*food doodles*) o niskiej przezroczystości (`opacity: 0.12`).

---

### 6.2. Rozszerzone tokeny CSS (`:root`)

Poniższe zmienne uzupełniają `:root` z sekcji 2:

```css
:root {
  /* === Soft-Card Elevation & Modern Radii === */
  --kv-radius-card: 18px;      /* Nowoczesne karty posiłków, wiersze koszyka, karty płatności */
  --kv-radius-xl: 24px;        /* Arkusze bottom-sheet, duże karty hero, modale */
  --kv-shadow-soft: 0 12px 32px rgba(15, 23, 42, 0.06);
  --kv-shadow-float: 0 8px 20px rgba(15, 23, 42, 0.08);
  --kv-shadow-gold: 0 8px 20px rgba(245, 184, 0, 0.28);

  /* === Soft Pastel Tints & Overlays === */
  --kv-glass-white: rgba(255, 255, 255, 0.88);
  --kv-glass-dark: rgba(27, 36, 50, 0.72);
  --kv-stage-tint: #f6f7f9;    /* Miękkie tło ekranu pod białe pływające karty */
}
```

---

### 6.3. Nowoczesne wzorce komponentów UI

#### A. Poziome pigułki kategorii (`.kv-pill-category`)
Przewijalny pasek kategorii (np. `Wszystkie`, `Śniadania`, `Obiady`, `Fit`, `Keto`) z ikoną po lewej stronie:
- Nieaktywna pigułka: tło `#FFFFFF`, miękki cień `--kv-shadow-soft`, tekst `--kv-ink-secondary`.
- Aktywna pigułka: tło `--kv-gold`, biały tekst `#FFFFFF`, cień `--kv-shadow-gold`.

```css
.kv-pill-category {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--kv-radius-pill);
  background: var(--kv-bg);
  color: var(--kv-ink-secondary);
  font-size: 13px;
  font-weight: 600;
  box-shadow: var(--kv-shadow-soft);
  white-space: nowrap;
}

.kv-pill-category.is-active {
  background: var(--kv-gold);
  color: #ffffff;
  box-shadow: var(--kv-shadow-gold);
}
```

#### B. Karta dania Food-First (`.kv-dish-card`)
Używana w karuzeli „Polecane” oraz siatce menu:
- Białe tło, `border-radius: var(--kv-radius-card)`, `box-shadow: var(--kv-shadow-soft)`, `padding: 10px`.
- Górny obszar zdjęcia (`aspect-ratio: 4 / 3`, `border-radius: 14px`) z pływającym przyciskiem ulubionych (`♡`) lub tagiem diety w rogu.
- Poniżej: nazwa dania (`14px`, `font-weight: 700`), wiersz kalorii (`🔥 480 kcal` w kolorze `--kv-muted`), a na dole cena (`--kv-ink` / `--kv-gold-text`) i kwadratowy przycisk szybkiego dodania `+` (`28px × 28px`, `border-radius: 8px`, tło `--kv-gold`, ikona `#FFFFFF`).

```css
.kv-dish-card {
  background: var(--kv-bg);
  border-radius: var(--kv-radius-card);
  padding: 10px;
  box-shadow: var(--kv-shadow-soft);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kv-dish-card__quick-add {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--kv-gold);
  color: #ffffff;
  display: grid;
  place-items: center;
  border: none;
  box-shadow: var(--kv-shadow-gold);
}
```

#### C. Widok szczegółów dania / diety (`.kv-hero-sheet`)
- Górna strefa hero: duże zdjęcie potrawy na miękkim tle (`--kv-surface-alt` lub `--kv-gold`), w lewym górnym rogu okrągły pływający przycisk powrotu (`38px × 38px`, `background: var(--kv-glass-white)`, `backdrop-filter: blur(8px)`), na dole zdjęcia kropki paginacji karuzeli.
- Dolny arkusz treści: `border-radius: var(--kv-radius-xl) var(--kv-radius-xl) 0 0`, `margin-top: -20px`, tło `#FFFFFF`, `padding: 20px`.
- 3-kolumnowy pasek metadanych pod tytułem: `⭐ 4.8` | `🔥 480 kcal` | `⏱ 5 min` (lub `🍽 5 posiłków`).
- Przypięty pasek akcji na dole: stepper `[-] 1 [+]` po lewej + szeroki przycisk CTA (`Wybierz` / `Dodaj do koszyka`) po prawej.

#### D. Pasek Stories / Szybkich Skrótów (`.kv-story-strip`)
- Pozioma lista okrągłych miniatur (`56px × 56px`) z delikatnym złotym pierścieniem (`border: 2px solid var(--kv-gold)`, `padding: 2px`) i krótką etykietą pod spodem (`11px`). Idealna do prezentacji nowości menu, diet sezonowych lub podpowiedzi dnia.

#### E. Nowoczesny Checkout & Metody Płatności (`.kv-checkout-sheet`)
- Pozycje zamówienia jako miękkie karty (`border-radius: var(--kv-radius-card)`, `box-shadow: var(--kv-shadow-soft)`) z kwadratową miniaturą dania/diety po lewej, kalorycznością i ceną w środku oraz kompaktowym stepperem po prawej.
- Karty wyboru płatności (`Apple Pay`, `Karta`, `BLIK`) w formie białych pigułek/kart z radiobuttonem po prawej (aktywna ramka `1.5px solid var(--kv-gold)`).
- Sekcja podsumowania na dole oddzielona przerywaną linią (`border-top: 1px dashed var(--kv-border)`), z wyraźną kwotą końcową oraz przyciskiem CTA (`height: 50px`, `border-radius: 14px`, `box-shadow: var(--kv-shadow-gold)`).

---

### 6.4. Opisy benchmarków UI (Dribbble)

Poniższa tabela opisuje 5 referencyjnych screenów z Dribbble, które posłużyły do zdefiniowania powyższego stylu:

| Benchmark | Charakterystyka wizualna i układ | Elementy do wykorzystania w Kuchni Vikinga |
| :--- | :--- | :--- |
| **1. Soft Pastel Social & Payment Cards** | Białe karty o dużych promieniach (`20px–28px`) unoszące się na miękkim, ciepłym tle dzięki rozproszonym cieniom. Pastelowe pigułki statusów, minimalistyczny nagłówek (`<`, `Pay`, `♡`) oraz prosty wybór `Apple Pay` z radio buttonem. | Miękka głębia kart zamiast twardych ramek `1px`, czytelny ekran płatności (`Apple Pay` / karta) oraz kompaktowe pigułki powiadomień. |
| **2. Grubgram (Food Discovery & Social Feed)** | Aplikacja kulinarna łącząca odkrywanie dań ze społecznością: pasek `Recipe Stories` z okrągłymi avatarami, 2–3-kolumnowa siatka zdjęć jedzenia, filtry w formie pigułek (`All Activities`, `Likes`, `Comments`) oraz 5-elementowy dolny pasek z centralnym `+`. | Okrągłe kafelki „Stories” na górze ekranu (np. nowości menu / diety sezonowe) oraz układ 5-elementowej nawigacji z centralnym `+`. |
| **3. Modern Food Ordering & Delivery** | Nowoczesny proces zamawiania jedzenia: ekran powitalny z ilustracją, poziome pigułki kategorii z ikonami, karty `Recommended` (foto + `🔥` kalorie + cena + przycisk `+`), widok szczegółów dania (`⭐ 4.8 \| 🔥 kcal \| ⏱ czas`, stepper `[-] 1 [+]`) oraz koszyk *bottom sheet* z przerywaną linią przed `Total`. | Karty posiłków *food-first* (`.kv-dish-card`), pigułki kategorii (`.kv-pill-category`), 3-kolumnowa belka metadanych w szczegółach diety/dania oraz *bottom sheet* podsumowania z przerywaną linią. |
| **4. Bites (Editorial Culinary Feed)** | Edytorski feed skupiony na fotografii: duże zaokrąglone zdjęcia potraw, pływający tag `Recipes` w rogu, półprzezroczysta pigułka autora na dolnej krawędzi zdjęcia, krótki opis i dyskretne reakcje pod spodem. | Eksponowanie apetycznych zdjęć posiłków na pierwszym planie z lekkimi, pływającymi tagami diety/kalorii na tle zdjęcia. |
| **5. Playful Food Delivery & Checkout** | Kolorowy, przyjazny styl z subtelnym wzorem line-art składników (*food doodles*) w nagłówku, okrągłym zdjęciem dania zachodzącym na biały arkusz treści, pigułkami dodatków (`Add Extras Topping`), wizualną kartą płatniczą + `Apple Pay` oraz ilustracją wektorową w ekranach statusu. | Subtelne tło *food doodles* w złotych banerach promocyjnych, pigułki wyboru dodatków/posiłków oraz przyjazne ilustracje stanów dostawy/pustych ekranów. |
| **6. Mingo (Social & Profile Highlights)** | Czyste białe karty z wyrazistym akcentem na centralnym FAB `+` i badge'ach `LIVE`, czarne pigułki zakładek (`For you \| Following \| Clips`), kolaż zdjęć w poście oraz profil z 3-kolumnowymi statystykami i poziomymi kartami kolekcji. | Dwukolorowe pigułki zakładek, czytelne 3-kolumnowe statystyki w profilu/skarbonce oraz poziome karty wyróżnionych kategorii/diet. |
| **7. Orbit (Editorial Discovery)** | Ciepła, minimalistyczna biel z koralowym akcentem na aktywnych pigułkach filtrów (`For You`), 2-kolumnowa siatka zdjęć (*masonry*), okrągłe stories u góry oraz pływający przycisk akcji `Post` w prawym dolnym rogu. | 2-kolumnowa siatka odkrywania diet/dodatków z pigułkami filtrów pod paskiem wyszukiwania. |
| **8. Journals (Editorial Cards & Glass Dock)** | Dwukolorowe nagłówki (`From Moment to Journal`), siatka 2×2 kolorowych kafelków kategorii z białym podpisem w lewym dolnym rogu, kompaktowy kalendarz pigułkowy (`Dec 10 Wed`) oraz pływający dolny pasek z osobnym `+` po prawej. | Kafelki 2×2 dla kategorii diet/celów oraz dwukolorowe wyróżnienie kluczowego słowa w nagłówkach powitalnych. |
| **9. Babagang (Glassmorphism & Floating Nav)** | Duże zaokrąglone karty zdjęciowe z pływającą pigułką autora u góry, tekstem nałożonym na zdjęcie oraz **pływającym, półprzezroczystym dolnym paskiem nawigacji** (`backdrop-filter: blur`). | Półprzezroczyste pigułki nałożone na zdjęcia dań oraz nowoczesny, pływający *glassmorphic* dock nawigacyjny. |
| **10. Roundtable (Ambient Gradient & Live Cards)** | Subtelny, wielobarwny gradient w tle nagłówka, poziome pigułki filtrów (`Trending`, `Ambient`), kafelki z zaokrąglonymi zdjęciami i mlecznymi (*frosted*) etykietami na dole oraz centralny `+` z gradientem. | Mleczne (*frosted glass*) etykiety z kalorycznością/opisem na zdjęciach posiłków oraz delikatne poświaty w nagłówkach. |
| **11. Luminous (Location-First Minimal)** | Prosty selektor lokalizacji pod nagłówkiem (`Miasto`), zakładki z podkreśleniem (`City \| State \| Country`), pojedyncza karta feedu z pigułką `🔥 Trending` w prawym górnym rogu zdjęcia. | Czysty selektor miasta dostawy w nagłówku oraz pigułka `🔥 Popularne` na karcie polecanej diety. |
| **12. Pulse (Masonry & Action Composer)** | Śnieżnobiałe tło z mocnym akcentem na pigułce `All` i centralnym `+`, 2-kolumnowa siatka *masonry* oraz przejrzyste wiersze opcji z ikoną po lewej i strzałką `>` po prawej. | Przejrzyste wiersze konfiguracji/profilu z ikoną i strzałką `>` oraz wyraźna pigułka aktywnego filtra. |
| **13. Sofia (Calendar, KPI & Insights)** | Ultra-czysty styl iOS: powitanie z datą, 3-kolumnowy pasek podsumowania (`3 \| 2 \| 5`), przełącznik `Weekly \| Monthly`, poziomy pasek dni tygodnia z czarną pigułką aktywnego dnia (`Sat 27`), kafelki KPI z zielonym/czerwonym trendem oraz pływający pasek dolny z oddzielonym `+`. | Nowoczesny kalendarz tygodniowy w pasku poziomym, kafelki statystyk/skarbonki z trendem oraz pływający dolny pasek nawigacji. |
