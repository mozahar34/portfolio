import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PORTFOLIO_PROFILE, UI_COPY, type Locale } from '../data/portfolioData';
import type { ThemeMode } from '../App';

interface NavbarProps {
  lang: Locale;
  theme: ThemeMode;
  onChangeLang: (lang: Locale) => void;
  onToggleTheme: () => void;
}

const SECTION_IDS = [
  'about',
  'skills',
  'volume',
  'evaluation',
  'experience',
  'certifications',
] as const;

export function Navbar({
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
}: NavbarProps) {
  const copy = UI_COPY[lang];
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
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
    { id: 'volume', label: lang === 'bn' ? 'দক্ষতা' : 'Metrics' },
    { id: 'evaluation', label: copy.navSample },
    { id: 'experience', label: copy.navExperience },
    { id: 'certifications', label: copy.navCertifications },
  ];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#e4eff0] bg-white/98 backdrop-blur-md transition-colors dark:border-[#1c4148] dark:bg-[#07171a]/95">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:gap-6 sm:px-8 lg:px-12 xl:px-14">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#0c2b2f] font-display text-[13px] font-bold tracking-tight text-white dark:bg-[#0e747a]">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <span className="font-sans text-[15.5px] font-extrabold tracking-[-0.025em] text-[#0c2b2f] dark:text-[#f0f9f9]">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-[13.5px] font-medium text-[#0e747a] dark:text-[#7fd5da] lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#0c2226] dark:hover:text-white ${
                  isActive
                    ? 'font-bold text-[#0c2226] dark:text-white'
                    : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#0e747a] dark:bg-[#3fb8bf]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="hidden items-center rounded-[4px] border border-[#d5e6e8] bg-[#f4fafa] p-0.5 sm:inline-flex dark:border-[#1c4148] dark:bg-[#0b2125]"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[28px] cursor-pointer whitespace-nowrap rounded-[3px] px-2.5 text-[11px] font-bold transition-colors ${
                lang === 'en'
                  ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                  : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`min-h-[28px] cursor-pointer whitespace-nowrap rounded-[3px] px-2.5 text-[11px] font-bold transition-colors ${
                lang === 'bn'
                  ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                  : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
              }`}
            >
              বাং
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
            className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[4px] border border-[#d5e6e8] bg-[#f4fafa] text-[#0e747a] transition-colors hover:border-[#0e747a] dark:border-[#1c4148] dark:bg-[#0b2125] dark:text-[#56cbd2]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-[4px] bg-[#0e747a] px-5 py-2 text-[11.5px] font-bold tracking-[0.08em] text-white uppercase transition-colors duration-150 hover:bg-[#0b5b60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:bg-[#198f96] dark:hover:bg-[#23a3aa]"
          >
            {copy.navContact}
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left bg-[#0e747a] transition-transform duration-75 ease-out dark:bg-[#3fb8bf]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
