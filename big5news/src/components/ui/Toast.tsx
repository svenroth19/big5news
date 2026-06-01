import { useEffect } from 'react';

interface Props {
  message: string;
  onClose: () => void;
  duration?: number; // ms, Standard 3000
}

// Toast-Benachrichtigung – erscheint rechts oben fuer kurze Zeit
export default function Toast({ message, onClose, duration = 3000 }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      className="fixed top-20 right-5 z-50 flex items-center gap-3 px-4 py-3
                 bg-[#0F172A] text-white rounded-lg shadow-lg animate-fade-in"
    >
      <span className="text-[#22C55E] text-lg">&#10003;</span>
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-[#94A3B8] hover:text-white transition-colors"
      >
        &#10005;
      </button>
    </div>
  );
}
