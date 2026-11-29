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

function getUserStateKey(uid?: string): string {
  return uid ? `state_${uid}` : 'state';
}

function getUserLsKey(uid?: string): string {
  return uid ? `${LS_FALLBACK_KEY}_${uid}` : LS_FALLBACK_KEY;
}

interface SharedCatalogSlice {
  customCategories: Category[];
  customFormulas: Formula[];
  editedFormulas: Record<string, Formula>;
  deletedFormulaIds: string[];
  customQuizzes: QuizQuestion[];
  customExercises: ExerciseItem[];
}

const CATALOG_LS_KEY = 'ivoir_maths_pro_catalog_v1';

function extractCatalogSlice(state: Partial<PersistedAppState>): SharedCatalogSlice {
  return {
    customCategories: Array.isArray(state.customCategories) ? state.customCategories : [],
    customFormulas: Array.isArray(state.customFormulas) ? state.customFormulas : [],
    editedFormulas: state.editedFormulas && typeof state.editedFormulas === 'object' ? state.editedFormulas : {},
    deletedFormulaIds: Array.isArray(state.deletedFormulaIds) ? state.deletedFormulaIds : [],
    customQuizzes: Array.isArray(state.customQuizzes) ? state.customQuizzes : [],
    customExercises: Array.isArray(state.customExercises) ? state.customExercises : [],
  };
}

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

function idbGet<T>(db: IDBDatabase, key: string): Promise<T | null> {
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function idbPut(db: IDBDatabase, key: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(value, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

function readLocalStorageJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function loadPersistedState(uid?: string): Promise<PersistedAppState> {
  const userKey = getUserStateKey(uid);
  const lsKey = getUserLsKey(uid);
  const lsUser = readLocalStorageJson<Partial<PersistedAppState>>(lsKey);
  const lsCatalog = readLocalStorageJson<SharedCatalogSlice>(CATALOG_LS_KEY);

  try {
    const db = await openDatabase();
    const idbUser = await idbGet<Partial<PersistedAppState>>(db, userKey);
    const idbCatalog = await idbGet<SharedCatalogSlice>(db, 'shared_catalog');
    const legacyState = uid && !idbUser && !lsUser ? await idbGet<Partial<PersistedAppState>>(db, 'state') : null;

    const userSource = idbUser || lsUser || {};
    const catalogSource =
      idbCatalog ||
      lsCatalog ||
      (legacyState ? extractCatalogSlice(legacyState) : extractCatalogSlice(userSource));

    return {
      ...INITIAL_PERSISTED_STATE,
      ...userSource,
      ...catalogSource,
      profile: {
        ...INITIAL_PERSISTED_STATE.profile,
        ...(userSource.profile || {}),
      },
      stats: {
        ...INITIAL_PERSISTED_STATE.stats,
        ...(userSource.stats || {}),
      },
    };
  } catch {
    const userSource = lsUser || {};
    const catalogSource = lsCatalog || extractCatalogSlice(userSource);
    return {
      ...INITIAL_PERSISTED_STATE,
      ...userSource,
      ...catalogSource,
      profile: {
        ...INITIAL_PERSISTED_STATE.profile,
        ...(userSource.profile || {}),
      },
      stats: {
        ...INITIAL_PERSISTED_STATE.stats,
        ...(userSource.stats || {}),
      },
    };
  }
}

export async function savePersistedState(state: PersistedAppState, uid?: string): Promise<void> {
  const userKey = getUserStateKey(uid);
  const lsKey = getUserLsKey(uid);
  const catalogSlice = extractCatalogSlice(state);

  try {
    localStorage.setItem(lsKey, JSON.stringify(state));
    localStorage.setItem(CATALOG_LS_KEY, JSON.stringify(catalogSlice));
  } catch {
    // quota ignored
  }
  try {
    const db = await openDatabase();
    await Promise.all([
      idbPut(db, userKey, state),
      idbPut(db, 'shared_catalog', catalogSlice),
    ]);
  } catch {
    // localStorage already persisted as fallback
  }
}
