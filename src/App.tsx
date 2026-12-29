import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Background from "./components/Background";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import About from "./components/About";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
export default function App() {
  return (
    <main id="main">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Background />
      <Contact />
      <Footer />
      {/*+*/}
    </main>
  );
}
