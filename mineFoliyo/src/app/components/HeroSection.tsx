import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Wishwa Dilshara
          </h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8"
          >
            <p className="text-2xl md:text-4xl text-slate-300 mb-4">
              Software Engineer
            </p>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
              Crafting elegant solutions to complex problems. 
              Passionate about building scalable applications and delivering exceptional user experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(147,197,253,0.5)] hover:scale-105">
              <span className="relative z-10 flex items-center gap-2 text-white font-semibold">
                Hire Me
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button className="group px-8 py-4 border-2 border-cyan-400/50 rounded-full backdrop-blur-sm bg-slate-900/30 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105">
              <span className="flex items-center gap-2 text-cyan-400 font-semibold">
                View Projects
                <Download className="w-5 h-5 transition-transform group-hover:translate-y-1" />
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </section>
  );
}
