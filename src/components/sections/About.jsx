import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Globe, TrendingUp } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Rocket size={28} />,
      title: "Full Stack Journey",
      desc: "Actively training to become a professional Full Stack Web Developer."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Cybersecurity Vision",
      desc: "Aspiring to specialize in cybersecurity and digital protection."
    },
    {
      icon: <Globe size={28} />,
      title: "Global Mindset",
      desc: "Driven to contribute to impactful and innovative projects worldwide."
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Limitless Growth",
      desc: "My ambitions go beyond boundaries — the sky is not the limit, بإذن الله."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto relative">
      {/* Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

      {/* Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-white mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>

      {/* Text */}
      <motion.p
        className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        I am currently building my expertise as a <span className="text-indigo-400 font-semibold">Full Stack Web Developer</span>, 
        with a strong ambition to pursue <span className="text-indigo-400 font-semibold">Cybersecurity</span> in the future. 
        I approach technology with discipline, curiosity, and purpose, always striving to exceed expectations and grow beyond limits.
      </motion.p>

      {/* Icons grid */}
      <motion.div
        className="grid sm:grid-cols-2 gap-6 mt-14"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        {highlights.map((item, i) => (
          <div
            key={i}
            className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:border-indigo-400/40 transition-all"
          >
            <div className="text-indigo-400">{item.icon}</div>
            <div>
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
