import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle';
import { LogoIcon } from '../icons';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-md z-50 animated animate-fade-in-down">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-sky-600 dark:text-sky-400">
          <LogoIcon className="h-8 w-8" />
          <span>AvenCount</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
            Home
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;