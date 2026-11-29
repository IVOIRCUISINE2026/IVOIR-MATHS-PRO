import { hashLocalSecret, verifyLocalSecret } from './cryptoLocal';

const ACCOUNTS_LS_KEY = 'ivoir_maths_pro_accounts_v1';
const AUTH_DB_NAME = 'ivoir_maths_pro_auth_db';
const AUTH_STORE = 'accounts';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface LocalUserRecord {
  uid: string;
  email: string;
  facebookProfile: string | null;
  passwordHash: string | null;
  authProvider: 'email' | 'facebook' | 'google';
  displayName: string;
  schoolLevel: string;
  createdAt: number;
}

export interface PublicAppUser {
  uid: string;
  email: string;
  displayName: string;
  facebookProfile?: string | null;
  schoolLevel?: string;
}

export interface LocalAuthResponse {
  ok: boolean;
  code?: string;
  error?: string;
  user?: PublicAppUser;
  prefill?: {
    email?: string;
    displayName?: string;
  };
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizeFacebookProfile(raw: string): string {
  let cleaned = raw.trim().toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\/(www\.|m\.|mbasic\.)?facebook\.com\//, '');
  cleaned = cleaned.split('?')[0].split('#')[0];
  cleaned = cleaned.replace(/^profile\.php/, '').replace(/^@+/, '').replace(/\/+$/, '').trim();
  return cleaned;
}

function generateLocalUid(): string {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return `usr_${window.crypto.randomUUID()}`;
  }
  return `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function toPublicUser(record: LocalUserRecord): PublicAppUser {
  return {
    uid: record.uid,
    email: record.email,
    displayName: record.displayName,
    facebookProfile: record.facebookProfile,
    schoolLevel: record.schoolLevel,
  };
}

function openAuthDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(AUTH_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(AUTH_STORE)) {
        db.createObjectStore(AUTH_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB auth error'));
  });
}

function readAccountsFromLocalStorage(): LocalUserRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveAccounts(records: LocalUserRecord[]): Promise<void> {
  try {
    localStorage.setItem(ACCOUNTS_LS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
  try {
    const db = await openAuthDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(AUTH_STORE, 'readwrite');
      const store = tx.objectStore(AUTH_STORE);
      const req = store.put(records, 'all');
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // localStorage remains active
  }
}

export async function hydrateLocalAccounts(): Promise<LocalUserRecord[]> {
  const fromLs = readAccountsFromLocalStorage();
  try {
    const db = await openAuthDb();
    const fromIdb = await new Promise<LocalUserRecord[]>((resolve) => {
      const tx = db.transaction(AUTH_STORE, 'readonly');
      const store = tx.objectStore(AUTH_STORE);
      const req = store.get('all');
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });

    if (fromIdb.length === 0 && fromLs.length > 0) {
      await saveAccounts(fromLs);
      return fromLs;
    }

    const mergedMap = new Map<string, LocalUserRecord>();
    for (const acc of fromIdb) mergedMap.set(acc.uid, acc);
    for (const acc of fromLs) mergedMap.set(acc.uid, acc);
    const merged = Array.from(mergedMap.values());
    if (merged.length !== fromLs.length) {
      try {
        localStorage.setItem(ACCOUNTS_LS_KEY, JSON.stringify(merged));
      } catch {
        // ignore
      }
    }
    return merged;
  } catch {
    return fromLs;
  }
}

export async function registerLocalUser(input: {
  displayName: string;
  email: string;
  facebookProfile?: string;
  password: string;
  schoolLevel?: string;
}): Promise<LocalAuthResponse> {
  const accounts = await hydrateLocalAccounts();
  const displayName = input.displayName.trim();
  const email = normalizeEmail(input.email);
  const rawFb = (input.facebookProfile || '').trim();
  const facebookProfile = rawFb ? normalizeFacebookProfile(rawFb) : null;
  const password = input.password || '';

  if (displayName.length < 2 || displayName.length > 120) {
    return { ok: false, error: 'Saisis ton nom complet (au moins 2 caractères).' };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Adresse e-mail invalide.' };
  }
  if (password.length < 6 || password.length > 128) {
    return { ok: false, error: 'Le mot de passe doit contenir au moins 6 caractères.' };
  }

  if (accounts.some((acc) => acc.email === email)) {
    return {
      ok: false,
      error: 'Un compte existe déjà avec cette adresse e-mail. Connecte-toi directement.',
    };
  }

  if (facebookProfile && accounts.some((acc) => acc.facebookProfile === facebookProfile)) {
    return {
      ok: false,
      error: 'Ce profil Facebook est déjà associé à un autre compte inscrit.',
    };
  }

  const passwordHash = await hashLocalSecret(password);
  const created: LocalUserRecord = {
    uid: generateLocalUid(),
    email,
    facebookProfile,
    passwordHash,
    authProvider: facebookProfile ? 'facebook' : 'email',
    displayName,
    schoolLevel: input.schoolLevel?.trim() || 'Lycée',
    createdAt: Date.now(),
  };

  await saveAccounts([...accounts, created]);
  return { ok: true, user: toPublicUser(created) };
}

export async function loginLocalUser(input: {
  identifier: string;
  password: string;
  loginMethod?: 'email' | 'facebook';
}): Promise<LocalAuthResponse> {
  const accounts = await hydrateLocalAccounts();
  const identifier = input.identifier.trim();
  const password = input.password || '';
  const loginMethod = input.loginMethod === 'facebook' ? 'facebook' : 'email';

  if (!identifier || !password) {
    return {
      ok: false,
      error:
        loginMethod === 'facebook'
          ? 'Saisis ton profil Facebook et ton mot de passe.'
          : 'Saisis ton adresse e-mail (ou profil Facebook) et ton mot de passe.',
    };
  }

  const emailNorm = normalizeEmail(identifier);
  const fbNorm = normalizeFacebookProfile(identifier);

  const userRecord =
    loginMethod === 'facebook'
      ? accounts.find((acc) => acc.facebookProfile && acc.facebookProfile === fbNorm) ||
        (identifier.includes('@') ? accounts.find((acc) => acc.email === emailNorm) : undefined)
      : accounts.find(
          (acc) =>
            acc.email === emailNorm ||
            (acc.facebookProfile && acc.facebookProfile === (fbNorm || emailNorm))
        );

  if (!userRecord) {
    return {
      ok: false,
      code: 'USER_NOT_REGISTERED',
      error:
        'Aucun compte inscrit trouvé. Tout nouvel usager doit obligatoirement s’inscrire pour accéder à l’application.',
    };
  }

  if (!userRecord.passwordHash) {
    return {
      ok: false,
      error: 'Ce compte utilise la connexion Google. Clique sur l’icône Google ci-dessous.',
    };
  }

  const valid = await verifyLocalSecret(password, userRecord.passwordHash);
  if (!valid) {
    return { ok: false, error: 'Identifiant ou mot de passe incorrect.' };
  }

  return { ok: true, user: toPublicUser(userRecord) };
}

export async function authenticateLocalGoogle(input: {
  uid: string;
  email: string;
  displayName?: string;
  mode: 'login' | 'register';
  facebookProfile?: string;
}): Promise<LocalAuthResponse> {
  const accounts = await hydrateLocalAccounts();
  const email = normalizeEmail(input.email || '');
  const rawFb = (input.facebookProfile || '').trim();
  const facebookProfile = rawFb ? normalizeFacebookProfile(rawFb) : null;

  let existing =
    accounts.find((acc) => acc.uid === input.uid) ||
    (email ? accounts.find((acc) => acc.email === email) : undefined);

  if (!existing && input.mode === 'login') {
    return {
      ok: false,
      code: 'USER_NOT_REGISTERED',
      error:
        'Ce compte Google n’est pas encore inscrit. Tout nouvel usager doit obligatoirement s’inscrire pour accéder à l’application.',
      prefill: {
        email,
        displayName: input.displayName || '',
      },
    };
  }

  if (!existing && input.mode === 'register') {
    if (facebookProfile && accounts.some((acc) => acc.facebookProfile === facebookProfile)) {
      return {
        ok: false,
        error: 'Ce profil Facebook est déjà associé à un autre compte.',
      };
    }

    existing = {
      uid: input.uid,
      email: email || `${input.uid}@ivoirmaths.local`,
      facebookProfile,
      passwordHash: null,
      authProvider: 'google',
      displayName: (input.displayName || '').trim() || "Élève IVOIR'MATHS",
      schoolLevel: 'Lycée',
      createdAt: Date.now(),
    };
    await saveAccounts([...accounts, existing]);
  }

  return { ok: true, user: toPublicUser(existing!) };
}
