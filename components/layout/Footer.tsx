import React from 'react';
import { GithubIcon, TwitterIcon } from '../icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-sm">&copy; {new Date().getFullYear()} AvenCount. All rights reserved.</p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <a href="#" aria-label="Twitter" className="hover:text-sky-500 transition-colors"><TwitterIcon className="h-6 w-6" /></a>
          <a href="#" aria-label="GitHub" className="hover:text-sky-500 transition-colors"><GithubIcon className="h-6 w-6" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;