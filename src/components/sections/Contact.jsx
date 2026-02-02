import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiGmail, SiIcloud } from "react-icons/si";

export default function Contact() {
  const socials = [
    { icon: <FaInstagram />, url: "https://instagram.com/sara.alsayyah", name: "Instagram", color: "#E1306C" },
    { icon: <FaWhatsapp />, url: "https://wa.me/96181693002", name: "WhatsApp", color: "#25D366" },
    { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/sara-alsayyah-109864278/", name: "LinkedIn", color: "#0077B5" },
    { icon: <FaGithub />, url: "https://github.com/sara-alsayyah", name: "GitHub", color: "#fff" },
    { icon: <SiGmail />, url: "mailto:saraalsayyah2111978@gmail.com", name: "Gmail", color: "#D44638" },
    { icon: <SiIcloud />, url: "https://sara.alsayyah16@icloud.com", name: "iCloud", color: "#0A84FF" },
  ];

  return (
    <section id="contact" className="relative py-24 px-6 max-w-4xl mx-auto">
      {/* Background floating glow circles */}
      <div className="absolute -top-32 -left-32 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none animate-spin-slow"></div>
      <div className="absolute -bottom-32 -right-32 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-spin-slow"></div>

      {/* Card container */}
      <motion.div
        className="bg-[#0b0f19]/80 p-12 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-lg relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Heading */}
        <h2 className="text-4xl font-bold text-white mb-6 text-center tracking-tight">
          Contact Me
        </h2>


        {/* Orbiting Social Icons */}
        <div className="relative w-full h-64 flex justify-center items-center mb-8">
          {socials.map((social, i) => {
            const angle = (360 / socials.length) * i;
            const radius = 80;
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              <motion.a
                key={i}
                href={social.url}
                target="_blank"
                className="absolute text-3xl p-4 rounded-full shadow-md"
                style={{ color: social.color }}
                initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                animate={{ scale: 1, x, y, opacity: 1 }}
                whileHover={{ scale: 1.5, rotate: [0, 15, -15, 0], filter: "drop-shadow(0 0 10px rgba(255,255,255,0.7))" }}
                transition={{ duration: 0.8, delay: i * 0.15, type: "spring", stiffness: 120 }}
              >
                {social.icon}
              </motion.a>
            );
          })}
        </div>


        {/* Subtle background particle glow */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, idx) => (
            <motion.div
              key={idx}
              className="absolute w-2 h-2 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: ["#6366f1", "#f472b6", "#22d3ee"][Math.floor(Math.random() * 3)],
              }}
              animate={{ y: ["0%", "100%"] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 15 + Math.random() * 10,
                delay: Math.random() * 5,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
