import { useState, useEffect } from 'react';
import AboutSection from './components/AboutSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import GamingLoadingSection from './components/GamingLoadingSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(
              'opacity-0',
              'translate-y-20'
            );
          }
        });
      },
      { threshold: 0.15 }
    );

    const sections = document.querySelectorAll('.scroll-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isLoading]);

  const handleLoadingComplete = () => setIsLoading(false);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={isDarkMode ? 'dark' : 'light'}>
      {isLoading ? (
        <GamingLoadingSection onLoadingComplete={handleLoadingComplete} />
      ) : (
        <>
          <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <HeroSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <AboutSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <EducationSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <SkillsSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <ProjectsSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <CertificatesSection isDarkMode={isDarkMode} />
          </div>

          <div className="scroll-section opacity-0 translate-y-20 transition-all duration-1000">
            <ContactSection isDarkMode={isDarkMode} />
          </div>

          <Footer isDarkMode={isDarkMode} />
        </>
      )}
    </div>
  );
}

export default App;
