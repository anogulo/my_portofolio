import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Cpu, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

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
      className="relative overflow-hidden border-b border-slate-800/80 hardware-grid-bg"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Typographic hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Unboxed metadata kicker with typographic separator */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-400">
                <span className="text-cyan-400">{PROFILE.major}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl text-balance">
                {PROFILE.name}
              </h1>

              {/* Typing Effect Role Line */}
              <div className="mt-4 min-h-[2.25rem] flex items-center">
                <p className="font-mono text-base font-medium text-emerald-400 sm:text-lg">
                  <span>{displayedText}</span>
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-cyan-400 animate-pulse"
                  />
                </p>
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.summary}
              </p>

              {/* Action buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B0E]"
                >
                  Lihat Proyek
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#11151C] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-500/60 hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B0E]"
                >
                  <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Hubungi Saya
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right column: Hardware Workbench Visual matched to column height */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#11141A]">
              {!imageFailed ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#111824] to-slate-950 p-8 text-center">
                  <Cpu className="h-12 w-12 text-cyan-400/80" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-slate-100">
                    Hardware & Embedded Lab
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    PCB Design · Mikrokontroler · PLC
                  </p>
                </div>
              )}

              {/* Measured contrast scrim at bottom */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5">
                <p className="font-mono text-xs text-slate-300">
                  Embedded Firmware · Otomasi PLC · Desain PCB
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 divide-y divide-slate-800/80 border-t border-slate-800/80 pt-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          <div className="pb-4 sm:pb-0 sm:pr-6">
            <p className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">03</p>
            <p className="mt-1 text-xs text-slate-400">Proyek Rekayasa Utama</p>
          </div>
          <div className="pb-4 pl-4 sm:px-6 sm:pb-0">
            <p className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">06</p>
            <p className="mt-1 text-xs text-slate-400">Kompetensi Teknis Inti</p>
          </div>
          <div className="pt-4 sm:px-6 sm:pt-0">
            <p className="font-mono text-2xl font-semibold text-cyan-400 tabular-nums">
              C / C++ & PLC
            </p>
            <p className="mt-1 text-xs text-slate-400">Fokus Kontrol & Firmware</p>
          </div>
          <div className="pt-4 pl-4 sm:pl-6 sm:pt-0">
            <p className="font-display text-xl font-semibold text-slate-100">
              {PROFILE.location}
            </p>
            <p className="mt-1 text-xs text-slate-400">Basis Studi Teknik Elektro</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
