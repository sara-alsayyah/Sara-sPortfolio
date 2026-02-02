import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Technology from "./components/sections/Technologies";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Skills from "./components/sections/Skills";
import ProjectCard from "./components/ProjectCard";
import Projects from "./components/sections/Projects";
import Footer from "./components/Footer";
import ParticlesOverlay from "./components/ParticlesOverlay";
import CinematicHero from "./components/sections/CinematicHero";
import HireMe from "./components/sections/HireMe";
import Roadmap from "./components/sections/RoadMap";

import EducationCertifications from "./components/sections/EducationCertifications";
function App() {
  return (
    <>
    <ParticlesOverlay/>
    <Header/>
      <Navbar />
      <CinematicHero />
      <About/>
      <EducationCertifications/>
      <Skills/>
      <Roadmap/>
      <Technology />
      <ProjectCard/>
      <Projects/>
      <HireMe/>
      <Contact/>  
      <Footer/>
      
    </>
  );
}

export default App;
// Scroll smoothly to sections
const handleScroll = (id) => {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth" });
};
