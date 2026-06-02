import { NavLink } from 'react-router-dom';
import { getSimulatedDate } from '../../constants/leagues';

const simDate = getSimulatedDate();
const simDateLabel = simDate.toLocaleDateString('de-CH', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

// Globale Kopfzeile – sticky, 64px hoch
export default function Header() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium pb-1 border-b-2 transition-colors ${
      isActive
        ? 'text-white border-[#22C55E]'
        : 'text-[#94A3B8] border-transparent hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 h-16 bg-[#0F172A] flex items-center px-5 shadow-md">
      <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-0 text-[22px] font-bold leading-none">
          <span className="text-[#22C55E]">Big5</span>
          <span className="text-white">News</span>
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <NavLink to="/"          end  className={navLinkClass}>Home</NavLink>
          <NavLink to="/transfers"      className={navLinkClass}>Transfers</NavLink>
          <NavLink to="/tippspiel"      className={navLinkClass}>Tippspiel</NavLink>
        </nav>

        {/* Simulated date + avatar */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
            {simDateLabel}
          </div>
          <div
            className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center
                       text-[#0F172A] text-xs font-bold select-none"
          >
            MM
          </div>
        </div>
      </div>
    </header>
  );
}
