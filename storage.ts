import { MEMORY_STORAGE_KEY } from '../constants';
import { MemoryRecord } from '../types';

const canUseStorage = (): boolean => typeof window !== 'undefined' && 'localStorage' in window;

export const loadMemoryRecords = (): MemoryRecord[] => {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(MEMORY_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as MemoryRecord[];
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => item && typeof item === 'object')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.warn('Failed to load memory records', error);
    return [];
  }
};

export const saveMemoryRecord = (
  payload: Omit<MemoryRecord, 'id' | 'date'>
): MemoryRecord[] => {
  const nextRecord: MemoryRecord = {
    ...payload,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),
  };

  const nextRecords = [nextRecord, ...loadMemoryRecords()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (canUseStorage()) {
    window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(nextRecords));
  }

  return nextRecords;
};
