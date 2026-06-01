import type { RanglisteEntry } from '../../types/football';

interface Props {
  entries: RanglisteEntry[];
}

const medals = ['🥇', '🥈', '🥉'];

// Rangliste der Tippspiel-Teilnehmer
export default function Rangliste({ entries }: Props) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden
                    shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
      <h3 className="font-semibold text-[#0F172A] px-5 py-4 border-b border-[#E2E8F0]">
        Rangliste
      </h3>
      <div className="divide-y divide-[#E2E8F0]">
        {entries.map((e) => (
          <div
            key={e.userId}
            className={`flex items-center gap-3 px-5 py-3 ${
              e.isCurrentUser ? 'bg-[#FEF9C3]' : ''
            }`}
          >
            <span className="w-6 text-center text-sm font-semibold text-[#64748B]">
              {e.rank <= 3 ? medals[e.rank - 1] : e.rank}
            </span>
            <div
              className="w-8 h-8 rounded-full bg-[#E2E8F0] flex items-center justify-center
                         text-xs font-bold text-[#64748B]"
            >
              {e.initials}
            </div>
            <span className="flex-1 font-medium text-sm">{e.name}</span>
            <span className="text-xs text-[#64748B] tabular-nums">{e.tipps} Tipps</span>
            <span className="font-bold text-sm tabular-nums text-[#0F172A]">
              {e.points} Pkt
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
