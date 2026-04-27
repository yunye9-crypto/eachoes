import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Background from './components/Background';
import StageIntro from './components/StageIntro';
import StageBreathing from './components/StageBreathing';
import StageIntention from './components/StageIntention';
import StageShuffle from './components/StageShuffle';
import StageInsight from './components/StageInsight';
import MemoryDrawer from './components/MemoryDrawer';
import { AppStage, CardData, MemoryRecord } from './types';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';
import { AUDIO_SOURCES } from './constants';
import { loadMemoryRecords, saveMemoryRecord } from './utils/storage';

const App: React.FC = () => {
  const [renderStage, setRenderStage] = useState<AppStage>(AppStage.INTRO);
  const [stageVisible, setStageVisible] = useState(true);
  const [initialConfusion, setInitialConfusion] = useState('');
  const [drawnCard, setDrawnCard] = useState<CardData | null>(null);
  const [hasUnlockedAudio, setHasUnlockedAudio] = useState(false);
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [historyRecords, setHistoryRecords] = useState<MemoryRecord[]>([]);
  const [backgroundBurstSignal, setBackgroundBurstSignal] = useState(0);
  const shuffleRef = useRef<HTMLAudioElement | null>(null);
  const flipRef = useRef<HTMLAudioElement | null>(null);
  const stageTimerRef = useRef<number | null>(null);

  const STAGE_TRANSITION_MS = 320;

  useEffect(() => {
    const configureAudio = (
      src: string,
      volume: number,
      loop = false
    ): HTMLAudioElement => {
      const audio = new Audio(src);
      audio.loop = loop;
      audio.preload = 'auto';
      audio.volume = volume;
      audio.addEventListener('error', () => {
        console.warn(`Audio failed to load: ${src}`);
      });
      return audio;
    };

    shuffleRef.current = configureAudio(AUDIO_SOURCES.shuffle, 0.24);
    flipRef.current = configureAudio(AUDIO_SOURCES.flip, 0.2);

    return () => {
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
      }

      [shuffleRef.current, flipRef.current].forEach((audio) => {
        if (!audio) return;
        audio.pause();
        audio.src = '';
      });
    };
  }, []);

  const toggleAudio = () => {
    setHasUnlockedAudio((prev) => !prev);
  };

  const playOneShot = (audioRef: React.RefObject<HTMLAudioElement | null>) => {
    if (!hasUnlockedAudio || !audioRef.current) return;

    audioRef.current.currentTime = 0;
    audioRef.current.play().catch((error) => {
      console.warn('Sound effect playback failed', error);
    });
  };

  const playShuffleSound = () => playOneShot(shuffleRef);
  const playFlipSound = () => playOneShot(flipRef);

  const transitionToStage = (nextStage: AppStage) => {
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
    }

    if (nextStage === renderStage && stageVisible) return;
    setStageVisible(false);

    stageTimerRef.current = window.setTimeout(() => {
      setRenderStage(nextStage);
      setStageVisible(true);
      stageTimerRef.current = null;
    }, STAGE_TRANSITION_MS);
  };

  const handleStart = () => {
    setHasUnlockedAudio(true);
    transitionToStage(AppStage.BREATHING);
  };

  const handleBreathingComplete = () => transitionToStage(AppStage.INTENTION);

  const handleIntentionComplete = (q: string) => {
    setInitialConfusion(q);
    transitionToStage(AppStage.SHUFFLE);
  };

  const handleCardDraw = (card: CardData) => {
    setDrawnCard(card);
    transitionToStage(AppStage.INSIGHT);
  };

  const handleReset = () => {
    setInitialConfusion('');
    setDrawnCard(null);
    transitionToStage(AppStage.INTENTION);
  };

  useEffect(() => {
    setHistoryRecords(loadMemoryRecords());
  }, []);

  const handleBackgroundBurst = useCallback(() => {
    setBackgroundBurstSignal((prev) => prev + 1);
  }, []);

  const handleSaveMemory = (record: Omit<MemoryRecord, 'id' | 'date'>) => {
    setHistoryRecords(saveMemoryRecord(record));
  };

  return (
    <div className="relative min-h-screen font-sans text-white overflow-hidden selection:bg-[#d9b779] selection:text-[#102226]">
      <Background burstSignal={backgroundBurstSignal} />
      
      {/* Audio Control */}
      {renderStage !== AppStage.INTRO && (
        <button
          onClick={() => setMemoryOpen(true)}
          className="glass-panel fixed bottom-6 left-6 z-50 rounded-full p-3 text-white/65 transition-all hover:border-[#818cf8]/35 hover:text-white hover:shadow-[0_0_20px_rgba(129,140,248,0.18)]"
          aria-label="打开记忆抽屉"
        >
          <BookOpen size={20} />
        </button>
      )}
      <button 
        onClick={toggleAudio}
        className="glass-panel fixed right-6 top-6 z-50 rounded-full p-3 text-white/75 transition-all hover:border-[#818cf8]/35 hover:text-white hover:shadow-[0_0_20px_rgba(129,140,248,0.2)]"
        aria-label={hasUnlockedAudio ? '关闭音效' : '开启音效'}
      >
        {hasUnlockedAudio ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      <motion.div
        key={renderStage}
        initial={false}
        animate={{ opacity: stageVisible ? 1 : 0, filter: stageVisible ? 'blur(0px)' : 'blur(4px)' }}
        transition={{ duration: STAGE_TRANSITION_MS / 1000, ease: [0.25, 0.8, 0.25, 1] }}
        className="relative min-h-screen"
        style={{ pointerEvents: stageVisible ? 'auto' : 'none' }}
      >
        {renderStage === AppStage.INTRO && (
          <StageIntro key="intro" onStart={handleStart} />
        )}
        
        {renderStage === AppStage.BREATHING && (
          <StageBreathing
            key="breathing"
            onComplete={handleBreathingComplete}
            onBurst={handleBackgroundBurst}
          />
        )}

        {renderStage === AppStage.INTENTION && (
          <StageIntention key="intention" onComplete={handleIntentionComplete} />
        )}

        {renderStage === AppStage.SHUFFLE && (
          <StageShuffle
            key="shuffle"
            onCardDraw={handleCardDraw}
            onShuffleSound={playShuffleSound}
            onFlipSound={playFlipSound}
          />
        )}

        {renderStage === AppStage.INSIGHT && drawnCard && (
          <StageInsight 
            key="insight" 
            card={drawnCard} 
            initialConfusion={initialConfusion} 
            onReset={handleReset} 
            onSaveMemory={handleSaveMemory}
            onFlipSound={playFlipSound}
          />
        )}
      </motion.div>

      <MemoryDrawer
        open={memoryOpen}
        records={historyRecords}
        onClose={() => setMemoryOpen(false)}
      />
    </div>
  );
};

export default App;
