import { motion } from "framer-motion";

const roadmap = [
  {
    title: "Frontend Foundations",
    status: "Completed",
    description:
      "Built a strong foundation in HTML, CSS, JavaScript, React, and responsive design with a focus on clean UI and usability.",
  },
  {
    title: "Full Stack Development",
    status: "In Progress",
    description:
      "Currently training to become a full stack web developer, expanding into backend technologies, databases, APIs, and authentication.",
  },
  {
    title: "Cybersecurity Path",
    status: "Future Goal",
    description:
      "A long-term goal to transition into cybersecurity, focusing on secure systems, ethical hacking, and protecting digital assets.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-32 px-6 max-w-5xl mx-auto">

      {/* 🔻 */}
      <div className="flex justify-center mb-16">
        <motion.div
          className="w-20 h-20"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
            background: "linear-gradient(135deg, #ef4444, #991b1b)",
            boxShadow: "0 0 40px rgba(239,68,68,0.7)",
          }}
          initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
          whileInView={{ rotate: 360, scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.8, ease: "easeInOut" }}
        />
      </div>

      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16">
        My RoadMap
      </h2>

      {/* Timeline */}
      <div className="relative pl-10">
        {/* Animated flowing “water line” */}
        <div className="absolute left-3 top-0 w-1 h-full rounded-full overflow-hidden">
          <div
            className="w-full h-full bg-gradient-to-b from-indigo-500 via-cyan-400 to-pink-500 bg-[length:100%_200%] animate-flowing-gradient rounded-full"
            style={{ backgroundSize: "100% 200%" }}
          ></div>
        </div>

        <div className="space-y-12 relative z-10">
          {roadmap.map((item, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Dot with glow */}
              <div
                className={`absolute -left-[14px] top-1 w-4 h-4 rounded-full ${
                  item.status === "In Progress"
                    ? "bg-indigo-400 shadow-lg shadow-indigo-400/70 animate-glow-dot"
                    : item.status === "Completed"
                    ? "bg-green-400 shadow-lg shadow-green-400/50 animate-glow-dot"
                    : "bg-white/30"
                }`}
              ></div>

              {/* Card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white text-xl font-semibold">
                    {item.title}
                  </h3>
                  <span
                    className={`text-sm font-medium ${
                      item.status === "Completed"
                        ? "text-green-400"
                        : item.status === "In Progress"
                        ? "text-indigo-400"
                        : "text-gray-400"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Magical CSS */}
      <style jsx>{`
        @keyframes flowing-gradient {
          0% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 0% 100%;
          }
          100% {
            background-position: 0% 0%;
          }
        }
        .animate-flowing-gradient {
          animation: flowing-gradient 3s linear infinite;
        }

        @keyframes glow-dot {
          0%, 100% {
            box-shadow: 0 0 10px rgba(99,102,241,0.5);
          }
          50% {
            box-shadow: 0 0 20px rgba(99,102,241,1);
          }
        }
        .animate-glow-dot {
          animation: glow-dot 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
