import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  onStart: () => void;
}

const StageIntro: React.FC<Props> = ({ onStart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 1.5 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-6 relative z-10"
    >
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          textShadow: [
            '0 0 18px rgba(129,140,248,0.14)',
            '0 0 28px rgba(167,139,250,0.24)',
            '0 0 18px rgba(129,140,248,0.14)',
          ],
        }}
        transition={{ delay: 0.5, duration: 1 }}
        className="font-serif text-5xl md:text-7xl mb-4 tracking-wider text-[rgba(255,255,255,0.92)]"
      >
        内心的回响
      </motion.h1>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          textShadow: [
            '0 0 10px rgba(129,140,248,0.08)',
            '0 0 18px rgba(129,140,248,0.16)',
            '0 0 10px rgba(129,140,248,0.08)',
          ],
        }}
        transition={{ delay: 1, duration: 1 }}
        className="font-sans text-lg md:text-xl mb-12 tracking-widest uppercase text-[rgba(255,255,255,0.72)]"
      >
        Echoes of the Soul
      </motion.p>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          boxShadow: [
            '0 0 0 rgba(129,140,248,0)',
            '0 0 22px rgba(129,140,248,0.08)',
            '0 0 0 rgba(129,140,248,0)',
          ],
        }}
        transition={{ delay: 1.5, duration: 1 }}
        className="glass-panel mb-16 max-w-xl rounded-[28px] px-8 py-6 font-serif text-lg italic leading-relaxed text-[rgba(255,255,255,0.76)]"
      >
        "万物皆有裂痕，那是光照进来的地方。" <br/>
        在这里，透过心灵投射卡，<br/>
        与你的潜意识进行一场静谧的对话。
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.03, borderColor: '#818cf8', boxShadow: '0 0 18px rgba(129,140,248,0.2)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="glass-panel px-10 py-3 rounded-full text-[rgba(255,255,255,0.9)] font-sans tracking-widest transition-all duration-300 hover:bg-[rgba(129,140,248,0.12)]"
      >
        开启旅程
      </motion.button>
    </motion.div>
  );
};

export default StageIntro;
