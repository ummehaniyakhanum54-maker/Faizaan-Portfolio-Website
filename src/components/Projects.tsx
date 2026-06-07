import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { ArrowUpRight, Github } from 'lucide-react';

export function Projects() {
  return (
    <div className="pt-32 pb-24">
      
      <div className="space-y-32">
        {portfolioData.projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center group"
          >
            {/* Image Side (Alternating) */}
            <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group-hover:border-teal-500/30 transition-colors group">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/80 to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
            </div>

            {/* Content Side */}
            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
              <div className="flex items-end mb-6 gap-4">
                <span className="text-7xl font-black text-transparent [-webkit-text-stroke:2px_#3f3f46] leading-none group-hover:[-webkit-text-stroke:2px_#2dd4bf] transition-colors">
                  {project.id}
                </span>
                <h3 className="text-3xl font-bold text-white pb-1">{project.title}</h3>
              </div>

              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-teal-400 text-xs font-mono rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a href={project.github} className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-zinc-950 hover:bg-teal-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href={project.live} className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:border-teal-400 hover:text-teal-400 transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
