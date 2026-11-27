import { motion } from 'motion/react';
import { CircuitBoard, Cpu, Sliders, UserCheck } from 'lucide-react';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';

function getPillarIcon(index: number) {
  switch (index) {
    case 0:
      return CircuitBoard;
    case 1:
      return Cpu;
    case 2:
      return Sliders;
    default:
      return Cpu;
  }
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/90 bg-white transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#0B0F17]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-cyan-400">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Tentang Saya
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl text-balance">
              Menggabungkan ketelitian hardware dengan logika kendali presisi.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Saya{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.name}
              </span>
              , mahasiswa{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.major}
              </span>{' '}
              di{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.location}
              </span>{' '}
              yang memiliki ketertarikan kuat pada pengembangan sistem fisik berbasis elektronika
              dan komputasi tertanam.
            </p>
            <p>
              Fokus saya mencakup keseluruhan siklus rekayasa—mulai dari perancangan skematik dan
              layout PCB, penulisan firmware berbahasa C/C++ pada mikrokontroler, penyusunan logika
              otomasi industri menggunakan PLC, hingga integrasi sensor ke jaringan Internet of
              Things (IoT) untuk solusi nyata yang terukur dan andal.
            </p>
          </div>
        </motion.div>

        {/* Three unboxed editorial pillars separated by hairline dividers */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 dark:border-slate-800/80 md:grid-cols-3 md:gap-10">
          {ABOUT_PILLARS.map((pillar, index) => {
            const Icon = getPillarIcon(index);
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50 text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-cyan-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-sky-700 dark:text-cyan-400 tabular-nums">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
