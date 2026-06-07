import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../data';

type Tab = 'skills' | 'education' | 'achievements';

export function Highlights() {
  const [activeTab, setActiveTab] = useState<Tab>('skills');

  return (
    <div className="pt-32 pb-24 min-h-[80vh]">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* Sidebar Nav */}
        <div className="md:w-64 shrink-0 flex flex-col space-y-2">
          {(['skills', 'education', 'achievements'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-left px-6 py-4 rounded-xl font-medium tracking-wide transition-all ${
                activeTab === tab 
                  ? 'bg-teal-500 text-zinc-950' 
                  : 'bg-zinc-900/50 text-white hover:bg-zinc-800 border border-transparent hover:border-white/5'
              }`}
            >
              <span className="capitalize">{tab}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'skills' && (
                <div className="grid gap-8">
                  {portfolioData.skills.map((skillGroup, idx) => (
                    <div key={idx}>
                      <h4 className="text-zinc-500 font-mono mb-4 text-sm">{skillGroup.category}</h4>
                      <div className="flex flex-wrap gap-3">
                        {skillGroup.items.map((skill, sIdx) => (
                          <div key={sIdx} className="px-5 py-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-300 font-medium hover:border-teal-400/50 hover:text-teal-400 transition-colors flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-teal-500/50" />
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-6">
                  {portfolioData.education.map((edu, idx) => (
                    <div key={idx} className="p-8 bg-zinc-900/50 border border-white/5 rounded-2xl relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-teal-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                      
                      <div className="flex flex-col md:flex-row justify-between mb-4 gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                          <p className="text-teal-400 ">{edu.major}</p>
                        </div>
                        <div className="text-zinc-500 font-mono text-sm self-start whitespace-nowrap bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
                          {edu.date}
                        </div>
                      </div>
                      
                      <p className="text-zinc-400 mb-2">{edu.school}</p>
                      {edu.focus && (
                        <div className="inline-block px-3 py-1 bg-zinc-800 text-zinc-300 text-xs font-mono rounded mt-2">
                          Focus: {edu.focus}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-2xl flex flex-col justify-center min-h-[200px]">
                      <h3 className="text-4xl font-bold text-teal-400 mb-2">{portfolioData.personal.stats[1].value}</h3>
                      <p className="text-white font-medium mb-1">Professional Certifications</p>
                      <p className="text-zinc-500 text-sm">Including Google, AWS, and specialized platforms.</p>
                   </div>
                   <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-2xl flex flex-col justify-center min-h-[200px]">
                      <h3 className="text-4xl font-bold text-teal-400 mb-2">{portfolioData.personal.stats[0].value}</h3>
                      <p className="text-white font-medium mb-1">Academic CGPA</p>
                      <p className="text-zinc-500 text-sm">Maintained high academic standing while pursuing projects.</p>
                   </div>
                   <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-2xl flex flex-col justify-center min-h-[200px] md:col-span-2">
                      <h3 className="text-2xl font-bold text-white mb-2">Hackathon Contributions</h3>
                      <p className="text-zinc-400">Volunteered and contributed to the success of regional hackathons like "Build with Tree", demonstrating strong community engagement in the tech space.</p>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
