# big5news

Fussball-Informationsportal für die fünf grossen europäischen Ligen – Premier League, La Liga, Bundesliga, Serie A und Ligue 1.

**Modul 294 – Frontend einer interaktiven Webapplikation realisieren**  
Sven Roth · Benjamin ten Busch · ICT-LearnFactory AG, Deisswil

---

## Live-Demo

[https://big5news.vercel.app](https://big5news.vercel.app?_vercel_share=TI7eIdcGx2tmNCVgj01pPpz6HkEnnhsF)

> **Hinweis:** Der kostenlose API-Plan deckt nur Saisons bis 2024 ab. Die App simuliert deshalb das aktuelle Datum zwei Jahre in der Vergangenheit, damit die Daten immer aktuell wirken.

---

## Funktionen

- **Dashboard** – Übersicht der letzten Resultate aller fünf Ligen sowie Transfernews
- **Liga-Detailseite** – Tabelle und Resultate je Liga, mit Saisonauswahl (22/23, 23/24, 24/25)
- **Transfers** – Ligaübergreifende Transferliste mit Filterung nach Liga und Echtzeit-Spielersuche
- **Spiel-Detailseite** – Prognose, Form-Kurve und Highlight-Link für ein einzelnes Spiel
- **Tippspiel** – Eigene Tipps abgeben und löschen, Rangliste einsehen

---

## Technologie-Stack

| Technologie | Version | Zweck |
|---|---|---|
| React | 19 | UI-Framework |
| TypeScript | 6 | Typsicherheit |
| Vite | 8 | Build-Tool / Dev-Server |
| Tailwind CSS | 4 | Styling |
| React Router | 7 | Client-seitiges Routing |
| Vercel Serverless Functions | – | API-Proxy (schützt den API-Key serverseitig) |

---

## Lokale Installation

### Voraussetzungen

- Node.js ≥ 18
- Ein kostenloser API-Key von [api-football.com](https://www.api-football.com/)

### 1. Repository klonen

```bash
git clone https://gitlab.ict-learnfactory.ch/ict-learnfactory/294/durchfuehrungen/294-ae-bi-24/294-sven-benjamin.git
cd 294-sven-benjamin/big5news
```

### 2. Abhängigkeiten installieren

```bash
npm install
```

### 3. Umgebungsvariable setzen

Erstelle eine Datei `.env.local` im Projektverzeichnis:

```
VITE_API_FOOTBALL_KEY=dein_api_key_hier
```

> Den API-Key erhältst du nach kostenloser Registrierung auf [api-football.com](https://www.api-football.com/) unter **Dashboard → API Key**.

### 4. Dev-Server starten

```bash
npm run dev
```

Die App ist danach unter [http://localhost:5173](http://localhost:5173) erreichbar.

---

## API-Einschränkungen

Der kostenlose Plan von api-football.com hat folgende Einschränkungen:

- Nur Daten aus Saisons **2022–2024** verfügbar
- **100 Anfragen pro Tag**
- Kein Zugriff auf Echtzeit-Livedaten

Die App kompensiert dies durch:
- **Simulated Date Offset**: Das interne Datum wird um 2 Jahre zurückgeschoben, damit Saison 23/24 als «aktuelle» Saison gilt
- **Fallback-Daten**: Bei fehlgeschlagenem API-Aufruf werden lokale Beispieldaten angezeigt – kein leerer Zustand
- **Client-seitiges Caching**: API-Antworten werden im `sessionStorage` gecacht, um das Tageskontingent zu schonen

---

## Verfügbare Scripts

| Befehl | Beschreibung |
|---|---|
| `npm run dev` | Dev-Server starten (Hot Reload) |
| `npm run build` | Produktions-Build erstellen |
| `npm run preview` | Produktions-Build lokal vorschauen |
| `npm run lint` | ESLint ausführen |

---

## Deployment (Vercel)

Die App ist für Vercel optimiert. Die Serverless Functions im `/api`-Verzeichnis werden automatisch als API-Routen erkannt.

**Erforderliche Umgebungsvariable in den Vercel-Projekteinstellungen:**

```
API_FOOTBALL_KEY=dein_api_key_hier
```

> Achtung: Im Vercel-Deployment wird `API_FOOTBALL_KEY` (ohne `VITE_`-Präfix) verwendet, da der Key nur serverseitig in den Serverless Functions benötigt wird und nie im Browser sichtbar sein darf.

---

## Projektstruktur

```
big5news/
├── api/                    # Vercel Serverless Functions (API-Proxy)
│   ├── fixtures.ts         # Spielresultate & -pläne
│   ├── standings.ts        # Ligatabellen
│   ├── transfers.ts        # Transfers
│   └── predictions.ts      # Prognosen
├── src/
│   ├── components/         # Wiederverwendbare UI-Komponenten
│   │   ├── layout/         # Header, Footer, LeagueSwitcher
│   │   ├── tippspiel/      # TippCard, Rangliste
│   │   └── ui/             # MatchCard, TransferCard, SkeletonCard, ...
│   ├── constants/          # Liga-Konfiguration und Saison-Logik
│   ├── data/               # Statische Fallback-Daten
│   ├── hooks/              # Custom React Hooks (useStandings, useFixtures, ...)
│   ├── pages/              # Seitenkomponenten (Dashboard, LeagueDetail, ...)
│   ├── types/              # TypeScript-Interfaces
│   └── utils/              # Caching-Utility (sessionStorage)
└── docs/                   # Testfälle und Testprotokoll
```

---

## Lizenz

Schulprojekt – ICT-LearnFactory AG Deisswil, Modul 294 (2025/2026)
 