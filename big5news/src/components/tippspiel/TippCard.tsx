import type { Tipp } from '../../types/football';

interface Props {
  tipp: Tipp;
  onDelete: (id: string) => void;
}

// Karte fuer einen einzelnen Tipp (eigene Prognose + Ergebnis + Punkte)
export default function TippCard({ tipp, onDelete }: Props) {
  const isPending = tipp.match.status !== 'PLAYED';

  const pointsStyle =
    tipp.points === 3 ? 'bg-[#DCFCE7] text-[#16A34A]' :
    tipp.points === 1 ? 'bg-[#FEF3C7] text-[#D97706]' :
    tipp.points === 0 ? 'bg-[#F1F5F9] text-[#64748B]' :
    'bg-[#F1F5F9] text-[#64748B]';

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 flex items-center gap-4
                    shadow-[0_4px_16px_rgba(0,0,0,0.06)]">

      {/* Spielpaarung */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate">
          {tipp.match.homeTeam.shortName} vs. {tipp.match.awayTeam.shortName}
        </p>
        <p className="text-xs text-[#64748B] mt-0.5">
          Dein Tipp: {tipp.homeGoals} : {tipp.awayGoals}
        </p>
        {!isPending && (
          <p className="text-xs text-[#64748B]">
            Ergebnis: {tipp.match.homeScore} : {tipp.match.awayScore}
          </p>
        )}
      </div>

      {/* Punkte-Pill */}
      {!isPending && tipp.points !== undefined && (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${pointsStyle}`}>
          {tipp.points} Pkt
        </span>
      )}

      {/* Loeschen-Button – nur bei ausstehenden Spielen */}
      {isPending && (
        <button
          onClick={() => onDelete(tipp.id)}
          className="w-7 h-7 rounded-full bg-[#FEE2E2] text-[#DC2626] hover:bg-[#FECACA]
                     flex items-center justify-center text-sm transition-colors cursor-pointer"
          title="Tipp loeschen"
        >
          &#10005;
        </button>
      )}
    </div>
  );
}
