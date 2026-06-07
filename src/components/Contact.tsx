import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';
import { portfolioData } from '../data';

export function Contact() {
  return (
    <div className="pt-32 pb-24 min-h-[80vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Side text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Let's work together!</h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-12 max-w-md">
            I'm currently seeking new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex items-center gap-4 p-6 bg-zinc-900 border border-white/5 rounded-2xl w-fit">
            <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400">
               <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Email Me At</p>
              <a href={`mailto:${portfolioData.personal.email}`} className="text-white hover:text-teal-400 transition-colors font-medium">
                {portfolioData.personal.email}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">First Name</label>
                <input 
                  type="text" 
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Last Name</label>
                <input 
                  type="text" 
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500/50 transition-colors resize-none"
                placeholder="How can I help you?"
              />
            </div>

            <button className="w-full bg-teal-500 text-zinc-950 font-bold py-4 rounded-xl hover:bg-teal-400 transition-colors flex items-center justify-center gap-2">
              Send Message <Send className="w-4 h-4 ml-1" />
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
