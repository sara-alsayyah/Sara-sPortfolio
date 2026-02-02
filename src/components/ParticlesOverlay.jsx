import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ParticlesOverlay() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const count = 40; // number of particles
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 5,
        color: ["#6366f1", "#f472b6", "#22d3ee"][Math.floor(Math.random() * 3)],
      });
    }
    setParticles(temp);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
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
            repeatType: "loop",
            duration: 12 + Math.random() * 8,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
