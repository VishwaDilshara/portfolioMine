import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: ' Software Engineer',
    company: 'DiproIt Solutions',
    period: '2023 August - Present',
    description: 'Leading a team of developers in building scalable web applications. Implemented microservices architecture and improved system performance by 40%.',
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'DiproIt Solutions',
    period: '2023 August - 2024 June',
    description: 'Developed and maintained multiple client projects using React, Node.js, and PostgreSQL. Collaborated with designers to create intuitive user interfaces.',
  },
  {
    type: 'education',
    title: 'BSc (Hons) in Information Technology Specialising in Information Technology',
    company: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: '2021 - 2025',
    description: 'Specialising in Information Technology',
  },
  {
    type: 'education',
    title: 'Dharmapala Vidyalaya Pannipitiya',
    period: '2006 - 2020',
    description: 'E.G.C. Ordinary Level| E.G.C. Advanced Level',
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 px-6 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-5 top-2 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-4 border-slate-950 flex items-center justify-center">
                  {exp.type === 'work' ? (
                    <Briefcase className="w-3 h-3 text-white" />
                  ) : (
                    <GraduationCap className="w-3 h-3 text-white" />
                  )}
                </div>

                <div className="group backdrop-blur-sm bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold text-slate-200 group-hover:text-purple-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <span className="px-3 py-1 text-sm font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-purple-400 font-medium mb-3">{exp.company}</p>
                  <p className="text-slate-400 leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
