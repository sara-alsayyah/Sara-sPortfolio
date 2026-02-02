import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import profile from "../../assets/profile.jpg";

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function CinematicHero() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const navItems = ["Home", "About", "Skills", "RoadMap", "Technologies", "Projects", "HireMe", "Contact"];

  useEffect(() => {
    const handleScrollEvent = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScrollEvent);

    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      navItems.forEach((item) => {
        const el = document.getElementById(item.toLowerCase());
        if (el && scrollPos >= el.offsetTop) setActive(item);
      });
    };
    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", handleScrollEvent);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const count = 50;
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 3 + 2,
        delay: Math.random() * 5,
        color: ["#ef4444", "#6366f1", "#f472b6"][Math.floor(Math.random() * 3)],
      });
    }
    setParticles(temp);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur transition-all duration-300 ${
          scrolled
            ? "bg-[#0b0f19]/90 border-b border-red-500/30 shadow-lg"
            : "bg-[#0b0f19]/60"
        }`}
      >
        {/* subtle red shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1
            className="text-2xl font-bold text-white cursor-pointer"
            whileHover={{ scale: 1.1, color: "#ef4444" }}
            onClick={() => scrollToSection("home")}
          >
            Sara's<span className="text-red-400">Portfolio</span>
          </motion.h1>

          <ul className="flex gap-6 md:gap-8 text-gray-300">
            {navItems.map((item) => (
              <li
                key={item}
                className="relative cursor-pointer hover:text-red-400 transition-all duration-300"
                onClick={() => scrollToSection(item.toLowerCase())}
              >
                <motion.span
                  className={`font-medium ${active === item ? "text-red-400" : ""}`}
                  whileHover={{ scale: 1.1 }}
                >
                  {item}
                </motion.span>

                <motion.div
                  className="absolute left-0 bottom-0 h-0.5 bg-red-400 rounded-full"
                  layoutId="underline"
                  animate={{ width: active === item ? "100%" : "0%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative flex-1 flex items-center justify-center px-6 pt-32 overflow-hidden bg-gradient-to-b from-[#0b0f19] to-[#0e1428]">
        {/* Glow Walls */}
        <motion.div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-red-500/20 blur-3xl rounded-full pointer-events-none"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-indigo-500/20 blur-3xl rounded-full pointer-events-none"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        {/* Particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              top: `${p.top}%`,
              left: `${p.left}%`,
              backgroundColor: p.color,
              opacity: 0.7,
            }}
            animate={{ y: ["0%", "100%"] }}
            transition={{
              repeat: Infinity,
              duration: 12 + Math.random() * 8,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}

        {/* Content */}
        <div className="max-w-5xl grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Text */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Sara <span className="text-red-400">alsayyah</span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl mb-6">
              Frontend Developer · Full-Stack in Training
            </p>

            <div className="flex gap-4 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(239,68,68,0.9)" }}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-lg transition-all duration-300"
                onClick={() => scrollToSection("projects")}
              >
                View Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(239,68,68,0.5)" }}
                className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-all duration-300"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
              </motion.button>
            </div>
          </motion.div>

          {/* Triangle Signature */}
          <motion.div
            className="relative w-80 h-80 mx-auto flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4 }}
          >
            {/* Red Aura */}
            <motion.div
              className="absolute w-72 h-72 blur-3xl opacity-80"
              style={{
                clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                background:
                  "linear-gradient(135deg, rgba(239,68,68,0.65), rgba(153,27,27,0.65))",
              }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            {/* Image */}
            <motion.div
              className="relative w-72 h-72 overflow-hidden"
              style={{
                clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                border: "4px solid rgba(239,68,68,0.9)",
                boxShadow: "0 0 80px rgba(239,68,68,0.65)",
              }}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <img src={profile} alt="Sara Alsayyah" className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
