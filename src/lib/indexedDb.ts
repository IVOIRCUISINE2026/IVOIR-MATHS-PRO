import {
  Category,
  ExerciseItem,
  Formula,
  QuizQuestion,
  UsageStats,
  UserProfile,
} from '../types/math';

const DB_NAME = 'ivoir_maths_pro_db';
const DB_VERSION = 1;
const STORE_NAME = 'app_state';
const LS_FALLBACK_KEY = 'ivoir_maths_pro_fallback_v1';

export interface HistoryEntry {
  formulaId: string;
  viewedAt: number;
}

export interface QuizScoreRecord {
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  lastAttemptAt: number;
}

export interface PersistedAppState {
  favorites: string[];
  history: HistoryEntry[];
  masteredIds: string[];
  customCategories: Category[];
  customFormulas: Formula[];
  editedFormulas: Record<string, Formula>;
  deletedFormulaIds: string[];
  customQuizzes: QuizQuestion[];
  customExercises: ExerciseItem[];
  quizScores: Record<string, QuizScoreRecord>;
  profile: UserProfile;
  stats: UsageStats;
}

export const INITIAL_PERSISTED_STATE: PersistedAppState = {
  favorites: [],
  history: [],
  masteredIds: [],
  customCategories: [],
  customFormulas: [],
  editedFormulas: {},
  deletedFormulaIds: [],
  customQuizzes: [],
  customExercises: [],
  quizScores: {},
  profile: {
    name: 'Élève IVOIR’MATHS',
    schoolLevel: 'Lycée',
    dailyGoal: 5,
    updatedAt: Date.now(),
  },
  stats: {
    totalViews: 0,
    categoryViews: {},
    quizzesCompleted: 0,
    bestChallengeScore: 0,
    lastActiveAt: Date.now(),
  },
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB open error'));
  });
}

export async function loadPersistedState(): Promise<PersistedAppState> {
  try {
    const db = await openDatabase();
    return await new Promise<PersistedAppState>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get('state');
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve({ ...INITIAL_PERSISTED_STATE, ...req.result });
        } else {
          const fallbackRaw = localStorage.getItem(LS_FALLBACK_KEY);
          if (fallbackRaw) {
            try {
              resolve({ ...INITIAL_PERSISTED_STATE, ...JSON.parse(fallbackRaw) });
              return;
            } catch {
              // ignore corrupt localStorage
            }
          }
          resolve(INITIAL_PERSISTED_STATE);
        }
      };
      req.onerror = () => resolve(INITIAL_PERSISTED_STATE);
    });
  } catch {
    try {
      const fallbackRaw = localStorage.getItem(LS_FALLBACK_KEY);
      if (fallbackRaw) {
        return { ...INITIAL_PERSISTED_STATE, ...JSON.parse(fallbackRaw) };
      }
    } catch {
      // ignore
    }
    return INITIAL_PERSISTED_STATE;
  }
}

export async function savePersistedState(state: PersistedAppState): Promise<void> {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // quota ignored
  }
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, 'state');
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // localStorage already persisted as fallback
  }
}
