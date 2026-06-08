import { useState, useEffect } from 'react';
import type { MatchResult } from '../types/football';
import { getFallbackFixtures } from '../data/fallback';
import { DEFAULT_SEASON } from '../constants/leagues';
import { readCache, writeCache } from '../utils/cache';

interface UseFixturesResult {
  fixtures: MatchResult[];
  loading: boolean;
  isLive: boolean;
}

export function useFixtures(leagueId: number, last = 10, season = DEFAULT_SEASON): UseFixturesResult {
  const [fixtures, setFixtures] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setIsLive(false);

    const cacheKey = `big5_fixtures_${leagueId}_${season}`;

    const load = async () => {
      const cached = readCache<MatchResult[]>(cacheKey);
      if (cached) {
        if (!cancelled) { setFixtures(cached.slice(0, last)); setIsLive(true); setLoading(false); }
        return;
      }

      setFixtures(getFallbackFixtures(leagueId));

      try {
        const res = await fetch(`/api/fixtures?league=${leagueId}&season=${season}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        if (json?.errors && Object.keys(json.errors).length > 0)
          throw new Error(Object.values(json.errors)[0] as string);

        const raw = json?.response;
        if (!Array.isArray(raw) || raw.length === 0) throw new Error('empty');

        const playedStatuses = new Set(['FT', 'AET', 'PEN', 'AWD', 'WO']);
        const liveStatuses   = new Set(['1H', 'HT', '2H', 'ET', 'BT', 'P']);

        const mapped: MatchResult[] = raw
          .map((f: any) => ({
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
            status:    (playedStatuses.has(f.fixture.status.short) ? 'PLAYED'
                     : liveStatuses.has(f.fixture.status.short)   ? 'LIVE'
                     : 'SCHEDULED') as MatchResult['status'],
            matchday:  f.league.round ? parseInt(f.league.round.replace(/\D/g, '')) : 0,
            stadium:   f.fixture.venue?.name ?? '',
            referee:   f.fixture.referee ?? '',
          }))
          .sort((a: MatchResult, b: MatchResult) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
          );

        writeCache(cacheKey, mapped);
        if (!cancelled) { setFixtures(mapped.slice(0, last)); setIsLive(true); }
      } catch {
        // silently keep fallback data – no error banner
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [leagueId, last, season]);

  return { fixtures, loading, isLive };
}
