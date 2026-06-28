import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import ParticlesBg from './components/ParticlesBg';
import Navbar from './components/Navbar';
import Loader from './components/Loader';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Research from './components/Research';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import GitHubStats from './components/GitHubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Sync theme to HTML/Body classes
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  if (isLoading) {
    return <Loader finishLoading={() => setIsLoading(false)} />;
  }

  return (
    <>
      <CustomCursor />
      <ParticlesBg isDark={isDark} />
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      
      <main className="transition-colors duration-500 overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Certifications />
        <Achievements />
        <GitHubStats />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
