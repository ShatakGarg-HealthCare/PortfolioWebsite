import { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData.js';
import { getActiveSectionId } from './utils/portfolioUtils.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Achievements from './components/Achievements.jsx';
import Interests from './components/Interests.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const THEME_STORAGE_KEY = 'shatak-portfolio-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage restriction errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restriction errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);

    const handleScroll = () => {
      const positions = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.offsetTop };
        })
        .filter(Boolean);

      const nextActive = getActiveSectionId(positions, window.scrollY, 150);
      setActiveSection(nextActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-text-on-fill)]"
      >
        Skip to main content
      </a>

      <Navbar
        fullName={portfolioData.personal.fullName}
        navigation={portfolioData.navigation}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" className="flex-1">
        <Hero personal={portfolioData.personal} hero={portfolioData.hero} />
        <About about={portfolioData.about} />
        <Education education={portfolioData.education} />
        <Experience experience={portfolioData.experience} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Projects projects={portfolioData.projects} />
        <Certifications certifications={portfolioData.certifications} />
        <Achievements achievements={portfolioData.achievements} />
        <Interests interests={portfolioData.interests} />
        <Resume personal={portfolioData.personal} />
        <Contact personal={portfolioData.personal} />
      </main>

      <Footer
        personal={portfolioData.personal}
        navigation={portfolioData.navigation}
      />
    </div>
  );
}
