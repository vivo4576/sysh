
import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';
import Team from './pages/Team';

// Fix: Making children optional in NavLink props to resolve TypeScript error where JSX children are not correctly mapped to props
const NavLink = ({ to, children }: { to: string, children?: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`text-xl font-black uppercase px-2 py-1 transition-all duration-75 hover:bg-black hover:text-white ${isActive ? 'bg-red-600 text-white' : ''}`}
    >
      {children}
    </Link>
  );
};

const Header = () => (
  <header className="fixed top-0 left-0 w-full z-50 bg-white border-b-4 border-black p-4 flex flex-wrap gap-4 items-center justify-between">
    <Link to="/" className="text-3xl font-black tracking-tighter hover:scale-105 transform transition-transform">
      СУШНЯК СТРОЙ
    </Link>
    <nav className="flex flex-wrap gap-x-6 gap-y-2">
      <NavLink to="/services">Услуги</NavLink>
      <NavLink to="/portfolio">Портфолио</NavLink>
      <NavLink to="/team">Команда</NavLink>
      <NavLink to="/reviews">Отзывы</NavLink>
      <NavLink to="/about">О нас</NavLink>
      <NavLink to="/contact">Контакт</NavLink>
    </nav>
  </header>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen pt-24 md:pt-32 pb-20">
        <Header />
        <main className="max-w-7xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/team" element={<Team />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="mt-20 border-t-4 border-black p-10 text-center">
          <p className="text-sm font-bold opacity-50 uppercase">
            © 2024 Сушняк Строй. Сделано на коленке. Все ошибки защищены.
          </p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
