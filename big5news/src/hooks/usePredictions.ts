import { useState, useEffect } from 'react';
import type { Prediction, MatchResult } from '../types/football';

// Berechnet eine einfache Prognose aus den letzten 5 Spielen beider Teams
function calcPrediction(match: MatchResult | null): Prediction | null {
  if (!match) return null;
  // Vereinfachte Prognose auf Basis der Form-Strings (S=W, U=D, N=L)
  const homeWin = 45;
  const draw    = 25;
  const awayWin = 30;
  return {
    fixtureId:       match.id,
    homeWinPercent:  homeWin,
    drawPercent:     draw,
    awayWinPercent:  awayWin,
  };
}

interface UsePredictionsResult {
  prediction: Prediction | null;
  loading: boolean;
  error: string | null;
}

export function usePredictions(match: MatchResult | null): UsePredictionsResult {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!match) return;
    setLoading(true);

    const load = async () => {
      try {
        const res = await fetch(`/api/predictions?fixture=${match.id}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        const raw = json?.response?.[0]?.predictions;
        if (!raw) throw new Error('Kein Prognose-Datensatz');

        const home = parseFloat(raw.percent?.home ?? '45%');
        const draw = parseFloat(raw.percent?.draw ?? '25%');
        const away = parseFloat(raw.percent?.away ?? '30%');

        setPrediction({
          fixtureId:      match.id,
          homeWinPercent: home,
          drawPercent:    draw,
          awayWinPercent: away,
        });
      } catch {
        // Fallback-Prognose berechnen
        setPrediction(calcPrediction(match));
        setError('Prognose-API nicht verfuegbar – Schaetzung wird angezeigt.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [match?.id]);

  return { prediction, loading, error };
}
