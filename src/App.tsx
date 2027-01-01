import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExpertiseAndProcess } from './components/ExpertiseAndProcess';
import { CaseBriefsSection } from './components/CaseBriefsSection';
import { VolumeAndWorkflowSection } from './components/VolumeAndWorkflowSection';
import { RlhfShowcaseSection } from './components/RlhfShowcaseSection';
import { TranscriptionQaSection } from './components/TranscriptionQaSection';
import { WebResearchShowcaseSection } from './components/WebResearchShowcaseSection';
import { RetouchingShowcaseSection } from './components/RetouchingShowcaseSection';
import { ImageAnnotationShowcaseSection } from './components/ImageAnnotationShowcaseSection';
import { VideoAnnotationShowcaseSection } from './components/VideoAnnotationShowcaseSection';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { ResumeModal } from './components/ResumeModal';
import type { Locale } from './data/portfolioData';

export type ThemeMode = 'light' | 'dark';

function readInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('portfolio_theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function readInitialLang(): Locale {
  try {
    return localStorage.getItem('portfolio_lang') === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [lang, setLang] = useState<Locale>(readInitialLang);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  return (
    <div className="min-h-screen bg-white text-[#465b5f] transition-colors duration-200 dark:bg-[#07171a] dark:text-[#bdd2d4]">
      <Navbar
        lang={lang}
        theme={theme}
        onChangeLang={setLang}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />
      <main className="portfolio-print-main">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ExpertiseAndProcess lang={lang} />
        <VolumeAndWorkflowSection lang={lang} />
        <RlhfShowcaseSection lang={lang} />
        <TranscriptionQaSection lang={lang} />
        <WebResearchShowcaseSection lang={lang} />
        <RetouchingShowcaseSection lang={lang} />
        <ImageAnnotationShowcaseSection lang={lang} />
        <VideoAnnotationShowcaseSection lang={lang} />
        <CaseBriefsSection lang={lang} />
        <ExperienceAndCredentials lang={lang} />
      </main>
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        lang={lang}
      />
    </div>
  );
}
