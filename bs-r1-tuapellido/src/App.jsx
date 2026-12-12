import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import ProjectCard from "./components/ProjectCard";
import Footer from "./components/Footer";
import { projects } from "./data/projects";
import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <section id="proyectos" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Proyectos</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div key={project.title} className="col-12 col-md-6 col-lg-4">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-bs-theme",
      darkMode ? "dark" : "light",
    );
  }, [darkMode]);
}
export default App;
