import { useState, useEffect } from 'react';
import type { StandingEntry } from '../types/football';
import { getFallbackStandings } from '../data/fallback';
import { DEFAULT_SEASON } from '../constants/leagues';
import { readCache, writeCache } from '../utils/cache';

interface UseStandingsResult {
  standings: StandingEntry[];
  loading: boolean;
  isLive: boolean;
}

export function useStandings(leagueId: number, season = DEFAULT_SEASON): UseStandingsResult {
  const [standings, setStandings] = useState<StandingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setIsLive(false);

    const cacheKey = `big5_standings_${leagueId}_${season}`;

    const load = async () => {
      const cached = readCache<StandingEntry[]>(cacheKey);
      if (cached) {
        if (!cancelled) { setStandings(cached); setIsLive(true); setLoading(false); }
        return;
      }

      setStandings(getFallbackStandings(leagueId));

      try {
        const res = await fetch(`/api/standings?league=${leagueId}&season=${season}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        if (json?.errors && Object.keys(json.errors).length > 0)
          throw new Error(Object.values(json.errors)[0] as string);

        const raw = json?.response?.[0]?.league?.standings?.[0];
        if (!raw || !Array.isArray(raw)) throw new Error('empty');

        const mapped: StandingEntry[] = raw.map((entry: any) => ({
          rank: entry.rank,
          team: {
            id:        entry.team.id,
            name:      entry.team.name,
            shortName: entry.team.name,
            initials:  entry.team.name.substring(0, 2).toUpperCase(),
            color:     '#64748B',
          },
          played:       entry.all.played,
          won:          entry.all.win,
          drawn:        entry.all.draw,
          lost:         entry.all.lose,
          goalsFor:     entry.all.goals.for,
          goalsAgainst: entry.all.goals.against,
          goalDiff:     entry.goalsDiff,
          points:       entry.points,
          form:         entry.form ?? '',
        }));

        writeCache(cacheKey, mapped);
        if (!cancelled) { setStandings(mapped); setIsLive(true); }
      } catch {
        // silently keep fallback data – no error banner
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [leagueId, season]);

  return { standings, loading, isLive };
}
