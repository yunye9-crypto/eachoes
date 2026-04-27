import { CardData, JournalQuestion, JournalStage } from '../types';

export const shuffleDeck = (deck: CardData[]): CardData[] => {
  const next = [...deck];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  return next;
};

export const splitIntoGroups = <T,>(items: T[], size: number): T[][] => {
  const groups: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    groups.push(items.slice(index, index + size));
  }

  return groups;
};

export const drawQuestions = (
  questionBank: Record<JournalStage, JournalQuestion[]>
): JournalQuestion[] =>
  (Object.keys(questionBank) as JournalStage[]).map((stage) => {
    const pool = questionBank[stage];
    return pool[Math.floor(Math.random() * pool.length)];
  });
