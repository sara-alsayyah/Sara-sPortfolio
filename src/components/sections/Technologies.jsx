import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa"; 
import { SiTailwindcss, SiGithub } from "react-icons/si";
import { motion } from "framer-motion";

export default function Technologies() {
  const techs = [
    {
      icon: <FaHtml5 />,
      name: "HTML5",
      color: "#E44D26",
      link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      desc: "Structure and semantics for the web",
    },
    {
      icon: <FaCss3Alt />,
      name: "CSS3",
      color: "#1572B6",
      link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      desc: "Styling, layouts, and responsive design",
    },
    {
      icon: <FaJs />,
      name: "JavaScript",
      color: "#F7DF1E",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      desc: "Dynamic behavior and interactivity",
    },
    {
      icon: <FaReact />,
      name: "React",
      color: "#61DAFB",
      link: "https://react.dev/",
      desc: "Component-based UI development",
    },
    {
      icon: <SiTailwindcss />,
      name: "Tailwind CSS",
      color: "#38B2AC",
      link: "https://tailwindcss.com/docs",
      desc: "Utility-first styling framework",
    },
    {
      icon: <FaGitAlt />,
      name: "Git",
      color: "#F05032",
      link: "https://git-scm.com/doc",
      desc: "Version control system",
    },
    {
      icon: <SiGithub />,
      name: "GitHub",
      color: "#181717",
      link: "https://lab.github.com/",
      desc: "Collaboration & repository hosting",
    },
  ];

  return (
    <section id="technologies" className="relative py-24 px-6">
      {/* Background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16 tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Technologies & Tools
      </motion.h2>

      {/* Tech Grid */}
      <motion.div
        className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        {techs.map((tech, index) => (
          <motion.a
            key={index}
            href={tech.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900/70 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center gap-3 shadow-lg hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 cursor-pointer border border-white/10"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            {/* Icon with floating animation */}
            <motion.div
              className="text-5xl"
              style={{ color: tech.color }}
              animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              {tech.icon}
            </motion.div>

            {/* Tech Name */}
            <p className="text-gray-300 font-medium text-lg">{tech.name}</p>

            {/* Short description */}
            <p className="text-gray-400 text-sm text-center">{tech.desc}</p>

            {/* Glowing skill bar */}
            <div className="w-2/3 h-1 bg-gradient-to-r from-indigo-500 via-pink-500 to-indigo-400 rounded-full mt-2 animate-pulse"></div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
