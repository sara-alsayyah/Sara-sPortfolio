import { motion } from "framer-motion";

const skills = [
  { name: "React", level: 80, focus: "Component-based development" },
  { name: "JavaScript", level: 85, focus: "Logic, ES6+, debugging" },
  { name: "HTML & CSS", level: 90, focus: "Semantic, responsive layouts" },
  { name: "Tailwind CSS", level: 80, focus: "Utility-first styling" },
  { name: "Git & GitHub", level: 75, focus: "Version control & collaboration" },
  { name: "UI / UX Basics", level: 70, focus: "Usability & clean interfaces" },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 max-w-5xl mx-auto">
      {/* Background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-white mb-12 tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Skills
      </motion.h2>

      {/* Skills list */}
      <div className="space-y-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-white font-semibold text-lg">
                {skill.name}
              </h3>
              <span className="text-sm text-indigo-400 font-medium">
                {skill.level}%
              </span>
            </div>

            {/* Focus */}
            <p className="text-gray-400 text-sm mb-3">
              {skill.focus}
            </p>

            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-pink-400"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
          </motion.div>
          
        ))}
      </div>
    </section>
  );
}
