import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FALLBACK_FIXTURES } from '../data/fallback';
import { LEAGUE_MAP } from '../constants/leagues';
import TeamBadge from '../components/ui/TeamBadge';
import Toast from '../components/ui/Toast';

const SCHNELLAUSWAHL = [
  { h: 1, a: 0 },
  { h: 1, a: 1 },
  { h: 2, a: 1 },
  { h: 0, a: 0 },
];

// Screen 6 (optional) – Tipp fuer ein Spiel abgeben mit Stepper-Eingabe
export default function TippAbgeben() {
  const navigate = useNavigate();
  // Erstes Spiel als Demo-Match verwenden
  const match = FALLBACK_FIXTURES[0];
  const league = LEAGUE_MAP[match.leagueId];

  const [home, setHome] = useState(0);
  const [away, setAway] = useState(0);
  const [saved, setSaved] = useState(false);

  const setQuick = (h: number, a: number) => {
    setHome(h);
    setAway(a);
  };

  const isQuickActive = (h: number, a: number) => home === h && away === a;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => navigate('/tippspiel'), 2000);
  };

  const dateStr = new Date(match.date).toLocaleDateString('de-CH', {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit',
  });

  return (
    <main className="max-w-[720px] mx-auto px-5 py-8 space-y-6">

      {/* Toast nach Speichern */}
      {saved && <Toast message="Tipp gespeichert" onClose={() => setSaved(false)} />}

      <h1 className="text-[32px] font-bold text-[#0F172A]">Tipp abgeben</h1>

      {/* Spielinfo-Karte */}
      <div
        className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                   shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
      >
        <div className="h-1" style={{ backgroundColor: league?.color }} />
        <div className="p-6 flex items-center gap-6">
          <div className="flex items-center gap-3 flex-1">
            <TeamBadge team={match.homeTeam} size={48} />
            <span className="font-semibold">{match.homeTeam.name}</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#64748B] font-medium">gegen</span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-xs text-[#64748B]">
                {league?.name}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-xs text-[#64748B]">
                {dateStr}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-1 justify-end">
            <span className="font-semibold">{match.awayTeam.name}</span>
            <TeamBadge team={match.awayTeam} size={48} />
          </div>
        </div>
      </div>

      {/* Tipp-Eingabe-Karte */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-6
                      shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <h2 className="text-[24px] font-semibold text-[#0F172A]">Dein Tipp</h2>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-8">
          {/* Heim */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setHome((v) => Math.max(0, v - 1))}
              disabled={home === 0}
              className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center
                         text-xl font-bold disabled:opacity-30 hover:bg-[#E2E8F0]
                         transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              -
            </button>
            <span className="text-[32px] font-[900] tabular-nums w-10 text-center">{home}</span>
            <button
              onClick={() => setHome((v) => v + 1)}
              className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center
                         text-xl font-bold hover:bg-[#E2E8F0] transition-colors cursor-pointer"
            >
              +
            </button>
          </div>

          <span className="text-2xl font-bold text-[#64748B]">:</span>

          {/* Auswaerts */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAway((v) => Math.max(0, v - 1))}
              disabled={away === 0}
              className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center
                         text-xl font-bold disabled:opacity-30 hover:bg-[#E2E8F0]
                         transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              -
            </button>
            <span className="text-[32px] font-[900] tabular-nums w-10 text-center">{away}</span>
            <button
              onClick={() => setAway((v) => v + 1)}
              className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center
                         text-xl font-bold hover:bg-[#E2E8F0] transition-colors cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Schnellauswahl */}
        <div className="flex justify-center gap-3">
          {SCHNELLAUSWAHL.map(({ h, a }) => (
            <button
              key={`${h}:${a}`}
              onClick={() => setQuick(h, a)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer
                ${isQuickActive(h, a)
                  ? 'bg-[#F0FDF4] border-[#22C55E] text-[#16A34A]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#22C55E]'
                }`}
            >
              {h}:{a}
            </button>
          ))}
        </div>

        <p className="text-xs text-center text-[#64748B]">
          Aenderungen sind bis zum Anpfiff moeglich.
        </p>
      </div>

      {/* Aktionen */}
      <div className="space-y-3">
        <button
          onClick={handleSave}
          className="w-full h-12 bg-[#22C55E] text-white rounded-lg font-semibold
                     hover:bg-[#16A34A] transition-colors cursor-pointer"
        >
          Speichern
        </button>
        <button
          onClick={() => navigate('/tippspiel')}
          className="w-full text-sm text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
        >
          Abbrechen
        </button>
      </div>
    </main>
  );
}
