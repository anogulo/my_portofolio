import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CircuitBoard,
  Eye,
  FolderKanban,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PROJECTS, ProjectItem, SKILLS } from '../data/portfolioData';

interface ProjectsSectionProps {
  selectedSkillId: string | null;
  onClearSkillFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

function getProjectIcon(projectId: string) {
  switch (projectId) {
    case 'vision-reader':
      return Eye;
    case 'plc-barrier':
      return ShieldCheck;
    case 'power-supply':
      return Zap;
    default:
      return CircuitBoard;
  }
}

export default function ProjectsSection({
  selectedSkillId,
  onClearSkillFilter,
  onOpenProject,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedSkill = selectedSkillId
    ? SKILLS.find((skill) => skill.id === selectedSkillId) ?? null
    : null;

  const displayedProjects = selectedSkillId
    ? PROJECTS.filter((project) => project.skillIds.includes(selectedSkillId))
    : PROJECTS;

  const handleImageError = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/90 bg-white transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#0B0F17]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-cyan-400">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              Proyek Unggulan
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl text-balance">
              Implementasi sistem embedded, otomasi industri, dan elektronika daya.
            </h2>
          </div>

          {selectedSkill && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Menampilkan proyek terkait:{' '}
                <strong className="font-semibold text-sky-700 dark:text-cyan-300">
                  {selectedSkill.name}
                </strong>
              </span>
              <button
                type="button"
                onClick={onClearSkillFilter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600/50 hover:text-sky-700 dark:border-slate-700 dark:bg-[#0E1420] dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Tampilkan Semua
              </button>
            </div>
          )}
        </motion.div>

        {displayedProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-10 text-center dark:border-slate-800 dark:bg-[#0E1420]">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Belum ada proyek yang terhubung langsung dengan filter ini.
            </p>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {displayedProjects.map((project, index) => {
              const hasFailed = Boolean(failedImages[project.id]);
              const ProjectIcon = getProjectIcon(project.id);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -5 }}
                  transition={{
                    duration: 0.24,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="hardware-card-glow group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFD] shadow-xs dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none"
                >
                  {/* Project visual/mockup slot */}
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Buka detail ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 text-left dark:border-slate-800/80 dark:bg-[#070A10] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                  >
                    {!hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-slate-900 dark:via-[#121923] dark:to-slate-950">
                        <CircuitBoard
                          className="h-10 w-10 text-sky-700 dark:text-cyan-400/80"
                          aria-hidden="true"
                        />
                        <p className="mt-3 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {project.title}
                        </p>
                      </div>
                    )}

                    {/* Subtle bottom scrim */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-900/35 to-transparent dark:from-[#0E1420]/90" />
                  </button>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-sky-700 dark:text-cyan-400">
                        <ProjectIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{project.indexLabel}</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {project.shortCategory}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-slate-900 transition-colors group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-cyan-300">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.tags.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
                      >
                        Lihat Detail
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
