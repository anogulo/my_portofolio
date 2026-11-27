import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  CircuitBoard,
  Cpu,
  FolderKanban,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Moon,
  Sliders,
  Sun,
  Terminal,
  Wrench,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Portrait3DStage from './Portrait3DStage';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: (mode?: 'light' | 'dark') => void;
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({
  theme,
  onToggleTheme,
  onNavigate,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.headlineRoles[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 48);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 2100);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 26);
    } else if (isDeleting && displayedText.length === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
      }, 220);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/90 bg-[#F4F7FB] hardware-grid-bg transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#070A10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-18">
        {/* Top utility bar inside Hero: identity kicker + segmented Light/Dark mode switch */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-cyan-400">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              {PROFILE.major}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          {/* Segmented Light / Dark Mode Switch */}
          <div
            role="group"
            aria-label="Pengaturan tema tampilan"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none"
          >
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              aria-pressed={theme === 'light'}
              className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                theme === 'light'
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {theme === 'light' && (
                <motion.span
                  layoutId="hero-theme-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-sky-600 shadow-xs"
                />
              )}
              <Sun className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">Terang</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                theme === 'dark'
                  ? 'text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {theme === 'dark' && (
                <motion.span
                  layoutId="hero-theme-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-cyan-400 shadow-xs"
                />
              )}
              <Moon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">Gelap</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split: Typographic Hierarchy + 3D Portrait Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] text-balance">
              {PROFILE.name}
            </h1>

            {/* Typing Effect Role Line */}
            <div className="mt-4 min-h-[2.25rem] flex items-center gap-2.5">
              <Terminal
                className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <p className="font-mono text-base font-medium text-emerald-700 dark:text-emerald-400 sm:text-lg">
                <span>{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-sky-600 dark:bg-cyan-400 animate-pulse"
                />
              </p>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FB] dark:focus-visible:ring-offset-[#070A10]"
              >
                <FolderKanban className="h-4 w-4" aria-hidden="true" />
                Lihat Proyek
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-sky-600/50 hover:text-sky-700 dark:border-slate-700 dark:bg-[#0E1420] dark:text-slate-100 dark:hover:border-cyan-500/60 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FB] dark:focus-visible:ring-offset-[#070A10]"
              >
                <Mail className="h-4 w-4 text-sky-700 dark:text-cyan-400" aria-hidden="true" />
                Hubungi Saya
              </motion.button>
            </div>

            {/* Clean inline engineering focus highlights */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200/90 pt-6 dark:border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-cyan-400">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Embedded C/C++
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-cyan-400">
                  <Sliders className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Otomasi PLC
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-cyan-400">
                  <CircuitBoard className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  IoT & PCB
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <Portrait3DStage />
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-t border-slate-200 pt-8 dark:divide-slate-800/80 dark:border-slate-800/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          <div className="pb-4 sm:pb-0 sm:pr-6">
            <div className="flex items-center gap-2 text-sky-700 dark:text-cyan-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                03
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Proyek Rekayasa Utama
            </p>
          </div>

          <div className="pb-4 pl-4 sm:px-6 sm:pb-0">
            <div className="flex items-center gap-2 text-sky-700 dark:text-cyan-400">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                06
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Kompetensi Teknis Inti
            </p>
          </div>

          <div className="pt-4 sm:px-6 sm:pt-0">
            <div className="flex items-center gap-2 text-sky-700 dark:text-cyan-400">
              <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-mono text-xl font-semibold text-sky-700 dark:text-cyan-400 tabular-nums sm:text-2xl">
                C / C++ & PLC
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Fokus Kontrol & Firmware
            </p>
          </div>

          <div className="pt-4 pl-4 sm:pl-6 sm:pt-0">
            <div className="flex items-center gap-2 text-sky-700 dark:text-cyan-400">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.location}
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Basis Studi Teknik Elektro
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
