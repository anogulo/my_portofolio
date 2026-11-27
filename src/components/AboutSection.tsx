import { motion } from 'motion/react';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-800/80 bg-[#0B0E13]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-400">Tentang Saya</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Menggabungkan ketelitian hardware dengan logika kendali presisi.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-300">
            <p>
              Saya <span className="font-semibold text-slate-100">{PROFILE.name}</span>, mahasiswa{' '}
              <span className="font-semibold text-slate-100">{PROFILE.major}</span> di{' '}
              <span className="font-semibold text-slate-100">{PROFILE.location}</span> yang memiliki
              ketertarikan kuat pada pengembangan sistem fisik berbasis elektronika dan komputasi
              tertanam.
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
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-12 md:grid-cols-3 md:gap-10">
          {ABOUT_PILLARS.map((pillar, index) => (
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
              <span className="font-mono text-sm font-medium text-cyan-400 tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-100">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
