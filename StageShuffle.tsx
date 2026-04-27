import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CARDS } from '../constants';
import { CardData } from '../types';
import { shuffleDeck, splitIntoGroups } from '../utils/ritual';
import { Check, Sparkles } from 'lucide-react';

interface Props {
  onCardDraw: (card: CardData) => void;
  onShuffleSound: () => void;
  onFlipSound: () => void;
}

type RitualPhase =
  | 'idle'
  | 'shuffling'
  | 'dealing'
  | 'groupSelection'
  | 'cardSelection';

const StageShuffle: React.FC<Props> = ({ onCardDraw, onShuffleSound, onFlipSound }) => {
  const [phase, setPhase] = useState<RitualPhase>('idle');
  const [groups, setGroups] = useState<CardData[][]>([]);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [revealedCard, setRevealedCard] = useState<CardData | null>(null);
  const [pendingCard, setPendingCard] = useState<CardData | null>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const selectionRef = useRef<HTMLDivElement>(null);

  const selectedCards = useMemo(() => {
    if (selectedGroupIndex === null) return [];
    return groups[selectedGroupIndex] ?? [];
  }, [groups, selectedGroupIndex]);

  const handleStartShuffle = () => {
    onShuffleSound();
    const deck = shuffleDeck(CARDS);
    setGroups(splitIntoGroups(deck, 22));
    setSelectedGroupIndex(null);
    setHoveredCardId(null);
    setRevealedCard(null);
    setPendingCard(null);
    setPhase('shuffling');

    window.setTimeout(() => setPhase('dealing'), 2200);
    window.setTimeout(() => setPhase('groupSelection'), 3000);
  };

  const handleChooseGroup = (groupIndex: number) => {
    setSelectedGroupIndex(groupIndex);
    setPendingCard(null);
    setPhase('cardSelection');

    window.setTimeout(() => {
      selectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      spreadRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    }, 140);
  };

  const handleConfirmCard = (card: CardData) => {
    onFlipSound();
    setRevealedCard(card);
    window.setTimeout(() => onCardDraw(card), 1050);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-screen w-full flex-col justify-center px-4 py-8 sm:px-8"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center relative">
        <div className="mb-10 max-w-3xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.45em] text-[#a5b4fc]">
            The Ritual
          </p>
          <h2 className="font-serif text-4xl text-main sm:text-5xl">
            让直觉替你选牌
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-soft sm:text-lg">
            洗牌、分堆、凝视、靠近。让选择发生在念头之前。
          </p>
        </div>

        {phase === 'idle' && (
          <div className="flex w-full flex-col items-center justify-center gap-8">
            <div className="relative h-64 w-52 sm:h-72 sm:w-60">
              {Array.from({ length: 8 }).map((_, index) => (
                <motion.div
                  key={`deck-${index}`}
                  initial={{ rotate: index * 2 - 7, y: index * -2, opacity: 0 }}
                  animate={{ rotate: index * 2 - 7, y: index * -2, opacity: 1 }}
                  transition={{ delay: index * 0.04 }}
                  className="glass-panel absolute inset-0 rounded-[26px] bg-[linear-gradient(145deg,rgba(15,23,42,0.72),rgba(15,23,42,0.48))]"
                >
                  <div className="absolute inset-[10px] rounded-[20px] border border-white/12" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(167,139,250,0.14),transparent_30%),radial-gradient(circle_at_75%_70%,rgba(129,140,248,0.12),transparent_28%)]" />
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ y: -2, boxShadow: '0 0 24px rgba(129,140,248,0.22)' }}
              whileTap={{ scale: 0.985 }}
              onClick={handleStartShuffle}
              className="rounded-full border border-[#818cf8]/40 bg-[#818cf8]/14 px-8 py-3 text-sm uppercase tracking-[0.35em] text-white transition-all"
            >
              开始洗牌
            </motion.button>
          </div>
        )}

        {phase === 'shuffling' && (
          <div className="flex min-h-[420px] w-full flex-col items-center justify-center relative">
            <div className="relative h-[320px] w-[260px] sm:h-[380px] sm:w-[300px]">
              {Array.from({ length: 14 }).map((_, index) => (
                <motion.div
                  key={`shuffle-${index}`}
                  animate={{
                    x: [0, (Math.random() - 0.5) * 160, (Math.random() - 0.5) * 180, 0],
                    y: [0, (Math.random() - 0.5) * 70, (Math.random() - 0.5) * 60, 0],
                    rotate: [0, (Math.random() - 0.5) * 65, (Math.random() - 0.5) * 40, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.06,
                  }}
                  className="glass-panel absolute left-1/2 top-1/2 h-52 w-36 -translate-x-1/2 -translate-y-1/2 rounded-[24px] bg-[linear-gradient(145deg,rgba(15,23,42,0.78),rgba(15,23,42,0.46))]"
                >
                  <div className="absolute inset-[10px] rounded-[18px] border border-white/10" />
                </motion.div>
              ))}
            </div>
            <motion.p
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="mt-3 font-serif text-xl text-main"
            >
              让牌意缓慢浮现
            </motion.p>
          </div>
        )}

        {(phase === 'dealing' || phase === 'groupSelection' || phase === 'cardSelection') && groups.length === 4 && (
          <div className="flex min-h-[460px] w-full flex-col items-center justify-center relative">
            <AnimatePresence>
              {phase !== 'cardSelection' && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  className="flex w-full max-w-5xl flex-wrap items-center justify-center gap-8 sm:gap-10"
                >
                  {groups.map((group, index) => {
                    const isSelected = selectedGroupIndex === index;
                    const isDimmed = selectedGroupIndex !== null && !isSelected;

                    return (
                      <motion.button
                        key={`group-${index}`}
                        initial={{ opacity: 0, y: 28, scale: 0.9 }}
                        animate={{
                          opacity: isDimmed ? 0.14 : 1,
                          y: 0,
                          scale: isSelected ? 1.02 : 1,
                        }}
                        transition={{ duration: 0.55, ease: [0.25, 0.8, 0.25, 1] }}
                        whileHover={{ y: -10 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => handleChooseGroup(index)}
                    className="relative flex h-52 w-36 items-center justify-center sm:h-60 sm:w-40"
                        aria-label={`选择第 ${index + 1} 组`}
                      >
                        {group.slice(0, 6).map((card, layerIndex) => (
                          <div
                            key={`${card.id}-${layerIndex}`}
                            className="glass-panel absolute inset-0 rounded-[24px] bg-[linear-gradient(145deg,rgba(15,23,42,0.74),rgba(15,23,42,0.5))]"
                            style={{
                              transform: `translate(${layerIndex * 2}px, ${layerIndex * 2.5}px) rotate(${(layerIndex - 2.5) * 1.8}deg)`,
                            }}
                          >
                            <div className="absolute inset-[9px] rounded-[18px] border border-white/10" />
                          </div>
                        ))}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-[0.3em] text-white/60">
                          第 {index + 1} 组
                        </div>
                      </motion.button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {phase !== 'cardSelection' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12 text-center font-serif text-lg text-soft"
              >
                请凭直觉选择一组
              </motion.p>
            )}
          </div>
        )}

        {phase === 'cardSelection' && selectedGroupIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full flex-col items-center justify-center"
            ref={selectionRef}
          >
            <div className="mb-5 text-center">
              <p className="text-xs uppercase tracking-[0.45em] text-[#a5b4fc]">
                Horizontal Spread
              </p>
              <p className="mt-3 font-serif text-2xl text-main">
                慢慢滑过每一张牌
              </p>
              <p className="mt-2 text-sm text-soft">
                先轻触选中，再确认你真正想靠近的那一张。
              </p>
            </div>

            <AnimatePresence mode="wait">
              {pendingCard && (
                <motion.div
                  key={`pending-${pendingCard.id}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  className="glass-panel mb-6 flex w-full max-w-xl items-center justify-between gap-4 rounded-[26px] px-5 py-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[#c7d2fe]">
                      <Sparkles className="h-4 w-4" />
                      <p className="text-xs uppercase tracking-[0.28em]">已选中一张牌</p>
                    </div>
                    <p className="mt-2 font-serif text-xl text-main">
                      跟随这份牵引
                    </p>
                    <p className="mt-1 text-sm text-soft">
                      如果它仍然在牵引你，就确认这张牌。
                    </p>
                  </div>

                  <button
                    onClick={() => handleConfirmCard(pendingCard)}
                    className="glass-accent inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-sm text-main transition-all hover:shadow-[0_0_24px_rgba(129,140,248,0.2)]"
                  >
                    <Check className="h-4 w-4" />
                    选定这张
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              ref={spreadRef}
              className="ritual-scroll w-full overflow-x-auto overflow-y-visible px-5 py-10"
            >
              <div className="flex min-w-max items-end justify-center px-4">
                {selectedCards.map((card, index) => {
                  const isHovered = hoveredCardId === card.id;
                  const isPending = pendingCard?.id === card.id;

                  return (
                    <motion.button
                      key={card.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.028,
                        ease: [0.25, 0.8, 0.25, 1],
                      }}
                      whileTap={{ scale: 1.04 }}
                      onMouseEnter={() => setHoveredCardId(card.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      onFocus={() => setHoveredCardId(card.id)}
                      onBlur={() => setHoveredCardId(null)}
                      onClick={() => setPendingCard(card)}
                      className="glass-panel relative h-56 w-40 shrink-0 rounded-[24px] bg-[linear-gradient(145deg,rgba(15,23,42,0.78),rgba(15,23,42,0.48))] outline-none transition-all duration-300 [transition-timing-function:cubic-bezier(0.25,0.8,0.25,1)] sm:h-64 sm:w-44"
                      style={{
                        marginLeft: index === 0 ? '0' : '-24px',
                        zIndex: isHovered || isPending ? 12 : index + 1,
                        transform:
                          isHovered || isPending
                            ? 'translateY(-20px) scale(1.08)'
                            : 'translateY(0) scale(1)',
                        boxShadow:
                          isHovered || isPending
                            ? '0 0 30px rgba(129,140,248,0.28), 0 26px 70px rgba(2,6,23,0.34)'
                            : '0 18px 46px rgba(2,6,23,0.28)',
                      }}
                      aria-label={`选择第 ${card.id} 号牌`}
                    >
                      <div className={`absolute inset-[10px] rounded-[18px] border transition-colors ${
                        isPending ? 'border-[#818cf8]/75' : 'border-white/12'
                      }`} />
                      <div className="absolute inset-0 rounded-[24px] bg-[radial-gradient(circle_at_28%_22%,rgba(167,139,250,0.16),transparent_26%),radial-gradient(circle_at_76%_74%,rgba(129,140,248,0.14),transparent_24%)]" />
                      <div className="absolute inset-x-0 bottom-4 flex justify-center">
                        <span className={`rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.24em] transition-all ${
                          isPending
                            ? 'bg-[#818cf8]/20 text-white'
                            : 'bg-white/8 text-white/70'
                        }`}>
                          {isPending ? '已选中' : '轻触选择'}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {revealedCard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[rgba(2,6,23,0.56)] backdrop-blur-md"
            >
              <motion.div
                initial={{ rotateY: 0, scale: 0.94 }}
                animate={{ rotateY: 180, scale: 1 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-[420px] w-[280px] [transform-style:preserve-3d] sm:h-[500px] sm:w-[330px]"
              >
                <div className="glass-panel absolute inset-0 rounded-[30px] bg-[linear-gradient(145deg,rgba(15,23,42,0.82),rgba(15,23,42,0.54))] [backface-visibility:hidden]">
                  <div className="absolute inset-[12px] rounded-[24px] border border-white/12" />
                </div>
                <div className="absolute inset-0 overflow-hidden rounded-[30px] border-2 border-white/30 bg-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <img
                    src={revealedCard.imageUrl}
                    alt={`OH Card ${revealedCard.id}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default StageShuffle;
