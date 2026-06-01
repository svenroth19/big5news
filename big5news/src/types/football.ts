// Typen fuer die API-Football-Datenstruktur und interne Verwendung

export interface League {
  id: number;
  name: string;
  shortName: string;
  color: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  initials: string;
  color: string;
}

export interface StandingEntry {
  rank: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
  form: string; // z.B. "WWDLW"
}

export interface MatchResult {
  id: number;
  leagueId: number;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number | null;
  awayScore: number | null;
  date: string; // ISO-Datumsstring
  status: 'PLAYED' | 'SCHEDULED' | 'LIVE';
  matchday: number;
  stadium?: string;
  referee?: string;
}

export interface Transfer {
  id: number;
  player: string;
  position: string;
  fromTeam: Team;
  toTeam: Team;
  fee: string; // z.B. "45 Mio. EUR" oder "Ablösefrei"
  date: string;
  leagueId: number;
}

export interface Prediction {
  fixtureId: number;
  homeWinPercent: number;
  drawPercent: number;
  awayWinPercent: number;
}

// Tipp eines Nutzers
export interface Tipp {
  id: string;
  matchId: number;
  match: MatchResult;
  homeGoals: number;
  awayGoals: number;
  points?: number; // 3 = korrekt, 1 = Tendenz, 0 = falsch, undefined = ausstehend
}

// Ranglisten-Eintrag fuer das Tippspiel
export interface RanglisteEntry {
  rank: number;
  userId: string;
  name: string;
  initials: string;
  tipps: number;
  points: number;
  isCurrentUser?: boolean;
}
