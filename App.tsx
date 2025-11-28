import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { PageType } from './types';

function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState<PageType>('home');
  const [isDark, setIsDark] = useState(true);

  // Ref for the scrollable container to manage scroll position
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check local storage or preference
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setIsDark(storedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Scroll to top whenever activePage changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [activePage]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home key="home" setPage={setActivePage} />;
      case 'about':
        return <About key="about" />;
      case 'skills':
        return <Skills key="skills" />;
      case 'projects':
        return <Projects key="projects" />;
      case 'contact':
        return <Contact key="contact" />;
      default:
        return <Home key="home" setPage={setActivePage} />;
    }
  };

  return (
    <div className={`h-[100dvh] w-screen font-sans transition-colors duration-500 overflow-hidden ${isDark ? 'bg-black text-white' : 'bg-slate-100 text-slate-900'}`}>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="fixed inset-0 p-0 md:p-4 lg:p-6 flex flex-col h-full w-full">
          {/* Main Card Container */}
          <div className="relative w-full h-full bg-white dark:bg-[#0a0a0a] md:rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border border-slate-200 dark:border-white/5 transition-all duration-500">

            {/* Unified Floating Header Container - Desktop */}
            <div className="hidden md:flex absolute top-8 left-0 right-0 z-50 justify-center items-center gap-4 w-full px-4 pointer-events-none">
              {/* Navbar (Page Links) */}
              <Navbar activePage={activePage} setPage={setActivePage} />

              {/* Sidebar (Utilities: Theme + Socials) */}
              <Sidebar
                isDark={isDark}
                toggleTheme={toggleTheme}
                activePage={activePage}
                setPage={setActivePage}
              />
            </div>

            {/* Mobile Header (Logo + Controls) */}
            <div className="md:hidden absolute top-0 left-0 right-0 z-50 flex justify-between items-center p-6 w-full pointer-events-none">
              <span className="text-xl font-display font-bold text-slate-900 dark:text-white pointer-events-auto">SA.</span>
              <Sidebar
                isDark={isDark}
                toggleTheme={toggleTheme}
                activePage={activePage}
                setPage={setActivePage}
              />
            </div>

            {/* Content Scroll Area */}
            <div
              ref={scrollContainerRef}
              id="main-scroll-container"
              className="flex-1 w-full overflow-x-hidden overflow-y-auto custom-scrollbar"
            >
              <div className="flex flex-col min-h-full">
                <main className="flex-grow w-full">
                  <AnimatePresence mode="wait">
                    {renderPage()}
                  </AnimatePresence>
                </main>

                {/* Footer is now always visible at the bottom of the content flow */}
                <Footer />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;