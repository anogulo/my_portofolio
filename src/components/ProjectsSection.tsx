import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CircuitBoard, RotateCcw } from 'lucide-react';
import { PROJECTS, ProjectItem, SKILLS } from '../data/portfolioData';

interface ProjectsSectionProps {
  selectedSkillId: string | null;
  onClearSkillFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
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
    <section id="projects" className="border-b border-slate-800/80 bg-[#0B0E13]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Proyek Unggulan</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Implementasi sistem embedded, otomasi industri, dan elektronika daya.
            </h2>
          </div>

          {selectedSkill && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">
                Menampilkan proyek terkait:{' '}
                <strong className="font-semibold text-cyan-300">{selectedSkill.name}</strong>
              </span>
              <button
                type="button"
                onClick={onClearSkillFilter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#11141A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Tampilkan Semua
              </button>
            </div>
          )}
        </motion.div>

        {displayedProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-slate-800 bg-[#11141A] p-10 text-center">
            <p className="text-sm text-slate-300">
              Belum ada proyek yang terhubung langsung dengan filter ini.
            </p>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {displayedProjects.map((project, index) => {
              const hasFailed = Boolean(failedImages[project.id]);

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
                  className="hardware-card-glow group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#11141A]"
                >
                  {/* Project visual/mockup slot */}
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Buka detail ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#090B0E] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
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
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#121923] to-slate-950 p-6 text-center">
                        <CircuitBoard className="h-10 w-10 text-cyan-400/80" aria-hidden="true" />
                        <p className="mt-3 font-display text-sm font-semibold text-slate-200">
                          {project.title}
                        </p>
                      </div>
                    )}

                    {/* Subtle bottom scrim for clean visual transition */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#11141A]/90 to-transparent" />
                  </button>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Quiet 1-line unboxed kicker */}
                      <div className="flex items-center gap-2 text-xs font-medium text-cyan-400">
                        <span className="font-mono tabular-nums">{project.indexLabel}</span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-400">{project.shortCategory}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-slate-100 transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-4">
                      {/* Clean unboxed technical tags separated by middot */}
                      <p className="font-mono text-xs text-slate-400">
                        {project.tags.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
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
