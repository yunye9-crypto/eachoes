import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onComplete: (question: string) => void;
}

const StageIntention: React.FC<Props> = ({ onComplete }) => {
  const [question, setQuestion] = useState('');
  const [orbGlow, setOrbGlow] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOrbGlow(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 z-10 relative"
    >
      <div className="mb-8 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.42em] text-[#a5b4fc]">Intention</p>
        <h2 className="font-serif text-4xl text-main sm:text-5xl">写下你内心的困惑</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-soft">
          写下此刻最真实的卡点、拉扯，或者一个尚未成形的感觉。接下来的抽卡，会围绕它展开。
        </p>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          boxShadow: orbGlow
            ? [
                '0 0 0 rgba(129,140,248,0)',
                '0 0 30px rgba(129,140,248,0.22)',
                '0 0 18px rgba(129,140,248,0.14)',
              ]
            : '0 0 0 rgba(129,140,248,0)',
        }}
        transition={{ duration: 0.9, ease: [0.25, 0.8, 0.25, 1] }}
        className="mb-8 w-full max-w-2xl rounded-[28px]"
      >
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="在此写下你的状态，或仅仅是一个关键词..."
          className="glass-panel w-full resize-none rounded-[28px] p-6 font-serif text-xl leading-8 text-main placeholder:text-white/30 transition-all focus:border-[#818cf8]/55 focus:outline-none focus:shadow-[0_0_30px_rgba(129,140,248,0.24)]"
          rows={4}
        />
      </motion.div>

      <button
        onClick={() => onComplete(question)}
        disabled={!question.trim()}
        className={`rounded-full px-8 py-3 font-sans text-sm uppercase tracking-[0.32em] transition-all duration-300 
          ${question.trim() 
            ? 'cursor-pointer border border-[#818cf8]/40 bg-[#818cf8]/14 text-white hover:bg-[#818cf8]/22 hover:shadow-[0_0_20px_rgba(129,140,248,0.22)]' 
            : 'cursor-not-allowed border border-white/10 bg-white/5 text-white/20'}`}
      >
        凝视并继续
      </button>
    </motion.div>
  );
};

export default StageIntention;
