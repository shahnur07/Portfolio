import { useEffect, useMemo, useState } from 'react';
import { About } from './components/About.jsx';
import { BackToTop } from './components/BackToTop.jsx';
import { Contact } from './components/Contact.jsx';
import { DeveloperBackground } from './components/DeveloperBackground.jsx';
import { Footer } from './components/Footer.jsx';
import { Hero } from './components/Hero.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Projects } from './components/Projects.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { navItems, projectsData, skillsData } from './data/portfolioData.js';
import { useScrollState } from './hooks/useScrollState.js';
import { fetchPortfolioContent } from './services/portfolioService.js';

export default function App() {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const { activeSection, scrollProgress, isScrolled, showBackToTop } =
    useScrollState(sectionIds);

  const [portfolioContent, setPortfolioContent] = useState({
    skills: skillsData,
    projects: projectsData,
  });

  useEffect(() => {
    let isMounted = true;

    fetchPortfolioContent().then((data) => {
      if (!isMounted) return;
      setPortfolioContent({
        skills: data.skills,
        projects: data.projects,
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="app-shell">
      <DeveloperBackground />

      <ScrollProgress progress={scrollProgress} />
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />

      <main className="relative z-10">
        <Hero />
        <About skills={portfolioContent.skills} />
        <Projects projects={portfolioContent.projects} />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <BackToTop visible={showBackToTop} />
    </div>
  );
}