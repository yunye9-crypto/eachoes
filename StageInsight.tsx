import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CLOSING_BLESSINGS, JOURNAL_QUESTION_BANK } from '../constants';
import { CardData, JournalItem, MemoryRecord } from '../types';
import { drawQuestions } from '../utils/ritual';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

interface Props {
  card: CardData;
  initialConfusion: string;
  onReset: () => void;
  onSaveMemory: (record: Omit<MemoryRecord, 'id' | 'date'>) => void;
  onFlipSound: () => void;
}

const stepCopy = [
  '先描述你看见的，不急着解释。',
  '再听听情绪如何回应这张牌。',
  '最后，把目光带回你最初的困惑。',
];

const StageInsight: React.FC<Props> = ({
  card,
  initialConfusion,
  onReset,
  onSaveMemory,
  onFlipSound,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [journal, setJournal] = useState<JournalItem[]>(() =>
    drawQuestions(JOURNAL_QUESTION_BANK).map((item) => ({ ...item, answer: '' }))
  );
  const [completedJournal, setCompletedJournal] = useState<JournalItem[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState<'journal' | 'summary'>('journal');
  const [saved, setSaved] = useState(false);
  const [closingLine] = useState(
    () => CLOSING_BLESSINGS[Math.floor(Math.random() * CLOSING_BLESSINGS.length)]
  );

  useEffect(() => {
    setFlipped(false);
    const flipTimer = window.setTimeout(() => {
      onFlipSound();
      setFlipped(true);
    }, 280);

    return () => window.clearTimeout(flipTimer);
  }, [onFlipSound]);

  useEffect(() => {
    if (mode !== 'summary' || saved || !completedJournal) return;

    onSaveMemory({
      cardId: card.id,
      cardImage: card.imageUrl,
      initialConfusion,
      qaList: completedJournal,
    });
    setSaved(true);
  }, [card.id, card.imageUrl, completedJournal, initialConfusion, mode, onSaveMemory, saved]);

  const currentQuestion = journal[currentIndex];
  const summaryJournal = completedJournal ?? journal;

  const handleNext = () => {
    if (!draft.trim() || !currentQuestion) return;

    const answer = draft.trim();
    const nextJournal = journal.map((item, index) =>
      index === currentIndex ? { ...item, answer } : item
    );

    setJournal(nextJournal);
    setDraft('');

    if (currentIndex === nextJournal.length - 1) {
      setCompletedJournal(nextJournal);
      setMode('summary');
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <section className="relative z-10 min-h-screen px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col gap-8 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex w-full flex-col items-center justify-center lg:w-[38%]"
        >
          <div className="mb-5 text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-[#a5b4fc]">
              The Aha Moment
            </p>
            <h2 className="mt-3 font-serif text-4xl text-main sm:text-5xl">
              与画面慢慢对话
            </h2>
          </div>

          <div className="relative h-[400px] w-[270px] sm:h-[500px] sm:w-[336px] [perspective:1800px]">
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full [transform-style:preserve-3d]"
            >
              <div className="glass-panel absolute inset-0 rounded-[30px] bg-[linear-gradient(145deg,rgba(15,23,42,0.8),rgba(15,23,42,0.52))] shadow-[0_34px_100px_rgba(2,6,23,0.45)] [backface-visibility:hidden]">
                <div className="absolute inset-[12px] rounded-[24px] border border-white/12" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(167,139,250,0.16),transparent_25%),radial-gradient(circle_at_50%_72%,rgba(129,140,248,0.18),transparent_28%)]" />
              </div>

              <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white/80 bg-white shadow-[0_34px_100px_rgba(0,0,0,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <img
                  src={card.imageUrl}
                  alt={`OH Card ${card.id}`}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="glass-panel mt-5 rounded-full px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/60">
            Card #{card.id}
          </div>
        </motion.div>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            {mode === 'journal' && currentQuestion && (
              <motion.div
                key={`journal-${currentQuestion.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="glass-panel rounded-[32px] p-5 sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.42em] text-[#a5b4fc]">
                      Guided Journal
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-main">
                      第 {currentIndex + 1} 问
                    </h3>
                  </div>
                  <div className="glass-panel rounded-full px-3 py-2 text-sm text-white/55">
                    {currentIndex + 1} / {journal.length}
                  </div>
                </div>

                <p className="mb-5 text-base leading-7 text-soft">
                  {stepCopy[currentIndex]}
                </p>

                {currentIndex === 2 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-accent mb-6 rounded-[24px] p-4"
                  >
                    <p className="text-sm leading-7 text-main">
                      结合你最初的困惑：
                      <span className="ml-2 inline-block rounded-full bg-white/10 px-3 py-1 text-main">
                        {initialConfusion || '那些还没说出口的部分'}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-soft">
                      你现在的答案，能回应它吗？
                    </p>
                  </motion.div>
                )}

                <p className="font-serif text-2xl leading-10 text-main">
                  {currentQuestion.question}
                </p>

                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="把浮现出的第一句话留下来。"
                  className="glass-panel mt-6 min-h-40 w-full rounded-[24px] p-5 text-base leading-7 text-main placeholder:text-white/30 focus:border-[#818cf8]/50 focus:outline-none focus:shadow-[0_0_24px_rgba(129,140,248,0.18)]"
                />

                <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-sm text-white/50">
                    不需要完美，真实比完整更重要。
                  </p>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={handleNext}
                    disabled={!draft.trim()}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm uppercase tracking-[0.28em] transition-all ${
                      draft.trim()
                        ? 'border border-[#818cf8]/40 bg-[#818cf8]/14 text-white hover:shadow-[0_0_22px_rgba(129,140,248,0.22)]'
                        : 'cursor-not-allowed border border-white/10 bg-white/5 text-white/28'
                    }`}
                  >
                    {currentIndex === journal.length - 1 ? '进入镜面页' : '下一问'}
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {mode === 'summary' && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel overflow-hidden rounded-[32px]"
              >
                <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:p-8">
                    <p className="text-xs uppercase tracking-[0.42em] text-[#a5b4fc]">
                      Mirror
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-main">
                      顿悟时刻
                    </h3>

                    <div className="mt-6 overflow-hidden rounded-[26px] border border-white/14 bg-white shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
                      <img
                        src={card.imageUrl}
                        alt={`OH Card ${card.id}`}
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </div>

                    <div className="glass-accent mt-5 rounded-[24px] p-4">
                      <p className="text-xs uppercase tracking-[0.32em] text-[#c7d2fe]">
                        你的困惑
                      </p>
                      <p className="mt-3 font-serif text-2xl leading-9 text-main">
                        {initialConfusion || '那些暂时还没有名字的心事'}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 lg:p-8">
                    <div className="flex items-center gap-3 text-[#c7d2fe]">
                      <Sparkles className="h-5 w-5" />
                      <p className="text-xs uppercase tracking-[0.38em]">
                        Your Reflections
                      </p>
                    </div>

                    <div className="mt-6 space-y-5">
                      {summaryJournal.map((item, index) => (
                        <article
                          key={item.id}
                          className="glass-panel rounded-[24px] p-5"
                        >
                          <p className="mt-3 font-serif text-xl leading-8 text-main">
                            {item.question}
                          </p>
                          <p className="mt-3 text-[14px] leading-7 text-white/68">
                            {item.answer}
                          </p>
                        </article>
                      ))}
                    </div>

                    <div className="glass-accent mt-6 rounded-[24px] p-5">
                      <p className="font-serif text-2xl leading-9 text-main">
                        {closingLine}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={onReset}
                        className="inline-flex items-center gap-2 rounded-full border border-[#818cf8]/40 bg-[#818cf8]/14 px-5 py-3 text-sm uppercase tracking-[0.28em] text-white transition-all hover:shadow-[0_0_22px_rgba(129,140,248,0.22)]"
                      >
                        <RotateCcw className="h-4 w-4" />
                        新的旅程
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default StageInsight;
