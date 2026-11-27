import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: (mode?: 'light' | 'dark') => void;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ theme, onToggleTheme, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#05080D]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <span>
            © {year} {PROFILE.name}
          </span>
          <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
            ·
          </span>
          <span>{PROFILE.major}</span>
          <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label="Navigasi Footer"
            className="flex items-center gap-6 text-xs text-slate-600 dark:text-slate-400"
          >
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="transition-colors hover:text-sky-700 dark:hover:text-cyan-400 whitespace-nowrap"
            >
              Tentang
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('skills');
              }}
              className="transition-colors hover:text-sky-700 dark:hover:text-cyan-400 whitespace-nowrap"
            >
              Keahlian
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="transition-colors hover:text-sky-700 dark:hover:text-cyan-400 whitespace-nowrap"
            >
              Proyek
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="transition-colors hover:text-sky-700 dark:hover:text-cyan-400 whitespace-nowrap"
            >
              Kontak
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onToggleTheme()}
            aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F7FB] px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600/40 hover:text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 cursor-pointer"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gelap</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Terang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
