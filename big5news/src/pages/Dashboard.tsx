import { useNavigate } from 'react-router-dom';
import { LEAGUES } from '../constants/leagues';
import { FALLBACK_FIXTURES, FALLBACK_TRANSFERS, NEXT_TOPSPIEL } from '../data/fallback';
import MatchCard from '../components/ui/MatchCard';
import TransferCard from '../components/ui/TransferCard';

// Screen 1 – Uebersichtsseite mit Statistik-Karten, Resultaten und Transfers
export default function Dashboard() {
  const navigate = useNavigate();

  // Anzahl Spiele heute (aus Fallback: vereinfacht)
  const spieleHeute = FALLBACK_FIXTURES.filter((f) => {
    const d = new Date(f.date);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  const topspielDate = new Date(NEXT_TOPSPIEL.date).toLocaleDateString('de-CH', {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit',
  });

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-8">

      {/* Hero-Statistik-Karten */}
      <section className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[44px] font-[800] leading-none text-[#0F172A] tabular-nums">
            {spieleHeute || 8}
          </p>
          <p className="text-sm text-[#64748B] mt-1">Spiele heute</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[44px] font-[800] leading-none text-[#0F172A] tabular-nums">
            {FALLBACK_TRANSFERS.length}
          </p>
          <p className="text-sm text-[#64748B] mt-1">Neue Transfers (24h)</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[20px] font-bold text-[#0F172A] leading-snug">
            {NEXT_TOPSPIEL.homeTeam.shortName} vs. {NEXT_TOPSPIEL.awayTeam.shortName}
          </p>
          <p className="text-sm text-[#64748B] mt-1">{topspielDate}</p>
        </div>
      </section>

      {/* Hauptbereich: Resultate links, Transfers rechts */}
      <section className="grid gap-6" style={{ gridTemplateColumns: '65fr 35fr' }}>

        {/* Aktuelle Resultate nach Liga */}
        <div className="space-y-5">
          <h2 className="text-[24px] font-semibold text-[#0F172A]">Aktuelle Resultate</h2>
          {LEAGUES.map((league) => {
            const fixtures = FALLBACK_FIXTURES.filter((f) => f.leagueId === league.id).slice(0, 3);
            return (
              <div
                key={league.id}
                className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                           shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
              >
                {/* 4px Farbbalken oben */}
                <div className="h-1" style={{ backgroundColor: league.color }} />

                {/* Liga-Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center
                                 text-white text-[10px] font-bold"
                      style={{ backgroundColor: league.color }}
                    >
                      {league.shortName}
                    </span>
                    <span className="font-semibold text-sm">{league.name}</span>
                  </div>
                  <button
                    onClick={() => navigate(`/liga/${league.id}`)}
                    className="text-xs text-[#22C55E] font-medium hover:underline cursor-pointer"
                  >
                    Mehr
                  </button>
                </div>

                {/* Spiele */}
                <div className="px-2 py-2 space-y-1">
                  {fixtures.length > 0
                    ? fixtures.map((m) => <MatchCard key={m.id} match={m} />)
                    : <p className="text-sm text-[#64748B] px-3 py-2">Keine Daten verfuegbar.</p>
                  }
                </div>
              </div>
            );
          })}
        </div>

        {/* Neueste Transfers */}
        <div>
          <h2 className="text-[24px] font-semibold text-[#0F172A] mb-5">Neueste Transfers</h2>
          <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                          shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
            <div className="divide-y divide-[#E2E8F0]">
              {FALLBACK_TRANSFERS.slice(0, 6).map((t) => (
                <div key={t.id} className="p-4">
                  <TransferCard transfer={t} compact />
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-[#E2E8F0]">
              <button
                onClick={() => navigate('/transfers')}
                className="w-full text-center text-sm text-[#22C55E] font-medium
                           hover:underline cursor-pointer"
              >
                Alle Transfers →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
