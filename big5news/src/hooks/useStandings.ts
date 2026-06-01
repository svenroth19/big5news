import { useState, useEffect } from 'react';
import type { StandingEntry } from '../types/football';
import { getFallbackStandings } from '../data/fallback';
import { DEFAULT_SEASON } from '../constants/leagues';

interface UseStandingsResult {
  standings: StandingEntry[];
  loading: boolean;
  error: string | null;
}

export function useStandings(leagueId: number): UseStandingsResult {
  const [standings, setStandings] = useState<StandingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    // Optimistisches Update mit Fallback-Daten waehrend API laedt
    setStandings(getFallbackStandings(leagueId));

    const load = async () => {
      try {
        const res = await fetch(`/api/standings?league=${leagueId}&season=${DEFAULT_SEASON}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        // API-Football gibt die Tabelle verschachtelt zurueck
        const raw = json?.response?.[0]?.league?.standings?.[0];
        if (!raw || !Array.isArray(raw)) throw new Error('Unerwartetes API-Format');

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

        if (!cancelled) setStandings(mapped);
      } catch {
        // Fallback-Daten bleiben aktiv; nur eine Info-Meldung setzen
        if (!cancelled) setError('Live-Daten nicht verfuegbar – Beispieldaten werden angezeigt.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [leagueId]);

  return { standings, loading, error };
}
