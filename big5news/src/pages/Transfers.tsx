import { useState, useMemo } from 'react';
import { LEAGUES } from '../constants/leagues';
import { useTransfers } from '../hooks/useTransfers';
import TransferCard from '../components/ui/TransferCard';

// Screen 3 – Alle Transfers mit Filter nach Liga und Spielersuche
export default function Transfers() {
  const { transfers, loading } = useTransfers();
  const [activeLeague, setActiveLeague] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  // Filterung nach Liga und Spielernamen (client-seitig, Echtzeit)
  const filtered = useMemo(() => {
    return transfers
      .filter((t) => activeLeague === null || t.leagueId === activeLeague)
      .filter((t) => t.player.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transfers, activeLeague, search]);

  const allColor = '#0F172A';

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-6">

      {/* Seitentitel */}
      <div>
        <h1 className="text-[32px] font-bold text-[#0F172A]">Transfers</h1>
        <p className="text-sm text-[#64748B] mt-1">Aktuelle Transferbewegungen aus allen fuenf Ligen</p>
      </div>

      {/* Filterleiste – sticky */}
      <div className="sticky top-16 z-40 bg-white border border-[#E2E8F0] rounded-xl px-4 py-3
                      shadow-sm flex flex-wrap items-center gap-2">
        {/* Liga-Filter-Pills */}
        <div className="flex flex-wrap gap-2 flex-1">
          <button
            onClick={() => setActiveLeague(null)}
            className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
            style={activeLeague === null
              ? { backgroundColor: allColor, color: '#fff' }
              : { backgroundColor: '#F1F5F9', color: '#334155' }
            }
          >
            Alle
          </button>
          {LEAGUES.map((l) => (
            <button
              key={l.id}
              onClick={() => setActiveLeague(l.id)}
              className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
              style={activeLeague === l.id
                ? { backgroundColor: l.color, color: '#fff' }
                : { backgroundColor: '#F1F5F9', color: '#334155' }
              }
            >
              {l.name}
            </button>
          ))}
        </div>

        {/* Suchfeld */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">
            &#128269;
          </span>
          <input
            type="text"
            placeholder="Spieler suchen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-sm border border-[#E2E8F0] rounded-full
                       focus:outline-none focus:border-[#22C55E] transition-colors"
          />
        </div>
      </div>

      {/* Transferliste */}
      {loading ? (
        <p className="text-sm text-[#64748B]">Wird geladen...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-[#64748B]">
          <p className="text-3xl mb-2">&#128270;</p>
          <p>Keine Transfers gefunden.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <TransferCard key={t.id} transfer={t} />
          ))}
        </div>
      )}
    </main>
  );
}
