import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/layout/Header';
import LeagueSwitcher from './components/layout/LeagueSwitcher';
import Footer from './components/layout/Footer';
import Dashboard from './pages/Dashboard';
import LeagueDetail from './pages/LeagueDetail';
import Transfers from './pages/Transfers';
import MatchDetail from './pages/MatchDetail';
import Tippspiel from './pages/Tippspiel';
import TippAbgeben from './pages/TippAbgeben';
import Impressum from './pages/Impressum';

// Scroll-to-top bei Seitenwechsel (keine Flimmer-Effekte)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />
      <LeagueSwitcher />
      <div className="flex-1">
        <Routes>
          <Route path="/"                   element={<Dashboard />} />
          <Route path="/liga/:leagueId"     element={<LeagueDetail />} />
          <Route path="/transfers"          element={<Transfers />} />
          <Route path="/match/:matchId"     element={<MatchDetail />} />
          <Route path="/tippspiel"          element={<Tippspiel />} />
          <Route path="/tippspiel/abgeben"  element={<TippAbgeben />} />
          <Route path="/impressum"          element={<Impressum />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  );
}
