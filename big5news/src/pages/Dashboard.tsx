import { useNavigate } from 'react-router-dom';
import { LEAGUES, DEFAULT_SEASON, seasonLabel } from '../constants/leagues';
import { FALLBACK_TRANSFERS } from '../data/fallback';
import { useFixtures } from '../hooks/useFixtures';
import MatchCard from '../components/ui/MatchCard';
import TransferCard from '../components/ui/TransferCard';
import SkeletonCard from '../components/ui/SkeletonCard';
import type { League } from '../types/football';

function LeagueResultsBlock({ league }: { league: League }) {
  const navigate = useNavigate();
  const { fixtures, loading } = useFixtures(league.id, 3);

  return (
    <div
      className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                 shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="h-1" style={{ backgroundColor: league.color }} />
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
      <div className="px-2 py-2 space-y-1">
        {loading && fixtures.length === 0
          ? <SkeletonCard rows={3} />
          : fixtures.length > 0
            ? fixtures.map((m) => <MatchCard key={m.id} match={m} />)
            : <p className="text-sm text-[#64748B] px-3 py-2">Keine Daten verfuegbar.</p>
        }
      </div>
    </div>
  );
}

// Screen 1 – Uebersichtsseite mit Statistik-Karten, Resultaten und Transfers
export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-8">

      {/* Hero-Statistik-Karten */}
      <section className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[44px] font-[800] leading-none text-[#0F172A] tabular-nums">
            {seasonLabel(DEFAULT_SEASON)}
          </p>
          <p className="text-sm text-[#64748B] mt-1">Aktuelle Saison</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[44px] font-[800] leading-none text-[#0F172A] tabular-nums">
            {FALLBACK_TRANSFERS.length}
          </p>
          <p className="text-sm text-[#64748B] mt-1">Aktuelle Transfers</p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-[20px] font-bold text-[#0F172A] leading-snug">
            5 Top-Ligen
          </p>
          <p className="text-sm text-[#64748B] mt-1">
            Premier League · La Liga · Bundesliga · Serie A · Ligue 1
          </p>
        </div>
      </section>

      {/* Hauptbereich: Resultate links, Transfers rechts */}
      <section className="grid gap-6" style={{ gridTemplateColumns: '65fr 35fr' }}>

        {/* Aktuelle Resultate nach Liga */}
        <div className="space-y-5">
          <h2 className="text-[24px] font-semibold text-[#0F172A]">Aktuelle Resultate</h2>
          {LEAGUES.map((league) => (
            <LeagueResultsBlock key={league.id} league={league} />
          ))}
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
