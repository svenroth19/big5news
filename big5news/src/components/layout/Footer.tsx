import { Link } from 'react-router-dom';
// Globale Fusszeile
export default function Footer() {
  return (
    <footer className="h-16 bg-white border-t border-[#E2E8F0] flex items-center mt-auto">
      <div className="max-w-[1280px] w-full mx-auto px-5 flex items-center justify-center
                      gap-4 text-xs text-[#64748B]">
        <span>Daten via API-Football</span>
        <span className="text-[#E2E8F0]">|</span>
        <Link to="/impressum" className="hover:text-[#22C55E] transition-colors">Impressum</Link>
        <span className="text-[#E2E8F0]">|</span>
        <span>Big5News &copy; 2026</span>
      </div>
    </footer>
  );
}
