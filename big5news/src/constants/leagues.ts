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

export const DEFAULT_SEASON = 2024;
