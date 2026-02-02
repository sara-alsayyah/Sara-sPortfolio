import { motion } from "framer-motion";

export default function EducationCertifications() {
  return (
    <section
      id="education"
      className="relative py-28 px-6 bg-gradient-to-b from-[#0e1428] to-[#0b0f19] overflow-hidden"
    >
      {/* Floating Aura */}
      <motion.div
        className="absolute top-32 right-10 hidden md:block w-32 h-32 
                   bg-gradient-to-tr from-indigo-500/30 via-pink-500/30 to-cyan-400/30 
                   rounded-full blur-3xl"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Education & <span className="text-indigo-400">Certifications</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Education */}
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 
                       shadow-lg hover:shadow-[0_0_40px_rgba(124,124,255,0.3)] 
                       transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-indigo-400 mb-4">
              🎓 Education
            </h3>
            <p className="text-white text-lg font-medium">
              Bachelor of Science in Computer Science
            </p>
            <p className="text-gray-400 mt-1">
              Beirut Arab University
            </p>
            <p className="text-gray-500 mt-2">
              Graduation Year: <span className="text-gray-300">2024</span>
            </p>
          </motion.div>

          {/* Certifications */}
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 
                       shadow-lg hover:shadow-[0_0_40px_rgba(244,114,182,0.3)] 
                       transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-4">
              🛡️ Certifications
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li>• IT Essentials</li>
              <li>• Introduction to Cybersecurity</li>
              <li>• Cybersecurity Level 1</li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
