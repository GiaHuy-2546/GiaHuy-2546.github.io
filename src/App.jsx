import { useEffect, useMemo, useState } from 'react';
import { UI_COPY } from './data/portfolioData';
import { useScrollTracking } from './hooks/useScrollTracking';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

const SECTION_IDS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];

export default function App() {
  const [lang, setLang] = useState('en');
  const copy = useMemo(() => UI_COPY[lang], [lang]);
  const { progress, activeId } = useScrollTracking(SECTION_IDS);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        copy={copy}
        lang={lang}
        setLang={setLang}
        activeId={activeId}
        progress={progress}
      />

      <main>
        <Hero copy={copy} />
        <AboutSection copy={copy} />
        <GallerySection copy={copy} lang={lang} />
        <ExperienceSection copy={copy} />
        <ProjectsSection copy={copy} lang={lang} />
        <SkillsSection copy={copy} />
        <EducationSection copy={copy} lang={lang} />
        <ContactSection copy={copy} />
      </main>
    </div>
  );
}
