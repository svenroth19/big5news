# Big5News

Fussball-Informationsplattform fuer die fuenf grossen europaeischen Ligen.
Schulprojekt – Modul 294 «Frontend einer interaktiven Webapplikation realisieren».

## Tech-Stack

- React 19 + TypeScript
- Vite 6
- TailwindCSS 4 (via `@tailwindcss/vite`)
- React Router 7
- API-Football als Datenquelle (via Vercel Serverless Proxy)

## Lokale Entwicklung

```bash
# Abhaengigkeiten installieren
npm install

# .env.local bearbeiten und API-Key eintragen
# VITE_API_FOOTBALL_KEY=DEIN_KEY_HIER

# Dev-Server starten
npm run dev
```

## Deployment (Vercel)

1. Repository mit Vercel verbinden
2. Umgebungsvariable `API_FOOTBALL_KEY` (OHNE `VITE_`-Praefix) in den Vercel-Einstellungen setzen
3. Build-Befehl: `npm run build` / Root: `big5news/`

Der API-Key wird serverseitig in den Vercel Serverless Functions (`/api/`) verwendet
und ist nie im Frontend-Code oder im Git-Repository sichtbar.

## Projektstruktur

```
big5news/
- api/            Vercel Serverless Functions (API-Proxy)
- src/
  - components/   Wiederverwendbare UI-Komponenten
  - pages/        Seitenkomponenten (je Route eine Datei)
  - hooks/        Custom React Hooks (Datenabruf + Fallback)
  - types/        TypeScript-Typdefinitionen
  - constants/    Liga-IDs und Farben
  - data/         Statische Fallback-Daten
- docs/           Testfaelle und Testprotokoll
```

## Abweichungen vom Konzept

- Vereins-Logos als farbige Initialen-Kreise realisiert (kein Urheberrechtsproblem).
- Transfers verwenden ausschliesslich Fallback-Daten (API-Limit schonen).
- Form-Badges auf der Spiel-Detailseite sind exemplarisch generiert (keine echte API-Quelle ohne Zusatzendpunkt).
- Tippspiel-Funktion ist vollstaendig ohne Supabase implementiert (lokaler State); Integration vorbereitet.
