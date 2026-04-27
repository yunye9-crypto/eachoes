import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MemoryRecord } from '../types';
import { BookOpen, ChevronDown, Clock3, X } from 'lucide-react';

interface Props {
  open: boolean;
  records: MemoryRecord[];
  onClose: () => void;
}

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

const MemoryDrawer: React.FC<Props> = ({ open, records, onClose }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[rgba(2,6,23,0.56)] backdrop-blur-md"
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="glass-panel fixed right-0 top-0 z-50 flex h-full w-full max-w-2xl flex-col rounded-none border-l p-5 shadow-[-24px_0_80px_rgba(2,6,23,0.34)] sm:p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 text-[#c7d2fe]">
                  <BookOpen className="h-5 w-5" />
                  <p className="text-xs uppercase tracking-[0.42em]">Memory Drawer</p>
                </div>
                <h2 className="mt-3 font-serif text-3xl text-main">记忆抽屉</h2>
              </div>

              <button
                onClick={onClose}
                className="rounded-full border border-white/10 bg-white/6 p-3 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="关闭记忆抽屉"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="glass-panel mb-6 rounded-[24px] p-4 text-sm leading-7 text-soft">
              每一次抽卡与书写，都会在这里留下痕迹。它们不会离开浏览器，也不会离开你。
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {records.length === 0 && (
                <div className="glass-panel rounded-[24px] border-dashed p-6 text-center text-white/52">
                  还没有保存的探索记录。完成一次完整的抽卡与日记之后，这里会慢慢充实起来。
                </div>
              )}

              {records.map((record) => {
                const expanded = expandedId === record.id;

                return (
                  <motion.article
                    layout
                    key={record.id}
                    className="glass-panel overflow-hidden rounded-[26px]"
                  >
                    <button
                      onClick={() => setExpandedId(expanded ? null : record.id)}
                      className="flex w-full items-start gap-4 p-4 text-left sm:p-5"
                    >
                      <img
                        src={record.cardImage}
                        alt={`OH Card ${record.cardId}`}
                        className="h-24 w-16 shrink-0 rounded-[14px] border border-white/12 object-cover shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
                        loading="lazy"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-[#c7d2fe]">
                          <Clock3 className="h-3.5 w-3.5" />
                          <span className="tracking-[0.22em]">{formatDate(record.date)}</span>
                        </div>

                        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/38">
                          Card #{record.cardId}
                        </p>
                        <p className="mt-3 line-clamp-2 font-serif text-xl leading-8 text-main">
                          {record.initialConfusion || '那些未命名的困惑'}
                        </p>
                      </div>

                      <motion.div
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-1 rounded-full border border-white/10 bg-white/6 p-2 text-white/60"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          key="detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          className="overflow-hidden border-t border-white/8"
                        >
                          <div className="space-y-4 p-4 pt-5 sm:p-5">
                            {record.qaList.map((item, index) => (
                              <div
                                key={item.id}
                                className="glass-panel rounded-[20px] p-4"
                              >
                                <p className="text-xs uppercase tracking-[0.28em] text-white/38">
                                  第 {index + 1} 问
                                </p>
                                <p className="mt-3 font-serif text-lg leading-8 text-main">
                                  {item.question}
                                </p>
                                <p className="mt-3 text-sm leading-7 text-soft">
                                  {item.answer}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MemoryDrawer;
