import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function HireMe() {
  const points = [
    "Strong foundation in modern frontend development",
    "Clean, maintainable, and readable code",
    "Fast learner with real project experience",
    "Excellent communication and teamwork mindset",
    "Highly reliable and detail-oriented",
  ];

  return (
    <section
      id="hireme"
      className="py-24 px-6 bg-gradient-to-br from-[#0b0f19] to-[#0e1428] relative overflow-hidden"
    >
      {/* Subtle floating glow */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-spin-slow pointer-events-none"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-spin-slow pointer-events-none"
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center tracking-tight">
          Why Companies Should Hire Me
        </h2>

        <ul className="space-y-6">
          {points.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-300"
            >
              <CheckCircle className="text-indigo-400 w-6 h-6 flex-shrink-0" />
              <p className="text-lg md:text-xl">{item}</p>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            className="inline-block px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-lg font-semibold transition-all duration-300"
          >
            Let’s Talk!
          </motion.a>
        </div>
      </div>
    </section>
  );
}
