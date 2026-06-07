import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { Award } from 'lucide-react';

export function Experience() {
  return (
    <div className="pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Timeline</h2>
        <p className="text-zinc-500 font-mono">Experience Journey</p>
      </motion.div>

      <div className="space-y-12 md:space-y-24 mb-32">
        {portfolioData.experience.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-6 md:gap-16 group"
          >
            {/* Number Indicator */}
            <div className="flex items-start">
              <span className="text-6xl md:text-8xl font-black text-transparent [-webkit-text-stroke:2px_#3f3f46] group-hover:[-webkit-text-stroke:2px_#2dd4bf] transition-colors duration-500">
                {item.id}
              </span>
            </div>

            {/* Content block */}
            <div className="bg-zinc-900/40 border border-white/5 p-8 rounded-2xl hover:border-teal-500/30 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.role}</h3>
                  <p className="text-teal-400 font-medium">{item.company}</p>
                </div>
                <div className="px-4 py-1.5 rounded-full border border-zinc-700 text-zinc-400 text-sm font-mono whitespace-nowrap self-start md:self-auto">
                  {item.date}
                </div>
              </div>
              
              <ul className="space-y-3">
                {item.points.map((point, idx) => (
                  <li key={idx} className="flex items-start text-zinc-400 leading-relaxed">
                    <span className="text-teal-500 mr-3 mt-1.5 text-xs">●</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-12 mt-20 border-t border-white/10 pt-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight flex items-center gap-4">
          <Award className="text-teal-400 w-8 h-8" />
          Certificates & Honors
        </h2>
        <p className="text-zinc-500 font-mono">Continuous learning & achievements</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl hover:bg-zinc-900 hover:border-teal-500/30 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-5 h-5 text-teal-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-tight">{cert.title}</h3>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm">
              <span className="text-zinc-400 font-medium">{cert.platform}</span>
              <span className="text-zinc-500 font-mono text-xs border border-zinc-800 px-2 py-1 rounded">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
