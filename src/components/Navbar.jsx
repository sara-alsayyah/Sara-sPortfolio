import { useState, useEffect } from "react";

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = ["Home", "About", "Skills","RoadMap","Technologies", "Projects", "HireMe", "Contact"];

  // Scroll to section smoothly
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id.charAt(0).toUpperCase() + id.slice(1));
  };

  // Handle navbar background on scroll and active section detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (let id of navItems.map(i => i.toLowerCase())) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          setActive(id.charAt(0).toUpperCase() + id.slice(1));
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur transition-all duration-300 ${
        scrolled ? "bg-[#0b0f19]/90 border-b border-white/20 shadow-lg" : "bg-[#0b0f19]/60"
      }`}
    >
      
    </nav>
  );
}
