import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { Github, Linkedin, Mail, AlignEndHorizontal, Layers, Code2, GitCommitHorizontal, FileText, Download } from 'lucide-react';

export function Hero() {
  const { personal } = portfolioData;

  const icons = [
    <AlignEndHorizontal className="w-5 h-5" />,
    <Layers className="w-5 h-5" />,
    <Code2 className="w-5 h-5" />,
    <GitCommitHorizontal className="w-5 h-5" />
  ];

  return (
    <div className="min-h-[calc(100vh-100px)] flex flex-col justify-center pt-24 pb-12">
      <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 lg:gap-8 mb-20 lg:mb-32">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl flex-1 text-center lg:text-left"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-sm mb-6">
            {personal.subtitle}
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tighter">
            Hello I am <br />
            <span className="text-teal-400">{personal.name}</span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 mx-auto lg:mx-0">
            I create tools and systems that empower communities and organizations. {personal.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-teal-500 text-zinc-950 font-bold rounded-full hover:bg-teal-400 transition-colors"
            >
              <FileText className="w-5 h-5" />
              View Resume
            </a>
            
            <div className="flex items-center gap-4">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900 border border-white/10 rounded-full text-zinc-400 hover:text-teal-400 hover:border-teal-400/50 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900 border border-white/10 rounded-full text-zinc-400 hover:text-teal-400 hover:border-teal-400/50 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`mailto:${personal.email}`} className="p-4 bg-zinc-900 border border-white/10 rounded-full text-zinc-400 hover:text-teal-400 hover:border-teal-400/50 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="relative shrink-0"
        >
          {/* Decorative ring */}
          <div className="absolute inset-0 rounded-full border border-teal-500/20 scale-[1.15]" />
          <div className="absolute inset-0 rounded-full border border-teal-500/40 scale-[1.05]" />
          
          <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-zinc-950 bg-zinc-900 z-10 flex items-center justify-center">
            {/* Note: Please upload your photo to the 'public' folder and name it 'profile.jpg' */}
            <img 
              src="/profile.jpg" 
              alt={personal.name} 
              className="w-full h-full object-cover object-[center_10%]"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80"; // Fallback if profile.jpg doesn't exist
              }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-auto border-t border-white/5 pt-12"
      >
        {personal.stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-teal-500/10 text-teal-400">
              {icons[idx]}
            </div>
            <div>
              <div className="text-4xl font-bold text-white group-hover:text-teal-400 transition-colors">
                {stat.value}
              </div>
              <div className="text-sm text-zinc-500 mt-1 uppercase tracking-wider font-semibold">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
