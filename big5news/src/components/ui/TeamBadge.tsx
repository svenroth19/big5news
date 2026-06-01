import type { Team } from '../../types/football';

interface Props {
  team: Team;
  size?: number; // px
}

// Vereins-Badge als Initialen-Kreis (kein Urheberrechtsproblem)
export default function TeamBadge({ team, size = 32 }: Props) {
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
      style={{
        width:  size,
        height: size,
        backgroundColor: team.color || '#64748B',
        fontSize: Math.max(10, size * 0.35),
      }}
      title={team.name}
    >
      {team.initials}
    </div>
  );
}
