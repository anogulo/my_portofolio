import { MouseEvent, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { CircuitBoard, Cpu, MapPin, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Portrait3DStage() {
  const [imageFailed, setImageFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Normalized cursor offsets (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for 3D tilt
  const springConfig = { stiffness: 190, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D rotation angles
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [11, -11]);

  // Specular light sheen position (percentage)
  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const sheenGradient = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.24), transparent 58%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex w-full items-center justify-center py-4 lg:py-2">
      {/* Ambient atmospheric backdrop behind 3D stage (Light & Dark tuned) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-80 w-80 rounded-full bg-gradient-to-tr from-sky-400/25 via-blue-500/15 to-cyan-300/20 blur-3xl dark:from-cyan-500/20 dark:via-blue-600/15 dark:to-emerald-500/15 sm:h-96 sm:w-96" />
      </div>

      {/* Tilted isometric orbital reticle ring behind card */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[370px] w-[370px] rounded-full border border-dashed border-sky-400/35 dark:border-cyan-500/25 sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-slate-300/60 dark:border-slate-700/50 sm:h-[365px] sm:w-[365px]"
      />

      {/* Interactive 3D Perspective Stage */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="perspective-stage relative w-full max-w-[330px] sm:max-w-[355px]"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.2 }}
          className="preserve-3d relative w-full"
        >
          {/* Depth Plane 0 (Backplate Z = -28px): Offset architectural 3D hardware plate */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-28px) translateX(14px) translateY(14px)' }}
            className="absolute inset-0 rounded-2xl border border-sky-300/80 bg-gradient-to-br from-sky-100 via-blue-50 to-white shadow-lg dark:border-cyan-500/30 dark:from-[#0F1B2D] dark:via-[#0B1320] dark:to-[#090D16] dark:shadow-[0_24px_48px_-16px_rgba(6,182,212,0.22)]"
          />

          {/* Depth Plane 0B (Secondary Rim Z = -14px): Subtle metallic edge */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-14px) translateX(-8px) translateY(-8px)' }}
            className="absolute inset-0 rounded-2xl border border-slate-300/70 bg-white/60 dark:border-slate-700/70 dark:bg-slate-900/40"
          />

          {/* Depth Plane 1 (Main Portrait Card Z = 0px) */}
          <div
            style={{ transform: 'translateZ(0px)' }}
            className="preserve-3d relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_50px_-14px_rgba(15,23,42,0.22)] dark:border-slate-700/80 dark:bg-[#0D131D] dark:shadow-[0_28px_60px_-16px_rgba(0,0,0,0.85)]"
          >
            {/* Top hardware frame bar */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-[#0B1018]">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <CircuitBoard
                  className="h-3.5 w-3.5 text-sky-700 dark:text-cyan-400"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] tracking-tight">PROFIL TEKNIK ELEKTRO</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                ID · 2026
              </span>
            </div>

            {/* Portrait Image Frame */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#001A7A]">
              {!imageFailed ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center dark:from-slate-900 dark:to-slate-950">
                  <User
                    className="h-14 w-14 text-sky-700 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {PROFILE.major}
                  </p>
                </div>
              )}

              {/* Subtle edge gradient scrim at very bottom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
              />

              {/* Interactive 3D specular light reflection overlay */}
              <motion.div
                aria-hidden="true"
                style={{
                  background: sheenGradient,
                  opacity: isHovered ? 1 : 0,
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              />
            </div>
          </div>

          {/* Depth Plane 2A (Floating 3D Top-Right Plate Z = +42px) */}
          <div
            style={{ transform: 'translateZ(42px)' }}
            className="pointer-events-none absolute -right-3 top-14 hidden sm:flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.22)] backdrop-blur-md dark:border-cyan-500/35 dark:bg-[#0D1420]/92 dark:shadow-[0_14px_30px_-8px_rgba(0,0,0,0.85)]"
          >
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-cyan-400"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
              {PROFILE.location}
            </span>
          </div>

          {/* Depth Plane 2B (Floating 3D Bottom Nameplate Z = +48px) */}
          <div
            style={{ transform: 'translateZ(48px)' }}
            className="pointer-events-none absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-[0_16px_32px_-10px_rgba(15,23,42,0.26)] backdrop-blur-md dark:border-slate-700/80 dark:bg-[#0D1420]/95 dark:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.9)]"
          >
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                {PROFILE.name}
              </p>
              <p className="truncate font-mono text-[11px] text-slate-600 dark:text-cyan-400">
                Embedded · PLC · IoT · PCB
              </p>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
