import { useNavigate, useParams } from 'react-router-dom';
import { LEAGUES } from '../../constants/leagues';

// Liga-Switcher direkt unter dem Header – zeigt alle 5 Ligen als Karten
export default function LeagueSwitcher() {
  const navigate = useNavigate();
  const { leagueId } = useParams<{ leagueId?: string }>();
  const activeId = leagueId ? parseInt(leagueId) : null;

  return (
    <div className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-5 flex">
        {LEAGUES.map((league) => {
          const isActive = league.id === activeId;
          return (
            <button
              key={league.id}
              onClick={() => navigate(`/liga/${league.id}`)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 text-sm font-medium
                transition-colors border-b-4 cursor-pointer
                ${isActive
                  ? 'border-b-4 text-white'
                  : 'border-transparent text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              style={isActive
                ? { backgroundColor: league.color, borderBottomColor: league.color }
                : {}
              }
            >
              {/* Liga-Badge */}
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center
                           text-white text-[10px] font-bold flex-shrink-0"
                style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : league.color }}
              >
                {league.shortName}
              </span>
              {/* Liga-Name – auf Tablet nur Kuerzel */}
              <span className="hidden sm:inline truncate">{league.name}</span>
              <span className="sm:hidden">{league.shortName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
