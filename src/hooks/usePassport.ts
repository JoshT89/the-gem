import { useEffect, useState } from 'react';

export type StampStatus = 'none' | 'bucket' | 'visited';

export interface PassportState {
  stamps: Record<string, StampStatus>;
  notes: Record<string, string>;
  explorerName: string;
}

const STORAGE_KEY = 'shire_and_hearth_passport_v1';

const DEFAULT_STATE: PassportState = {
  stamps: {
    yorkshire: 'visited',
    cornwall: 'bucket',
    northumberland: 'bucket',
  },
  notes: {
    yorkshire: 'Malham Cove sunrise + steak pie at The Lister Arms!',
  },
  explorerName: 'British Rambler',
};

export interface ExplorerRank {
  title: string;
  nextAt: number | null;
  badge: string;
}

export function getExplorerRank(visitedCount: number): ExplorerRank {
  if (visitedCount >= 18) return { title: 'Grand Keeper of the Shires', nextAt: null, badge: '👑' };
  if (visitedCount >= 12) return { title: 'Master of the Four Nations', nextAt: 18, badge: '🗺️' };
  if (visitedCount >= 7) return { title: 'Fireside Pub Connoisseur', nextAt: 12, badge: '🔥' };
  if (visitedCount >= 4) return { title: 'Muddy-Boots Trailblazer', nextAt: 7, badge: '🥾' };
  if (visitedCount >= 1) return { title: 'Weekend Rambler', nextAt: 4, badge: '🧭' };
  return { title: 'Armchair Dreamer', nextAt: 1, badge: '☕' };
}

export function usePassport() {
  const [state, setState] = useState<PassportState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PassportState>;
        return {
          stamps: parsed.stamps ?? DEFAULT_STATE.stamps,
          notes: parsed.notes ?? DEFAULT_STATE.notes,
          explorerName: parsed.explorerName ?? DEFAULT_STATE.explorerName,
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const getStatus = (countyId: string): StampStatus => state.stamps[countyId] ?? 'none';

  const setStamp = (countyId: string, status: StampStatus) => {
    setState((prev) => ({
      ...prev,
      stamps: { ...prev.stamps, [countyId]: status },
    }));
  };

  const cycleStamp = (countyId: string): StampStatus => {
    const current = getStatus(countyId);
    const next: StampStatus = current === 'none' ? 'bucket' : current === 'bucket' ? 'visited' : 'none';
    setStamp(countyId, next);
    return next;
  };

  const setNote = (countyId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [countyId]: note },
    }));
  };

  const setExplorerName = (name: string) => {
    setState((prev) => ({ ...prev, explorerName: name }));
  };

  const visitedCount = Object.values(state.stamps).filter((s) => s === 'visited').length;
  const bucketCount = Object.values(state.stamps).filter((s) => s === 'bucket').length;
  const rank = getExplorerRank(visitedCount);

  return {
    state,
    getStatus,
    setStamp,
    cycleStamp,
    setNote,
    setExplorerName,
    visitedCount,
    bucketCount,
    rank,
  };
}
