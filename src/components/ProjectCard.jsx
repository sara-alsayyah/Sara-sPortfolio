import { motion } from "framer-motion";

export default function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <motion.div
      className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 flex flex-col justify-between shadow-xl border border-white/10 hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 cursor-pointer"
      whileHover={{ rotateX: 5, rotateY: 5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>
        <p className="text-indigo-400 font-medium text-sm">{tech}</p>
      </div>

      <div className="mt-6 flex gap-4">
        <a
          href={github}
          target="_blank"
          className="text-indigo-400 hover:text-indigo-200 hover:scale-110 transition-all duration-300 font-medium"
        >
          GitHub
        </a>
        {demo && (
          <a
            href={demo}
            target="_blank"
            className="text-green-400 hover:text-green-300 hover:scale-110 transition-all duration-300 font-medium"
          >
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
