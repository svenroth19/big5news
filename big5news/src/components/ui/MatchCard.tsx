import { useNavigate } from 'react-router-dom';
import type { MatchResult } from '../../types/football';
import TeamBadge from './TeamBadge';
import ScorePill from './ScorePill';
import { LEAGUE_MAP } from '../../constants/leagues';

interface Props {
  match: MatchResult;
}

// Klickbare Spielkarte – fuehrt zur Spiel-Detailseite
export default function MatchCard({ match }: Props) {
  const navigate = useNavigate();
  const league = LEAGUE_MAP[match.leagueId];

  const dateStr = new Date(match.date).toLocaleDateString('de-CH', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });

  return (
    <button
      onClick={() => navigate(`/match/${match.id}`)}
      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[#F0FDF4]
                 transition-colors text-left border border-transparent
                 hover:border-[#22C55E] cursor-pointer"
      style={{ borderLeftColor: league?.color }}
    >
      {/* Heimteam */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <TeamBadge team={match.homeTeam} size={28} />
        <span className="text-sm font-medium truncate">{match.homeTeam.shortName}</span>
      </div>

      {/* Score */}
      <ScorePill homeScore={match.homeScore} awayScore={match.awayScore} />

      {/* Auswärtsteam */}
      <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
        <span className="text-sm font-medium truncate">{match.awayTeam.shortName}</span>
        <TeamBadge team={match.awayTeam} size={28} />
      </div>

      {/* Datum */}
      <span className="text-xs text-[#64748B] w-20 text-right flex-shrink-0">{dateStr}</span>
    </button>
  );
}
