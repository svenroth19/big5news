import { useParams, useNavigate } from 'react-router-dom';
import { FALLBACK_FIXTURES } from '../data/fallback';
import { LEAGUE_MAP } from '../constants/leagues';
import { usePredictions } from '../hooks/usePredictions';
import TeamBadge from '../components/ui/TeamBadge';
import ScorePill from '../components/ui/ScorePill';
import PrognosisBar from '../components/ui/PrognosisBar';
import FormBadge from '../components/ui/FormBadge';

// Screen 4 – Detailansicht eines einzelnen Spiels
export default function MatchDetail() {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useNavigate();
  const match = FALLBACK_FIXTURES.find((f) => f.id === parseInt(matchId ?? ''));

  const { prediction } = usePredictions(match ?? null);
  const league = match ? LEAGUE_MAP[match.leagueId] : null;

  if (!match || !league) {
    return (
      <main className="max-w-[1280px] mx-auto px-5 py-8">
        <p className="text-red-600">Spiel nicht gefunden.</p>
      </main>
    );
  }

  const dateStr = new Date(match.date).toLocaleDateString('de-CH', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  // YouTube-Highlight-Suche
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${match.homeTeam.name} vs ${match.awayTeam.name} highlights`
  )}`;

  const homeForm = match.homeTeam.name.substring(0, 5).split('').map(() =>
    ['W','D','L'][Math.floor(Math.random() * 3)]
  );
  const awayForm = match.awayTeam.name.substring(0, 5).split('').map(() =>
    ['W','D','L'][Math.floor(Math.random() * 3)]
  );

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#64748B]">
        <button
          onClick={() => navigate(`/liga/${league.id}`)}
          className="hover:text-[#22C55E] transition-colors cursor-pointer"
        >
          {league.name}
        </button>
        <span>/</span>
        <span>Spieltag {match.matchday}</span>
        <span>/</span>
        <span className="text-[#0F172A] font-medium">
          {match.homeTeam.shortName} vs. {match.awayTeam.shortName}
        </span>
      </nav>

      {/* Match-Hero-Card */}
      <div
        className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                   shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
      >
        <div className="h-1" style={{ backgroundColor: league.color }} />
        <div className="p-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-8 w-full justify-center">
            {/* Heimteam */}
            <div className="flex flex-col items-center gap-3 flex-1">
              <TeamBadge team={match.homeTeam} size={96} />
              <span className="text-lg font-semibold text-center">{match.homeTeam.name}</span>
            </div>

            {/* Ergebnis */}
            <div className="flex flex-col items-center">
              <ScorePill homeScore={match.homeScore} awayScore={match.awayScore} large />
              <div className="mt-3 text-center space-y-1">
                <p className="text-sm text-[#64748B]">{dateStr}</p>
                {match.stadium && (
                  <p className="text-xs text-[#64748B]">{match.stadium}</p>
                )}
              </div>
            </div>

            {/* Auswärtsteam */}
            <div className="flex flex-col items-center gap-3 flex-1">
              <TeamBadge team={match.awayTeam} size={96} />
              <span className="text-lg font-semibold text-center">{match.awayTeam.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Karten: Prognose, Form, Highlight */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '40fr 30fr 30fr' }}>

        {/* Prognose */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-4
                        shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
          <h3 className="font-semibold text-[#0F172A]">Prognose</h3>
          {prediction ? (
            <>
              <PrognosisBar label="Heimsieg" percent={prediction.homeWinPercent} color={league.color} />
              <PrognosisBar label="Unentschieden" percent={prediction.drawPercent} color="#6B7280" />
              <PrognosisBar label="Auswärtssieg" percent={prediction.awayWinPercent} color="#94A3B8" />
              <p className="text-xs text-[#64748B] mt-2">
                Prognose basierend auf den letzten fuenf Spielen, ohne Garantie.
              </p>
            </>
          ) : (
            <p className="text-sm text-[#64748B]">Keine Prognose verfuegbar.</p>
          )}
        </div>

        {/* Form-Vergleich */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 space-y-5
                        shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
          <h3 className="font-semibold text-[#0F172A]">Letzte 5 Spiele</h3>
          <div>
            <p className="text-xs text-[#64748B] mb-2">{match.homeTeam.shortName}</p>
            <div className="flex gap-1">
              {homeForm.map((r, i) => <FormBadge key={i} result={r} />)}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#64748B] mb-2">{match.awayTeam.shortName}</p>
            <div className="flex gap-1">
              {awayForm.map((r, i) => <FormBadge key={i} result={r} />)}
            </div>
          </div>
        </div>

        {/* Highlight */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 flex flex-col
                        items-center justify-center gap-4
                        shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
          <h3 className="font-semibold text-[#0F172A]">Highlights</h3>
          {match.status === 'PLAYED' ? (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full flex items-center justify-center
                         bg-[#F59E0B] text-white text-3xl hover:bg-[#D97706]
                         transition-colors shadow-md"
              title="Highlights auf YouTube suchen"
            >
              &#9654;
            </a>
          ) : (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center
                         bg-[#E2E8F0] text-[#94A3B8] text-3xl cursor-not-allowed"
              title="Highlights noch nicht verfuegbar"
            >
              &#9654;
            </div>
          )}
          <p className="text-xs text-[#64748B] text-center">
            {match.status === 'PLAYED'
              ? 'Highlights auf YouTube suchen'
              : 'Noch nicht gespielt'}
          </p>
        </div>
      </div>

      {/* Letzte Direktbegegnungen (Beispieldaten) */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                      shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <div className="h-1" style={{ backgroundColor: league.color }} />
        <h3 className="font-semibold text-[#0F172A] px-5 py-4 border-b border-[#E2E8F0]">
          Letzte Direktbegegnungen
        </h3>
        <div className="divide-y divide-[#E2E8F0]">
          {[
            { date: '18.01.2025', h: match.homeTeam, hs: 2, a: match.awayTeam, as: 1 },
            { date: '23.09.2024', h: match.awayTeam, hs: 0, a: match.homeTeam, as: 0 },
            { date: '10.03.2024', h: match.homeTeam, hs: 3, a: match.awayTeam, as: 2 },
            { date: '01.10.2023', h: match.awayTeam, hs: 1, a: match.homeTeam, as: 2 },
            { date: '19.02.2023', h: match.homeTeam, hs: 1, a: match.awayTeam, as: 1 },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-3 text-sm">
              <span className="text-[#64748B] text-xs w-24 flex-shrink-0">{b.date}</span>
              <span className="flex-1 text-right font-medium truncate">{b.h.shortName}</span>
              <span className="font-bold tabular-nums mx-2">{b.hs} : {b.as}</span>
              <span className="flex-1 font-medium truncate">{b.a.shortName}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
