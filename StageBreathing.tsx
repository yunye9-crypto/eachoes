import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Props {
  onComplete: () => void;
  onBurst?: () => void;
}

type EntryPhase = 'philosophy' | 'inhale' | 'exhale' | 'burst';

const philosophyLines = [
  'OH卡不是预测，它是一面镜子。',
  '它不提供答案，它只带你找到答案。',
  '这一刻，请只听从内心的声音。',
];

const StageBreathing: React.FC<Props> = ({ onComplete, onBurst }) => {
  const [phase, setPhase] = useState<EntryPhase>('philosophy');
  const burstTriggeredRef = React.useRef(false);

  const burstParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 18;
        const distance = 90 + (index % 3) * 22;
        return {
          id: index,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
        };
      }),
    []
  );

  useEffect(() => {
    let active = true;
    const timers: number[] = [];

    if (phase === 'philosophy') {
      timers.push(
        window.setTimeout(() => {
          if (active) setPhase('inhale');
        }, 2200)
      );
    }

    if (phase === 'inhale') {
      timers.push(
        window.setTimeout(() => {
          if (active) setPhase('exhale');
        }, 4000)
      );
    }

    if (phase === 'exhale') {
      timers.push(
        window.setTimeout(() => {
          if (active) setPhase('burst');
        }, 4000)
      );
    }

    if (phase === 'burst') {
      if (!burstTriggeredRef.current) {
        burstTriggeredRef.current = true;
        onBurst?.();
      }
      timers.push(
        window.setTimeout(() => {
          if (active) onComplete();
        }, 650)
      );
    }

    return () => {
      active = false;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onBurst, onComplete, phase]);

  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-6">
      <AnimatePresence mode="wait">
        {phase === 'philosophy' && (
          <motion.div
            key="philosophy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.9, ease: [0.25, 0.8, 0.25, 1] }}
            className="glass-panel max-w-3xl rounded-[32px] px-8 py-10 text-center"
          >
            <motion.div
              animate={{
                textShadow: [
                  '0 0 12px rgba(129,140,248,0.06)',
                  '0 0 20px rgba(167,139,250,0.14)',
                  '0 0 12px rgba(129,140,248,0.06)',
                ],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="space-y-4"
            >
              {philosophyLines.map((line, index) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.18, duration: 0.8 }}
                  className="font-serif text-2xl leading-[1.7] text-[rgba(255,255,255,0.9)] sm:text-3xl"
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
        )}

        {(phase === 'inhale' || phase === 'exhale' || phase === 'burst') && (
          <motion.div
            key={phase}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen w-full flex-col items-center justify-center"
          >
            <motion.div
              animate={{
                opacity: phase === 'burst' ? [0.3, 0.5, 0] : [0.08, 0.14, 0.08],
                scale: phase === 'burst' ? [0.95, 1.12, 1.45] : 1,
              }}
              transition={{
                duration: phase === 'burst' ? 0.9 : 2.8,
                ease: 'easeOut',
              }}
              className="absolute h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.1),rgba(129,140,248,0.02)_45%,transparent_72%)]"
            />

            <motion.div
              animate={{
                scale:
                  phase === 'inhale'
                    ? [0.86, 1.12]
                    : phase === 'exhale'
                      ? [1.12, 0.86]
                      : [0.86, 1.18],
                opacity: phase === 'burst' ? [0.72, 0.26, 0] : [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: phase === 'burst' ? 0.9 : 4,
                ease: phase === 'burst' ? 'easeOut' : 'easeInOut',
                times: phase === 'burst' ? [0, 0.45, 1] : undefined,
              }}
              className="relative h-8 w-8 rounded-full border border-white/35 bg-[radial-gradient(circle,rgba(255,255,255,0.55),rgba(196,181,253,0.22)_55%,rgba(129,140,248,0.02)_100%)] shadow-[0_0_24px_rgba(167,139,250,0.2)]"
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {(phase === 'inhale' || phase === 'exhale' || phase === 'burst') && (
                <>
                  <motion.span
                    animate={{
                      scale: phase === 'burst' ? [0.35, 3.4] : phase === 'inhale' ? [0.8, 1.45] : [1.45, 0.9],
                      opacity: phase === 'burst' ? [0.45, 0] : [0.16, 0.28, 0.16],
                    }}
                    transition={{ duration: phase === 'burst' ? 1 : 4, ease: phase === 'burst' ? 'easeOut' : 'easeInOut' }}
                    className="absolute h-16 w-16 rounded-full border border-[#c4b5fd]/35"
                  />
                  <motion.span
                    animate={{
                      scale: phase === 'burst' ? [0.55, 4.3] : phase === 'inhale' ? [1.05, 1.8] : [1.8, 1.1],
                      opacity: phase === 'burst' ? [0.3, 0] : [0.08, 0.18, 0.08],
                    }}
                    transition={{ duration: phase === 'burst' ? 1.05 : 4, ease: phase === 'burst' ? 'easeOut' : 'easeInOut', delay: phase === 'burst' ? 0.08 : 0 }}
                    className="absolute h-16 w-16 rounded-full border border-[#818cf8]/25"
                  />
                </>
              )}

              {phase === 'burst' &&
                burstParticles.map((particle) => (
                  <motion.span
                    key={particle.id}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                    animate={{ opacity: [0, 0.75, 0], x: particle.x, y: particle.y, scale: [0.3, 0.9, 0.2] }}
                    transition={{ duration: 0.88, ease: 'easeOut' }}
                    className="absolute h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.45)]"
                  />
                ))}
            </div>

            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-12 text-center font-serif text-2xl text-[rgba(255,255,255,0.84)]"
            >
              {phase === 'inhale' ? '深吸气...' : phase === 'exhale' ? '慢慢吐气，放空思绪...' : '...'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default StageBreathing;
