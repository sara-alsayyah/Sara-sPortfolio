import ProjectCard from "../ProjectCard";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Personal Portfolio",
      description: "A responsive personal portfolio website built with React to showcase projects and skills.",
      tech: "React, Tailwind CSS",
      github: "https://github.com/your-username/portfolio",
    },
    {
      title: "Todo App",
      description: "A simple task management application using React hooks.",
      tech: "React, JavaScript",
      github: "https://github.com/your-username/todo-app",
    },
    {
      title: "Landing Page",
      description: "A modern responsive landing page design.",
      tech: "HTML, CSS, JavaScript",
      github: "https://github.com/your-username/landing-page",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-[#0b0f19] to-[#0e1428] relative">
      {/* Background glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16 tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Projects
      </motion.h2>

      <motion.div
        className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </motion.div>
    </section>
  );
}
