interface Props {
  result: 'W' | 'D' | 'L' | string;
}

// Einzelne Form-Badge (S=Gruen, U=Grau, N=Rot)
export default function FormBadge({ result }: Props) {
  const styles: Record<string, string> = {
    W: 'bg-[#16A34A] text-white',
    D: 'bg-[#6B7280] text-white',
    L: 'bg-[#DC2626] text-white',
  };
  const labels: Record<string, string> = { W: 'S', D: 'U', L: 'N' };

  return (
    <span
      className={`w-6 h-6 rounded-full flex items-center justify-center
                  text-[10px] font-bold flex-shrink-0 ${styles[result] ?? 'bg-[#E2E8F0]'}`}
    >
      {labels[result] ?? result}
    </span>
  );
}
