import { motion } from 'motion/react';
import { Code2, Zap, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import myPhoto from '../image/myphoto.png';

const highlights = [
  {
    icon: Code2,
    title: '2+ Years Experience',
    description: 'Building scalable and high-quality web applications',
  },
  {
    icon: Zap,
    title: 'Performance Driven',
    description: 'Focused on speed, optimization, and efficiency',
  },
  {
    icon: Globe,
    title: 'Real-World Projects',
    description: 'Delivered solutions for real users and business needs',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden backdrop-blur-sm bg-slate-900/30 border border-slate-700/50 p-2">
              <ImageWithFallback
  src={myPhoto}
  alt="Profile"
  className="w-full aspect-square object-cover rounded-xl"
/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent rounded-xl" />
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              I'm a Software Engineer with 2+ years of experience developing scalable web applications.
I work across the full stack, leveraging diverse technologies to build efficient, high-quality solutions.
I’m passionate about clean architecture, maintainable code, and delivering exceptional user experiences.
            </p>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Beyond coding, I actively explore emerging technologies, contribute to open-source, and share knowledge through writing and mentoring.
            </p>

            <div className="grid sm:grid-cols-3 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="backdrop-blur-sm bg-slate-900/30 border border-slate-700/50 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                >
                  <item.icon className="w-8 h-8 text-cyan-400 mb-3" />
                  <h3 className="text-slate-200 font-semibold mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
