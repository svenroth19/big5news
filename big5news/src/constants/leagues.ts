import type { League } from '../types/football';

// Die fuenf grossen europaeischen Ligen mit ihren API-Football-IDs und Farben
export const LEAGUES: League[] = [
  { id: 39,  name: 'Premier League', shortName: 'PL',  color: '#3D195B' },
  { id: 140, name: 'La Liga',        shortName: 'LL',  color: '#EE8707' },
  { id: 78,  name: 'Bundesliga',     shortName: 'BL',  color: '#D20515' },
  { id: 135, name: 'Serie A',        shortName: 'SA',  color: '#008FD7' },
  { id: 61,  name: 'Ligue 1',        shortName: 'L1',  color: '#091C3E' },
];

export const LEAGUE_MAP: Record<number, League> = Object.fromEntries(
  LEAGUES.map((l) => [l.id, l])
);

// ── Simulated date ────────────────────────────────────────────────────────────
// The free API plan only covers seasons 2022–2024. To make the app feel live
// we shift the clock back so "today" aligns with the latest available data.
const SIMULATED_YEAR_OFFSET = 2;

export function getSimulatedDate(): Date {
  const d = new Date();
  d.setFullYear(d.getFullYear() - SIMULATED_YEAR_OFFSET);
  return d;
}

// ── Season logic ──────────────────────────────────────────────────────────────
const API_FIRST_SEASON = 2022; // earliest season on the free plan
const API_LAST_SEASON  = 2024; // latest  season on the free plan

// European football seasons start in August.
// Simulated June 2024 (month 5 < 7) → football year 2023 → "23/24"
export const DEFAULT_SEASON: number = (() => {
  const sim = getSimulatedDate();
  const year = sim.getMonth() >= 7 ? sim.getFullYear() : sim.getFullYear() - 1;
  return Math.max(API_FIRST_SEASON, Math.min(year, API_LAST_SEASON));
})();

// The 3 most recent seasons that have completed as of the simulated date,
// newest first. E.g. simulated June 2024 → [2023, 2022, 2021].
// Note: API_FIRST_SEASON is 2022, so 2021 will fall back to sample data.
export const AVAILABLE_SEASONS: number[] = [
  DEFAULT_SEASON,
  DEFAULT_SEASON - 1,
  DEFAULT_SEASON - 2,
];

// "2023" → "23/24"
export function seasonLabel(season: number): string {
  return `${String(season).slice(-2)}/${String(season + 1).slice(-2)}`;
}
