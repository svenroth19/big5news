import type { Transfer } from '../../types/football';
import TeamBadge from './TeamBadge';

interface Props {
  transfer: Transfer;
  compact?: boolean;
}

// Transfer-Karte – Spieler mit Abgeber → Aufnehmer und Ablöse
export default function TransferCard({ transfer, compact = false }: Props) {
  const dateStr = new Date(transfer.date).toLocaleDateString('de-CH', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });

  return (
    <div
      className={`flex items-center gap-3 bg-white rounded-lg border border-[#E2E8F0]
        hover:shadow-md transition-shadow ${compact ? 'p-3' : 'p-4'}`}
    >
      {/* Spieler-Initialen-Avatar */}
      <div
        className="w-12 h-12 rounded-full bg-[#E2E8F0] flex items-center justify-center
                   text-[#64748B] text-sm font-bold flex-shrink-0"
      >
        {transfer.player.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()}
      </div>

      {/* Spieler-Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">{transfer.player}</p>
        <p className="text-xs text-[#64748B]">{transfer.position}</p>
      </div>

      {/* Transfer-Weg */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <TeamBadge team={transfer.fromTeam} size={28} />
        <span className="text-[#22C55E] font-bold text-lg">→</span>
        <TeamBadge team={transfer.toTeam} size={28} />
      </div>

      {/* Ablöse + Datum */}
      <div className="text-right flex-shrink-0 hidden sm:block">
        <span
          className="inline-block px-2 py-0.5 rounded-full bg-[#F1F5F9]
                     text-xs font-medium text-[#334155]"
        >
          {transfer.fee}
        </span>
        <p className="text-xs text-[#64748B] mt-1">{dateStr}</p>
      </div>
    </div>
  );
}
