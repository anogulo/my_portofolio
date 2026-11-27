import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CircuitBoard, Cpu, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactWithProject: (projectTitle: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onContactWithProject,
}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm dark:bg-black/80 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0D131D]"
          >
            {/* Sticky modal header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0D131D]/95">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-mono text-sky-700 dark:text-cyan-400">
                  {project.indexLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.shortCategory}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-sky-600/50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#141922] dark:text-slate-300 dark:hover:border-cyan-500/60 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#070A10]">
                {!imageFailed ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center dark:from-slate-900 dark:to-slate-950">
                    <CircuitBoard
                      className="h-12 w-12 text-sky-700 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-base font-semibold text-slate-800 dark:text-slate-200">
                      {project.title}
                    </p>
                  </div>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance"
              >
                {project.title}
              </h3>

              <p className="mt-2 font-mono text-xs text-sky-700 dark:text-cyan-400">
                {project.tags.join(' · ')}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {project.description}
              </p>

              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <h4 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  <Layers className="h-4 w-4 text-sky-700 dark:text-cyan-400" aria-hidden="true" />
                  Arsitektur & Blok Sistem
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {project.architecture.map((block) => (
                    <div
                      key={block.label}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-4 dark:border-slate-800 dark:bg-[#111824]"
                    >
                      <p className="font-display text-sm font-semibold text-sky-700 dark:text-cyan-300">
                        {block.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {block.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    <Cpu className="h-4 w-4 text-sky-700 dark:text-cyan-400" aria-hidden="true" />
                    Komponen Utama
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {project.components.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-cyan-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    Hasil & Realisasi Teknis
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400/90"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tertarik mendiskusikan detail skematik atau implementasi proyek ini?
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white cursor-pointer"
                  >
                    Tutup
                  </button>
                  <button
                    type="button"
                    onClick={() => onContactWithProject(project.title)}
                    className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 cursor-pointer"
                  >
                    Diskusikan Proyek
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
