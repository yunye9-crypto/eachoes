import { CardData, JournalQuestion } from './types';

// Real OH cards should be placed in `public/cards/` with names:
// 1.jpg, 2.jpg, ... 88.jpg
// Using relative paths makes this compatible with GitHub Pages sub-path deployment.
export const CARDS: CardData[] = Array.from({ length: 88 }, (_, i) => ({
  id: i + 1,
  imageUrl: `cards/${i + 1}.jpg`,
  keyword: `OH Card ${i + 1}`
}));

export const JOURNAL_QUESTION_BANK: Record<
  'observation' | 'emotion' | 'integration',
  JournalQuestion[]
> = {
  observation: [
    { id: 'ob-1', stage: 'observation', question: '你第一眼最先被哪一个细节吸引？' },
    { id: 'ob-2', stage: 'observation', question: '这张牌里最安静的一处画面在哪里？' },
    { id: 'ob-3', stage: 'observation', question: '如果把这张图停在一个瞬间，你会选哪一秒？' },
    { id: 'ob-4', stage: 'observation', question: '画面里哪一种颜色、光线或距离感最让你在意？' },
  ],
  emotion: [
    { id: 'em-1', stage: 'emotion', question: '当你凝视这张牌时，心里先升起的是哪一种情绪？' },
    { id: 'em-2', stage: 'emotion', question: '这张牌里哪一部分让你想靠近，哪一部分让你想停住？' },
    { id: 'em-3', stage: 'emotion', question: '如果这幅画面会回应你，它现在像在理解你什么？' },
    { id: 'em-4', stage: 'emotion', question: '这张牌触到的是你心里哪一种未被说出的感觉？' },
  ],
  integration: [
    { id: 'in-1', stage: 'integration', question: '把这张牌带回现实，你最想把哪一个提醒留给自己？' },
    { id: 'in-2', stage: 'integration', question: '此刻这张牌像在邀请你做出哪一个微小而真实的选择？' },
    { id: 'in-3', stage: 'integration', question: '如果答案已经在你心里，它会借这张牌说出怎样一句话？' },
    { id: 'in-4', stage: 'integration', question: '这张牌是否让你重新看见困惑中的某个可能性？' },
  ],
};

export const CLOSING_BLESSINGS = [
  '答案其实早已在你心中。',
  '你看见的，并不只是卡片，而是自己。',
  '顿悟未必喧哗，它常常只是心里轻轻亮了一下。',
  '把这一刻带走，像带走一盏只属于你的微光。',
];

export const AUDIO_SOURCES = {
  shuffle: 'https://assets.mixkit.co/sfx/preview/mixkit-book-page-turn-1007.mp3',
  flip: 'https://assets.mixkit.co/sfx/preview/mixkit-paper-slide-1530.mp3',
} as const;

export const MEMORY_STORAGE_KEY = 'echoes-of-the-soul-memory';
