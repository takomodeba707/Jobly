import { useCallback, useEffect, useState } from 'react';
import {
  LEVEL_6_INITIAL_REVENUE,
  LEVEL_6_MAX_REVENUE,
  LEVEL_7_SLIDERS,
  LEVELS,
} from '../config/levels';

const STORAGE_KEY = 'jobly_pitch_game_session_v1';

export type ScreenMode = 'title' | 'playing';

export interface GameSessionState {
  sessionMode: 'guest';
  xp: number;
  currentLevel: number;
  unlockedLevel: number;
  completedLevels: number[];
  level1Conflicts: string[];
  level1Choice: string | null;
  level2Clues: string[];
  level3Filters: string[];
  level4Advantages: string[];
  level4Competitors: string[];
  level5Channels: string[];
  level5Budget: Record<string, number>;
  level6Revenue: number;
  level6Expenses: Record<string, number>;
  level7Grant: Record<string, number>;
  muted: boolean;
}

const DEFAULT_LEVEL6_EXPENSES: Record<string, number> = {
  server: 1,
  verification: 1,
  support: 1,
};

const DEFAULT_LEVEL7_GRANT: Record<string, number> = {
  product: LEVEL_7_SLIDERS[0].initial,
  marketing: LEVEL_7_SLIDERS[1].initial,
  operations: LEVEL_7_SLIDERS[2].initial,
};

const DEFAULT_LEVEL5_BUDGET: Record<string, number> = {
  'feed-boost': 0,
  'video-ads': 0,
  banners: 0,
  campaigns: 0,
  subscriptions: 0,
};

const DEFAULT_STATE: GameSessionState = {
  sessionMode: 'guest',
  xp: 0,
  currentLevel: 1,
  unlockedLevel: 1,
  completedLevels: [],
  level1Conflicts: [],
  level1Choice: null,
  level2Clues: [],
  level3Filters: [],
  level4Advantages: [],
  level4Competitors: [],
  level5Channels: [],
  level5Budget: { ...DEFAULT_LEVEL5_BUDGET },
  level6Revenue: LEVEL_6_INITIAL_REVENUE,
  level6Expenses: { ...DEFAULT_LEVEL6_EXPENSES },
  level7Grant: { ...DEFAULT_LEVEL7_GRANT },
  muted: false,
};

function sanitizeStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(raw.filter((id): id is string => typeof id === 'string'))
  );
}

function sanitizeMap(
  raw: unknown,
  defaults: Record<string, number>,
  max: number
): Record<string, number> {
  const result = { ...defaults };
  if (!raw || typeof raw !== 'object') return result;
  const obj = raw as Record<string, unknown>;
  for (const key of Object.keys(defaults)) {
    const val = obj[key];
    if (typeof val === 'number' && Number.isFinite(val) && val >= 0 && val <= max) {
      result[key] = Math.floor(val);
    }
  }
  return result;
}

function sanitizeState(raw: unknown): GameSessionState {
  if (!raw || typeof raw !== 'object') return DEFAULT_STATE;
  const obj = raw as Partial<GameSessionState>;
  const clampLevel = (n: unknown, fallback: number) =>
    typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= LEVELS.length
      ? n
      : fallback;

  return {
    sessionMode: 'guest',
    xp: typeof obj.xp === 'number' && obj.xp >= 0 ? Math.floor(obj.xp) : 0,
    currentLevel: clampLevel(obj.currentLevel, 1),
    unlockedLevel: clampLevel(obj.unlockedLevel, 1),
    completedLevels: Array.isArray(obj.completedLevels)
      ? Array.from(
          new Set(
            obj.completedLevels.filter(
              (n): n is number =>
                typeof n === 'number' && n >= 1 && n <= LEVELS.length
            )
          )
        )
      : [],
    level1Conflicts: sanitizeStringArray(obj.level1Conflicts),
    level1Choice:
      typeof obj.level1Choice === 'string' ? obj.level1Choice : null,
    level2Clues: sanitizeStringArray(obj.level2Clues),
    level3Filters: sanitizeStringArray(obj.level3Filters),
    level4Advantages: sanitizeStringArray(obj.level4Advantages),
    level4Competitors: sanitizeStringArray(obj.level4Competitors),
    level5Channels: sanitizeStringArray(obj.level5Channels),
    level5Budget: sanitizeMap(obj.level5Budget, DEFAULT_LEVEL5_BUDGET, 10000),
    level6Revenue:
      typeof obj.level6Revenue === 'number' &&
      obj.level6Revenue >= 0 &&
      obj.level6Revenue <= LEVEL_6_MAX_REVENUE
        ? Math.floor(obj.level6Revenue)
        : LEVEL_6_INITIAL_REVENUE,
    level6Expenses: sanitizeMap(obj.level6Expenses, DEFAULT_LEVEL6_EXPENSES, 2),
    level7Grant: sanitizeMap(obj.level7Grant, DEFAULT_LEVEL7_GRANT, 20000),
    muted: Boolean(obj.muted),
  };
}

