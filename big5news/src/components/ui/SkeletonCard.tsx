// Platzhalter-Karte waehrend API-Daten geladen werden
export default function SkeletonCard({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 space-y-3 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-[#E2E8F0]" />
          <div className="flex-1 h-4 bg-[#E2E8F0] rounded" />
          <div className="w-12 h-4 bg-[#E2E8F0] rounded" />
        </div>
      ))}
    </div>
  );
}
