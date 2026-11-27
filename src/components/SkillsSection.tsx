import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CircuitBoard,
  Code2,
  Cpu,
  LayoutGrid,
  Radio,
  Sliders,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILLS, SkillCategory, SkillItem } from '../data/portfolioData';

interface SkillsSectionProps {
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
  onJumpToProjects: (skillId: string) => void;
}

const CATEGORIES: SkillCategory[] = [
  'Semua',
  'Embedded & Mikrokontroler',
  'Otomasi & Kontrol',
  'Hardware & Konektivitas',
];

function getSkillIcon(skillId: string) {
  switch (skillId) {
    case 'c':
      return Terminal;
    case 'cpp':
      return Code2;
    case 'arduino':
      return Cpu;
    case 'plc':
      return Sliders;
    case 'iot':
      return Radio;
    case 'pcb':
      return CircuitBoard;
    default:
      return Cpu;
  }
}

function getCategoryIcon(category: SkillCategory) {
  switch (category) {
    case 'Semua':
      return LayoutGrid;
    case 'Embedded & Mikrokontroler':
      return Cpu;
    case 'Otomasi & Kontrol':
      return Sliders;
    case 'Hardware & Konektivitas':
      return Radio;
  }
}

export default function SkillsSection({
  selectedSkillId,
  onSelectSkill,
  onJumpToProjects,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Semua');

  const filteredSkills =
    activeCategory === 'Semua'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const handleCardClick = (skill: SkillItem) => {
    if (selectedSkillId === skill.id) {
      onSelectSkill(null);
    } else {
      onSelectSkill(skill.id);
    }
  };

  return (
    <section
      id="skills"
      className="border-b border-slate-200/90 bg-[#F4F7FB] transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#070A10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-cyan-400">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Keahlian Teknis
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl text-balance">
              Kompetensi perangkat keras, pemrograman tertanam, dan otomasi.
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const CatIcon = getCategoryIcon(category);
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive
                      ? 'bg-sky-600 text-white font-semibold dark:bg-cyan-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <CatIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Skills Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => {
            const Icon = getSkillIcon(skill.id);
            const isSelected = selectedSkillId === skill.id;

            return (
              <motion.article
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.22,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`hardware-card-glow group flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isSelected
                    ? 'border-sky-600/70 bg-sky-50/60 dark:border-cyan-400/70 dark:bg-[#111B2B]'
                    : 'border-slate-200/90 bg-white shadow-xs hover:border-sky-600/40 dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none dark:hover:border-cyan-500/40'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50 text-sky-700 transition-colors group-hover:border-sky-600/40 group-hover:bg-sky-100/70 dark:border-slate-800 dark:bg-[#090D15] dark:text-cyan-400 dark:group-hover:border-cyan-500/40 dark:group-hover:text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 text-right">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {skill.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {skill.summary}
                  </p>

                  <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {skill.focusAreas.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => handleCardClick(skill)}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-cyan-400 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
                  >
                    {isSelected ? 'Filter aktif' : 'Sorot keahlian'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onJumpToProjects(skill.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
                  >
                    Lihat proyek terkait
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
