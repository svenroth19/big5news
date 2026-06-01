interface Props {
  homeScore: number | null;
  awayScore: number | null;
  large?: boolean;
}

// Spielstand-Anzeige – klare Darstellung des Ergebnisses
export default function ScorePill({ homeScore, awayScore, large = false }: Props) {
  const isPlayed = homeScore !== null && awayScore !== null;
  const size = large ? 'text-5xl font-black' : 'text-lg font-bold tabular-nums';

  if (!isPlayed) {
    return (
      <span className={`${size} text-[#64748B]`}>vs</span>
    );
  }

  return (
    <span className={`${size} text-[#0F172A] tabular-nums`}>
      {homeScore} : {awayScore}
    </span>
  );
}
