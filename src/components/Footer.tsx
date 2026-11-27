import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#07090C]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div className="text-xs text-slate-400">
          <span>© {year} {PROFILE.name}</span>
          <span aria-hidden="true" className="mx-2 text-slate-600">
            ·
          </span>
          <span>{PROFILE.major}</span>
          <span aria-hidden="true" className="mx-2 text-slate-600">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <nav aria-label="Navigasi Footer" className="flex items-center gap-6 text-xs text-slate-400">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="transition-colors hover:text-cyan-400 whitespace-nowrap"
          >
            Tentang
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('skills');
            }}
            className="transition-colors hover:text-cyan-400 whitespace-nowrap"
          >
            Keahlian
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="transition-colors hover:text-cyan-400 whitespace-nowrap"
          >
            Proyek
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="transition-colors hover:text-cyan-400 whitespace-nowrap"
          >
            Kontak
          </a>
        </nav>
      </div>
    </footer>
  );
}