function loadSession(): GameSessionState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_STATE;
    return sanitizeState(JSON.parse(saved));
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameSession() {
  const [state, setState] = useState<GameSessionState>(() => loadSession());
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [completionModalLevel, setCompletionModalLevel] = useState<number | null>(
    null
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const startGame = useCallback(() => {
    setScreen('playing');
  }, []);

  const goToTitle = useCallback(() => {
    setCompletionModalLevel(null);
    setScreen('title');
  }, []);

  const goToLevel = useCallback((levelId: number) => {
    setState((prev) => {
      if (levelId < 1 || levelId > LEVELS.length) return prev;
      return { ...prev, currentLevel: levelId };
    });
    setCompletionModalLevel(null);
    setScreen('playing');
  }, []);

  const toggleLevel1Conflict = useCallback((slotId: string) => {
    setState((prev) => {
      const exists = prev.level1Conflicts.includes(slotId);
      const nextConflicts = exists
        ? prev.level1Conflicts
        : [...prev.level1Conflicts, slotId];
      return { ...prev, level1Conflicts: nextConflicts };
    });
  }, []);

  const setLevel1Choice = useCallback((choiceId: string) => {
    setState((prev) => ({ ...prev, level1Choice: choiceId }));
  }, []);

  const addLevel2Clue = useCallback((clueId: string) => {
    setState((prev) => {
      if (prev.level2Clues.includes(clueId)) return prev;
      return { ...prev, level2Clues: [...prev.level2Clues, clueId] };
    });
  }, []);

  const addLevel3Filter = useCallback((filterId: string) => {
    setState((prev) => {
      if (prev.level3Filters.includes(filterId)) return prev;
      return { ...prev, level3Filters: [...prev.level3Filters, filterId] };
    });
  }, []);

  const resetLevel3 = useCallback(() => {
    setState((prev) => ({ ...prev, level3Filters: [] }));
  }, []);

  const addLevel4Advantage = useCallback((advId: string) => {
    setState((prev) => {
      if (prev.level4Advantages.includes(advId)) return prev;
      return { ...prev, level4Advantages: [...prev.level4Advantages, advId] };
    });
  }, []);

  const addLevel4Competitor = useCallback((compId: string) => {
    setState((prev) => {
      if (prev.level4Competitors.includes(compId)) return prev;
      return { ...prev, level4Competitors: [...prev.level4Competitors, compId] };
    });
  }, []);

  const resetLevel4 = useCallback(() => {
    setState((prev) => ({
      ...prev,
      level4Advantages: [],
      level4Competitors: [],
    }));
  }, []);

  const toggleLevel5Channel = useCallback((channelId: string) => {
    setState((prev) => {
      const exists = prev.level5Channels.includes(channelId);
      const nextChannels = exists
        ? prev.level5Channels.filter((id) => id !== channelId)
        : [...prev.level5Channels, channelId];
      const nextBudget = { ...prev.level5Budget };
      if (exists) {
        nextBudget[channelId] = 0;
      }
      return {
        ...prev,
        level5Channels: nextChannels,
        level5Budget: nextBudget,
      };
    });
  }, []);

  const setLevel5ChannelBudget = useCallback((channelId: string, amount: number) => {
    setState((prev) => {
      const clamped = Math.max(0, Math.min(10000, Math.floor(amount)));
      const nextBudget = { ...prev.level5Budget, [channelId]: clamped };
      const nextChannels =
        clamped > 0 && !prev.level5Channels.includes(channelId)
          ? [...prev.level5Channels, channelId]
          : clamped === 0
            ? prev.level5Channels.filter((id) => id !== channelId)
            : prev.level5Channels;
      return {
        ...prev,
        level5Channels: nextChannels,
        level5Budget: nextBudget,
      };
    });
  }, []);

  const resetLevel5 = useCallback(() => {
    setState((prev) => ({
      ...prev,
      level5Channels: [],
      level5Budget: { ...DEFAULT_LEVEL5_BUDGET },
    }));
  }, []);

  const setLevel6Revenue = useCallback((amount: number) => {
    setState((prev) => ({
      ...prev,
      level6Revenue: Math.max(
        0,
        Math.min(LEVEL_6_MAX_REVENUE, Math.floor(amount))
      ),
    }));
  }, []);

  const setLevel6Expense = useCallback((expenseId: string, weight: number) => {
    setState((prev) => ({
      ...prev,
      level6Expenses: {
        ...prev.level6Expenses,
        [expenseId]: Math.max(0, Math.min(2, Math.floor(weight))),
      },
    }));
  }, []);

  const setLevel7GrantItem = useCallback((itemId: string, amount: number) => {
    setState((prev) => ({
      ...prev,
      level7Grant: {
        ...prev.level7Grant,
        [itemId]: Math.max(0, Math.min(20000, Math.floor(amount))),
      },
    }));
  }, []);

  const resetLevel7 = useCallback(() => {
    setState((prev) => ({
      ...prev,
      level7Grant: { ...DEFAULT_LEVEL7_GRANT },
    }));
  }, []);

  const completeLevel = useCallback((levelId: number) => {
    const config = LEVELS.find((lvl) => lvl.id === levelId);
    const reward = config?.xpReward ?? 0;

    setState((prev) => {
      const alreadyCompleted = prev.completedLevels.includes(levelId);
      const nextCompleted = alreadyCompleted
        ? prev.completedLevels
        : [...prev.completedLevels, levelId];
      const nextUnlocked = Math.min(
        LEVELS.length,
        Math.max(prev.unlockedLevel, levelId + 1)
      );

      return {
        ...prev,
        xp: alreadyCompleted ? prev.xp : prev.xp + reward,
        unlockedLevel: nextUnlocked,
        completedLevels: nextCompleted,
      };
    });

    setCompletionModalLevel(levelId);
  }, []);

  const dismissCompletionModal = useCallback(() => {
    setCompletionModalLevel(null);
  }, []);

  const advanceFromCompletion = useCallback(() => {
    setCompletionModalLevel((lvl) => {
      if (lvl && lvl < LEVELS.length) {
        setState((prev) => ({ ...prev, currentLevel: lvl + 1 }));
      }
      return null;
    });
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const resetProgress = useCallback(() => {
    setCompletionModalLevel(null);
    setState((prev) => ({ ...DEFAULT_STATE, muted: prev.muted }));
    setScreen('title');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const isLevelUnlocked = useCallback(
    (levelId: number) => levelId <= state.unlockedLevel,
    [state.unlockedLevel]
  );

  return {
    state,
    screen,
    completionModalLevel,
    startGame,
    goToTitle,
    goToLevel,
    toggleLevel1Conflict,
    setLevel1Choice,
    addLevel2Clue,
    addLevel3Filter,
    resetLevel3,
    addLevel4Advantage,
    addLevel4Competitor,
    resetLevel4,
    toggleLevel5Channel,
    setLevel5ChannelBudget,
    resetLevel5,
    setLevel6Revenue,
    setLevel6Expense,
    setLevel7GrantItem,
    resetLevel7,
    completeLevel,
    dismissCompletionModal,
    advanceFromCompletion,
    toggleMute,
    resetProgress,
    isLevelUnlocked,
  };
}
