import Header from "../components/Header";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import About from "../components/sections/About";
import Technologies from "../components/sections/Technologies";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import HireMe from "../components/sections/HireMe";
import Contact from "../components/sections/Contact";
import ProjectCard from "../components/ProjectCard";
import ParticlesOverlay from "../components/ParticlesOverlay";
import CinematicHero from "../components/sections/CinematicHero";

export default function Home() {
  return (
    <>
    <ParticlesOverlay/>
    <CinematicHero/>
    <Navbar/>
      <About />
      <Skills />
      <RoadMap/>
      <Technologies />
      <ProjectCard/>
      <Projects />
      <HireMe />
      <Contact />
      <Footer />
    </>
  );
}
