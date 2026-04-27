export interface CardData {
  id: number;
  imageUrl: string;
  keyword?: string; // Optional keyword for the card
}

export type JournalStage = 'observation' | 'emotion' | 'integration';

export interface JournalQuestion {
  id: string;
  stage: JournalStage;
  question: string;
}

export interface JournalItem extends JournalQuestion {
  answer: string;
}

export interface MemoryRecord {
  id: string;
  date: string;
  cardId: number;
  cardImage: string;
  initialConfusion: string;
  qaList: JournalItem[];
}

export enum AppStage {
  INTRO = 'INTRO',
  BREATHING = 'BREATHING',
  INTENTION = 'INTENTION',
  SHUFFLE = 'SHUFFLE',
  REVEAL = 'REVEAL',
  INSIGHT = 'INSIGHT',
}
