import { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE, UI_COPY, type Locale } from '../data/portfolioData';

interface NavbarProps {
  lang: Locale;
}

const SECTION_IDS = [
  'about',
  'skills',
  'evaluation',
  'guides',
  'experience',
  'certifications',
] as const;

export function Navbar({ lang }: NavbarProps) {
  const copy = UI_COPY[lang];
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(nextProgress);

      const probe = scrollTop + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const navItems: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
    { id: 'about', label: copy.navAbout },
    { id: 'skills', label: copy.navSkills },
    { id: 'evaluation', label: copy.navSample },
    { id: 'guides', label: copy.navGuides },
    { id: 'experience', label: copy.navExperience },
    { id: 'certifications', label: copy.navCertifications },
  ];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#07111f]/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8 lg:px-12 xl:px-14">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap rounded text-[17px] font-bold tracking-tight text-[#0b1f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:text-slate-100 sm:text-[18px]"
        >
          {PORTFOLIO_PROFILE.name}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-[15px] font-medium text-slate-600 dark:text-slate-300 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#0b1f3a] hover:underline dark:hover:text-white ${
                  isActive
                    ? 'font-semibold text-[#1d4ed8] underline dark:text-blue-400'
                    : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-md bg-[#0b1f3a] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {copy.navContact}
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left bg-[#1d4ed8] transition-transform duration-75 ease-out dark:bg-blue-500"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
