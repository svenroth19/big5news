import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Tipp, RanglisteEntry } from '../types/football';
import { FALLBACK_FIXTURES } from '../data/fallback';
import TippCard from '../components/tippspiel/TippCard';
import Rangliste from '../components/tippspiel/Rangliste';

// Beispiel-Tipps und Rangliste (wuerden bei echter Supabase-Integration aus DB kommen)
const INITIAL_TIPPS: Tipp[] = [
  {
    id: 't1',
    matchId: 1,
    match: FALLBACK_FIXTURES[0],
    homeGoals: 2, awayGoals: 0,
    points: 3,
  },
  {
    id: 't2',
    matchId: 4,
    match: FALLBACK_FIXTURES[3],
    homeGoals: 3, awayGoals: 1,
    points: 1,
  },
  {
    id: 't3',
    matchId: 7,
    match: { ...FALLBACK_FIXTURES[6], status: 'SCHEDULED' },
    homeGoals: 1, awayGoals: 1,
  },
];

const RANGLISTE: RanglisteEntry[] = [
  { rank: 1, userId: 'u1', name: 'Tobias Fischer',  initials: 'TF', tipps: 24, points: 58 },
  { rank: 2, userId: 'u2', name: 'Mia Meier',       initials: 'MM', tipps: 22, points: 54, isCurrentUser: true },
  { rank: 3, userId: 'u3', name: 'Luca Brunner',    initials: 'LB', tipps: 20, points: 49 },
  { rank: 4, userId: 'u4', name: 'Sarah Keller',    initials: 'SK', tipps: 21, points: 45 },
  { rank: 5, userId: 'u5', name: 'Nico Zimmermann', initials: 'NZ', tipps: 19, points: 41 },
];

// Screen 5 (optional) – Tippspiel-Uebersicht mit eigenen Tipps und Rangliste
export default function Tippspiel() {
  const navigate = useNavigate();
  const [tipps, setTipps] = useState<Tipp[]>(INITIAL_TIPPS);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleDeleteRequest = (id: string) => setConfirmDelete(id);

  const handleDeleteConfirm = () => {
    setTipps((prev) => prev.filter((t) => t.id !== confirmDelete));
    setConfirmDelete(null);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-5 py-8 space-y-6">

      {/* Info-Banner */}
      <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-lg px-4 py-3 text-sm text-[#92400E]">
        Diese Funktion ist eine optionale Erweiterung von Big5News.
      </div>

      <h1 className="text-[32px] font-bold text-[#0F172A]">Tippspiel</h1>

      <div className="grid gap-6" style={{ gridTemplateColumns: '60fr 40fr' }}>

        {/* Eigene Tipps */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#0F172A]">Deine Tipps</h2>
            <button
              onClick={() => navigate('/tippspiel/abgeben')}
              className="flex items-center gap-2 px-4 py-2 bg-[#22C55E] text-white rounded-lg
                         text-sm font-medium hover:bg-[#16A34A] transition-colors cursor-pointer"
            >
              + Tipp abgeben
            </button>
          </div>
          {tipps.length === 0 ? (
            <p className="text-sm text-[#64748B]">Noch keine Tipps abgegeben.</p>
          ) : (
            tipps.map((tipp) => (
              <TippCard key={tipp.id} tipp={tipp} onDelete={handleDeleteRequest} />
            ))
          )}
        </div>

        {/* Rangliste */}
        <Rangliste entries={RANGLISTE} />
      </div>

      {/* Bestaetigungs-Modal fuer Tipp loeschen */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full mx-4 space-y-4">
            <h3 className="font-semibold text-[#0F172A]">Tipp loeschen?</h3>
            <p className="text-sm text-[#64748B]">
              Willst du diesen Tipp wirklich loeschen? Diese Aktion kann nicht rueckgaengig gemacht werden.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 px-4 py-2 border border-[#E2E8F0] rounded-lg text-sm
                           hover:bg-[#F8FAFC] cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 px-4 py-2 bg-[#DC2626] text-white rounded-lg text-sm
                           hover:bg-[#B91C1C] cursor-pointer"
              >
                Loeschen
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
