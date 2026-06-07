import { motion } from 'motion/react';
import { PageType } from '../types';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const links: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-8 md:px-16 flex items-center justify-between bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
      <div 
        className="text-2xl font-bold tracking-tight text-white cursor-pointer"
        onClick={() => onNavigate('home')}
      >
        Faizaan Khan
      </div>
      
      <div className="hidden md:flex items-center space-x-8">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onNavigate(link.id)}
            className={`text-sm font-medium transition-colors relative pb-1 ${
              currentPage === link.id ? 'text-teal-400' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {link.label}
            {currentPage === link.id && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-400 rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      <button 
        onClick={() => onNavigate('contact')}
        className="hidden md:block px-6 py-2 bg-teal-500/10 text-teal-400 border border-teal-500/50 rounded-full text-sm font-medium hover:bg-teal-500 hover:text-zinc-950 transition-all"
      >
        Hire Me
      </button>

      {/* Basic Mobile Menu Toggle placeholder */}
      <button className="md:hidden text-zinc-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      </button>
    </nav>
  );
}
