import { useState, useEffect } from 'react';
import type { MatchResult } from '../types/football';
import { getFallbackFixtures } from '../data/fallback';
import { DEFAULT_SEASON } from '../constants/leagues';

interface UseFixturesResult {
  fixtures: MatchResult[];
  loading: boolean;
  error: string | null;
}

export function useFixtures(leagueId: number, last = 10): UseFixturesResult {
  const [fixtures, setFixtures] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setFixtures(getFallbackFixtures(leagueId));

    const load = async () => {
      try {
        const res = await fetch(
          `/api/fixtures?league=${leagueId}&season=${DEFAULT_SEASON}&last=${last}`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        const raw = json?.response;
        if (!Array.isArray(raw)) throw new Error('Unerwartetes API-Format');

        const mapped: MatchResult[] = raw.map((f: any) => ({
          id:        f.fixture.id,
          leagueId,
          homeTeam: {
            id:        f.teams.home.id,
            name:      f.teams.home.name,
            shortName: f.teams.home.name,
            initials:  f.teams.home.name.substring(0, 2).toUpperCase(),
            color:     '#64748B',
          },
          awayTeam: {
            id:        f.teams.away.id,
            name:      f.teams.away.name,
            shortName: f.teams.away.name,
            initials:  f.teams.away.name.substring(0, 2).toUpperCase(),
            color:     '#64748B',
          },
          homeScore: f.goals.home,
          awayScore: f.goals.away,
          date:      f.fixture.date,
          status:    f.fixture.status.short === 'FT' ? 'PLAYED' : 'SCHEDULED',
          matchday:  f.league.round ? parseInt(f.league.round.replace(/\D/g, '')) : 0,
          stadium:   f.fixture.venue?.name ?? '',
          referee:   f.fixture.referee ?? '',
        }));

        if (!cancelled) setFixtures(mapped);
      } catch {
        if (!cancelled) setError('Live-Daten nicht verfuegbar – Beispieldaten werden angezeigt.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [leagueId, last]);

  return { fixtures, loading, error };
}
