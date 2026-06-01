interface Props {
  label: string;
  percent: number;
  color: string;
}

// Horizontaler Prognose-Balken mit Prozentzahl
export default function PrognosisBar({ label, percent, color }: Props) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-[#64748B]">{label}</span>
        <span className="font-semibold tabular-nums">{Math.round(percent)}%</span>
      </div>
      <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
