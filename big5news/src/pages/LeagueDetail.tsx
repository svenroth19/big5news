import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { LEAGUE_MAP, AVAILABLE_SEASONS, DEFAULT_SEASON, seasonLabel } from '../constants/leagues';
import { useStandings } from '../hooks/useStandings';
import { useFixtures } from '../hooks/useFixtures';
import SkeletonCard from '../components/ui/SkeletonCard';
import MatchCard from '../components/ui/MatchCard';
import TeamBadge from '../components/ui/TeamBadge';
import type { StandingEntry } from '../types/football';

// Farbige Linien links in der Tabelle je nach Tabellenplatz
function getRowAccent(rank: number): string {
  if (rank <= 4)  return '#16A34A'; // Champions League
  if (rank <= 6)  return '#F59E0B'; // Europa League
  if (rank >= 18) return '#DC2626'; // Abstieg
  return 'transparent';
}

type Tab = 'tabelle' | 'resultate' | 'transfers' | 'vereine';

// Screen 2 – Ligadetailseite mit Tabelle und Resultaten
export default function LeagueDetail() {
  const { leagueId } = useParams<{ leagueId: string }>();
  const navigate = useNavigate();
  const id = parseInt(leagueId ?? '39');
  const league = LEAGUE_MAP[id];
  const [activeTab, setActiveTab] = useState<Tab>('tabelle');

  const [season, setSeason] = useState<number>(DEFAULT_SEASON);

  const { standings, loading: loadStandings, isLive: standingsLive } = useStandings(id, season);
  const { fixtures,  loading: loadFixtures }                         = useFixtures(id, 15, season);

  if (!league) {
    return (
      <main className="max-w-[1280px] mx-auto px-5 py-8">
        <p className="text-red-600">Unbekannte Liga.</p>
      </main>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'tabelle',  label: 'Tabelle'  },
    { key: 'resultate',label: 'Resultate'},
    { key: 'transfers',label: 'Transfers'},
    { key: 'vereine',  label: 'Vereine'  },
  ];

  // Spieltag-Gruppen fuer Resultate-Ansicht
  const matchdayGroups = fixtures.reduce<Record<number, typeof fixtures>>((acc, f) => {
    (acc[f.matchday] ??= []).push(f);
    return acc;
  }, {});

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-6">

      {/* Liga-Header */}
      <div className="flex items-center gap-4">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center
                     text-white text-xl font-bold flex-shrink-0"
          style={{ backgroundColor: league.color }}
        >
          {league.shortName}
        </div>
        <div className="flex-1 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[32px] font-bold text-[#0F172A] leading-none">{league.name}</h1>
            <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-[#F1F5F9]
                             text-xs font-medium text-[#64748B]">
              Saison {seasonLabel(season)}
            </span>
          </div>

          {/* Saison-Auswahl */}
          <div className="flex gap-2">
            {AVAILABLE_SEASONS.map((s) => (
              <button
                key={s}
                onClick={() => setSeason(s)}
                className="px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer"
                style={season === s
                  ? { backgroundColor: league.color, color: '#fff' }
                  : { backgroundColor: '#F1F5F9', color: '#475569' }
                }
              >
                {seasonLabel(s)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sub-Navigation */}
      <div className="flex border-b border-[#E2E8F0]">
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-4 py-3 text-sm font-medium border-b-[3px] transition-colors cursor-pointer
              ${activeTab === key
                ? 'text-[#0F172A] border-b-[3px]'
                : 'text-[#64748B] border-transparent hover:text-[#0F172A]'
              }`}
            style={activeTab === key ? { borderBottomColor: league.color } : {}}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Inhalt */}
      {activeTab === 'tabelle' && (
        <div className="grid gap-6" style={{ gridTemplateColumns: '60fr 40fr' }}>

          {/* Tabelle */}
          <div>
            {loadStandings && standings.length === 0
              ? <SkeletonCard rows={20} />
              : (
                <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                                shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                  <div className="h-1" style={{ backgroundColor: league.color }} />
                  {!standingsLive && (
                    <div className="px-4 py-1.5 bg-[#F8FAFC] border-b border-[#E2E8F0] text-right">
                      <span className="text-[10px] text-[#94A3B8]">Beispieldaten</span>
                    </div>
                  )}
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-[#64748B] text-xs uppercase bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        <th className="w-8 py-3 px-2 text-center">#</th>
                        <th className="py-3 px-3 text-left">Verein</th>
                        <th className="py-3 px-2 text-center tabular-nums">Sp</th>
                        <th className="py-3 px-2 text-center tabular-nums hidden md:table-cell">S</th>
                        <th className="py-3 px-2 text-center tabular-nums hidden md:table-cell">U</th>
                        <th className="py-3 px-2 text-center tabular-nums hidden md:table-cell">N</th>
                        <th className="py-3 px-2 text-center tabular-nums">Tore</th>
                        <th className="py-3 px-2 text-center tabular-nums">Diff</th>
                        <th className="py-3 px-2 text-center tabular-nums font-bold">Pkt</th>
                      </tr>
                    </thead>
                    <tbody>
                      {standings.map((entry: StandingEntry, i: number) => (
                        <tr
                          key={entry.team.id}
                          className={`border-b border-[#E2E8F0] hover:bg-[#F0FDF4] transition-colors
                            ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}
                        >
                          {/* Farbige Linie links */}
                          <td className="py-2.5 px-2 text-center relative">
                            <span
                              className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r"
                              style={{ backgroundColor: getRowAccent(entry.rank) }}
                            />
                            <span className="text-[#64748B] tabular-nums">{entry.rank}</span>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-2">
                              <TeamBadge team={entry.team} size={24} />
                              <span className="font-medium truncate max-w-[140px]">
                                {entry.team.shortName}
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-center tabular-nums">{entry.played}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums text-[#16A34A] hidden md:table-cell">{entry.won}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums hidden md:table-cell">{entry.drawn}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums text-[#DC2626] hidden md:table-cell">{entry.lost}</td>
                          <td className="py-2.5 px-2 text-center tabular-nums text-xs">
                            {entry.goalsFor}:{entry.goalsAgainst}
                          </td>
                          <td className={`py-2.5 px-2 text-center tabular-nums text-xs
                            ${entry.goalDiff > 0 ? 'text-[#16A34A]' : entry.goalDiff < 0 ? 'text-[#DC2626]' : ''}`}>
                            {entry.goalDiff > 0 ? `+${entry.goalDiff}` : entry.goalDiff}
                          </td>
                          <td className="py-2.5 px-2 text-center font-bold tabular-nums">{entry.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Legende */}
                  <div className="flex gap-6 px-4 py-3 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#16A34A]" /> Champions League
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#F59E0B]" /> Europa League
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#DC2626]" /> Abstieg
                    </span>
                  </div>
                </div>
              )}
          </div>

          {/* Letzte Resultate nach Spieltag */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-[#0F172A]">Letzte Resultate</h3>
            {loadFixtures && fixtures.length === 0
              ? <SkeletonCard rows={6} />
              : Object.entries(matchdayGroups)
                  .sort(([a], [b]) => parseInt(b) - parseInt(a))
                  .slice(0, 5)
                  .map(([day, matches]) => (
                    <div key={day} className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
                      <p className="text-xs font-semibold uppercase text-[#64748B] tracking-wider px-4 py-2
                                    bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        Spieltag {day}
                      </p>
                      <div className="px-2 py-2 space-y-1">
                        {matches.map((m) => (
                          <MatchCard key={m.id} match={m} />
                        ))}
                      </div>
                    </div>
                  ))
            }
          </div>
        </div>
      )}

      {activeTab === 'resultate' && (
        <div className="space-y-4">
          {Object.entries(matchdayGroups)
            .sort(([a], [b]) => parseInt(b) - parseInt(a))
            .map(([day, matches]) => (
              <div key={day} className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
                <p className="text-xs font-semibold uppercase text-[#64748B] tracking-wider px-4 py-2
                              bg-[#F8FAFC] border-b border-[#E2E8F0]">
                  Spieltag {day}
                </p>
                <div className="px-2 py-2 space-y-1">
                  {matches.map((m) => <MatchCard key={m.id} match={m} />)}
                </div>
              </div>
            ))}
        </div>
      )}

      {(activeTab === 'transfers' || activeTab === 'vereine') && (
        <div className="text-center py-12 text-[#64748B]">
          <p className="text-4xl mb-3">🔧</p>
          <p>Dieser Bereich ist in einer nächsten Version verfügbar.</p>
          <button
            onClick={() => navigate('/transfers')}
            className="mt-4 text-sm text-[#22C55E] hover:underline cursor-pointer"
          >
            Alle Transfers anzeigen →
          </button>
        </div>
      )}
    </main>
  );
}
