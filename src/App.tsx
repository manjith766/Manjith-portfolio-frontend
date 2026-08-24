import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { SiteDataProvider } from './hooks/useSiteData';
import { api } from './lib/api';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Architecture from './components/Architecture';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Fire-and-forget page-visit tracking (see AnalyticsController on the
    // backend). Failures here should never affect the visitor's experience.
    api.trackVisit(window.location.pathname, document.referrer || undefined).catch(() => {});
  }, []);

  return (
    <ThemeProvider>
      <SiteDataProvider>
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Projects />
          <Architecture />
          <Experience />
          <Testimonials />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </SiteDataProvider>
    </ThemeProvider>
  );
}
