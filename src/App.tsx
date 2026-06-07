import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Highlights } from './components/Highlights';
import { Contact } from './components/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const contentMap = {
    home: <Hero />,
    experience: <Experience />,
    projects: <Projects />,
    highlights: <Highlights />,
    contact: <Contact />
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {contentMap[currentPage]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Decorative background gradients */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[120px] mix-blend-screen opacity-50" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] mix-blend-screen opacity-50" />
      </div>
    </div>
  );
}
