import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import FeaturedProjects from "./sections/FeaturedProjects";
import AdditionalProjects from "./sections/AdditionalProjects";
import Services from "./sections/Services";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <AdditionalProjects />
        <Services />
        <Education />

        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
