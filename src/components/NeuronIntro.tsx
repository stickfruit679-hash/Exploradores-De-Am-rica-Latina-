import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface NeuronIntroProps {
  onComplete: () => void;
}

const CONVERGING_DOTS = [
  { id: 1, x: -240, y: -160, color: '#38BDF8', size: 10, delay: 0 },
  { id: 2, x: 250, y: -140, color: '#F472B6', size: 12, delay: 0.05 },
  { id: 3, x: -210, y: 150, color: '#A855F7', size: 11, delay: 0.08 },
  { id: 4, x: 220, y: 165, color: '#38BDF8', size: 9, delay: 0.04 },
  { id: 5, x: 0, y: -220, color: '#F472B6', size: 12, delay: 0.02 },
  { id: 6, x: -280, y: 10, color: '#C084FC', size: 8, delay: 0.1 },
  { id: 7, x: 280, y: -15, color: '#60A5FA', size: 9, delay: 0.06 },
  { id: 8, x: -110, y: 210, color: '#38BDF8', size: 10, delay: 0.12 },
  { id: 9, x: 120, y: -200, color: '#C084FC', size: 9, delay: 0.09 },
  { id: 10, x: 145, y: 205, color: '#F472B6', size: 10, delay: 0.07 },
];

export const NeuronIntro: React.FC<NeuronIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'gather' | 'flash' | 'logo' | 'exit'>('gather');

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage('flash'), 950);
    const t2 = window.setTimeout(() => setStage('logo'), 1450);
    const t3 = window.setTimeout(() => setStage('exit'), 3800);
    const t4 = window.setTimeout(() => onComplete(), 4300);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage !== 'exit' ? (
        <motion.div
          key="neuron-intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#080412] text-white select-none"
          aria-label="Introducción Made By Neuron"
        >
          {/* Subtle ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(139, 92, 246, 0.22) 0%, rgba(17, 7, 36, 0.65) 45%, rgba(8, 4, 18, 1) 75%)',
            }}
          />

          {/* Stage 1: Scattered dots gathering into the center */}
          {stage === 'gather' && (
            <div className="relative flex items-center justify-center w-40 h-40">
              {CONVERGING_DOTS.map((dot) => (
                <motion.span
                  key={dot.id}
                  initial={{ x: dot.x, y: dot.y, opacity: 0, scale: 0.6 }}
                  animate={{ x: 0, y: 0, opacity: [0, 1, 1], scale: [0.7, 1.15, 0.5] }}
                  transition={{
                    duration: 0.9,
                    delay: dot.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute rounded-full"
                  style={{
                    width: dot.size,
                    height: dot.size,
                    backgroundColor: dot.color,
                    boxShadow: `0 0 14px 3px ${dot.color}`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Stage 2: Bright central light burst */}
          {stage === 'flash' && (
            <motion.div
              initial={{ scale: 0.2, opacity: 0.4 }}
              animate={{ scale: [0.2, 2.8, 1.3], opacity: [0.5, 1, 0.9] }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative flex items-center justify-center"
            >
              <div
                className="w-36 h-36 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, #FFFFFF 0%, #E9D5FF 35%, #A855F7 68%, transparent 100%)',
                  boxShadow:
                    '0 0 90px 40px rgba(216, 180, 254, 0.75), 0 0 160px 70px rgba(56, 189, 248, 0.35)',
                }}
              />
            </motion.div>
          )}

          {/* Stage 3: Recreated Neuron Atom Logo + "Made By Neuron" */}
          {stage === 'logo' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center justify-center px-6"
            >
              {/* Recreated Neuron Logo (SVG + glow layers matching reference) */}
              <div className="relative w-52 h-48 sm:w-60 sm:h-52 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 200"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="Logo de Neuron"
                >
                  <defs>
                    <radialGradient id="neuronOrbGrad" cx="42%" cy="38%" r="60%">
                      <stop offset="0%" stopColor="#C084FC" />
                      <stop offset="45%" stopColor="#8B5CF6" />
                      <stop offset="85%" stopColor="#5B21B6" />
                      <stop offset="100%" stopColor="#3B0764" />
                    </radialGradient>

                    <linearGradient id="orbitPinkCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E879F9" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#A855F7" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
                    </linearGradient>

                    <linearGradient id="orbitCyanPink" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#C084FC" stopOpacity="0.85" />
                      <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#F472B6" stopOpacity="0.9" />
                    </linearGradient>

                    <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="3.2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    <filter id="orbOuterGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="10" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Soft purple halo behind whole emblem */}
                  <circle cx="110" cy="100" r="68" fill="#7C3AED" opacity="0.18" filter="url(#orbOuterGlow)" />

                  {/* Orbit Ring 1 (tilted top-left to bottom-right) */}
                  <g transform="rotate(33 110 100)">
                    <ellipse
                      cx="110"
                      cy="100"
                      rx="84"
                      ry="34"
                      fill="none"
                      stroke="url(#orbitPinkCyan)"
                      strokeWidth="3.5"
                      strokeDasharray="2 3"
                      filter="url(#softGlow)"
                    />
                    <ellipse
                      cx="110"
                      cy="100"
                      rx="84"
                      ry="34"
                      fill="none"
                      stroke="url(#orbitPinkCyan)"
                      strokeWidth="1.6"
                      opacity="0.85"
                    />
                  </g>

                  {/* Orbit Ring 2 (tilted bottom-left to top-right) */}
                  <g transform="rotate(-33 110 100)">
                    <ellipse
                      cx="110"
                      cy="100"
                      rx="84"
                      ry="34"
                      fill="none"
                      stroke="url(#orbitCyanPink)"
                      strokeWidth="3.5"
                      strokeDasharray="2 3"
                      filter="url(#softGlow)"
                    />
                    <ellipse
                      cx="110"
                      cy="100"
                      rx="84"
                      ry="34"
                      fill="none"
                      stroke="url(#orbitCyanPink)"
                      strokeWidth="1.6"
                      opacity="0.85"
                    />
                  </g>

                  {/* Central glowing purple sphere */}
                  <circle
                    cx="110"
                    cy="100"
                    r="38"
                    fill="url(#neuronOrbGrad)"
                    filter="url(#orbOuterGlow)"
                  />

                  {/* Glossy highlight inside upper-left of orb */}
                  <ellipse
                    cx="97"
                    cy="85"
                    rx="14"
                    ry="9"
                    transform="rotate(-25 97 85)"
                    fill="#F3E8FF"
                    opacity="0.35"
                  />

                  {/* Glowing White "N" letter inside the orb */}
                  <path
                    d="M 97 117 L 97 83 L 123 117 L 123 83"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#softGlow)"
                  />

                  {/* Orbiting glowing dots matching the reference positions */}
                  {/* Top center pink star/dot */}
                  <circle cx="107" cy="34" r="5" fill="#F472B6" filter="url(#softGlow)" />
                  <circle cx="107" cy="34" r="2.2" fill="#FFFFFF" />

                  {/* Upper-left cyan dot */}
                  <circle cx="34" cy="68" r="3.6" fill="#38BDF8" filter="url(#softGlow)" />

                  {/* Upper-right violet dot */}
                  <circle cx="168" cy="54" r="4" fill="#E879F9" filter="url(#softGlow)" />

                  {/* Lower-left purple dot & cyan dot */}
                  <circle cx="48" cy="134" r="4.5" fill="#C084FC" filter="url(#softGlow)" />
                  <circle cx="45" cy="152" r="3.4" fill="#38BDF8" filter="url(#softGlow)" />

                  {/* Lower-right cyan dot & pink dot */}
                  <circle cx="163" cy="137" r="4.8" fill="#38BDF8" filter="url(#softGlow)" />
                  <circle cx="177" cy="147" r="3.6" fill="#F472B6" filter="url(#softGlow)" />
                </svg>
              </div>

              {/* Made By Neuron text */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.45 }}
                className="text-center mt-2"
              >
                <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white">
                  Made By{' '}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-purple-200 to-sky-300 bg-clip-text text-transparent">
                    Neuron
                  </span>
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Skip button for accessibility/convenience */}
          <button
            type="button"
            onClick={() => {
              setStage('exit');
              window.setTimeout(onComplete, 250);
            }}
            className="absolute bottom-6 right-6 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-xs font-semibold text-white/85 hover:bg-white/20 transition-colors cursor-pointer"
          >
            Saltar intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
