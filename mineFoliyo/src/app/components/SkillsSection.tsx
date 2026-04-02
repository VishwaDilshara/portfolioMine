import { motion } from 'motion/react';
import { Code2, Database, Globe, Smartphone, Server, Palette } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    title: 'Frontend Development',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    icon: Server,
    title: 'Backend Development',
    skills: [
      { name: 'Node.js / Express', level: 88 },
      { name: 'Python / Django', level: 82 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    icon: Database,
    title: 'Database & Cloud',
    skills: [
      { name: 'PostgreSQL / MongoDB', level: 85 },
      { name: 'AWS / Azure', level: 80 },
      { name: 'Docker / K8s', level: 78 },
    ],
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    skills: [
      { name: 'React Native', level: 85 },
      { name: 'iOS / Android', level: 75 },
      { name: 'PWA', level: 88 },
    ],
  },
  {
    icon: Palette,
    title: 'Design Tools',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'Adobe XD', level: 82 },
      { name: 'UI/UX Design', level: 85 },
    ],
  },
  {
    icon: Globe,
    title: 'DevOps & Tools',
    skills: [
      { name: 'Git / GitHub', level: 95 },
      { name: 'CI/CD', level: 85 },
      { name: 'Testing (Jest)', level: 88 },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-32 px-6 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group backdrop-blur-sm bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 hover:border-purple-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-xl border border-purple-400/30">
                  <category.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-200">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                      <span className="text-cyan-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.1, duration: 1, ease: 'easeOut' }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full relative"
                      >
                        <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 rounded-full animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
