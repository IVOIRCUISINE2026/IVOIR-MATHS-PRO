import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  facebookProfile?: string | null;
  schoolLevel?: string;
}

export interface AuthActionResult {
  ok: boolean;
  code?: string;
  error?: string;
  user?: AppUser;
  prefill?: {
    email?: string;
    displayName?: string;
  };
}

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  registerAccount: (input: {
    displayName: string;
    email: string;
    facebookProfile?: string;
    password: string;
    schoolLevel?: string;
  }) => Promise<AuthActionResult>;
  loginAccount: (input: {
    identifier: string;
    password: string;
    loginMethod?: 'email' | 'facebook';
  }) => Promise<AuthActionResult>;
  signInWithGoogle: (
    mode?: 'login' | 'register',
    facebookProfile?: string
  ) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [customUser, setCustomUser] = useState<AppUser | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const parseApiResponse = async (res: Response) => {
    const text = await res.text();
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  };

  const registerAccount = useCallback(
    async (input: {
      displayName: string;
      email: string;
      facebookProfile?: string;
      password: string;
      schoolLevel?: string;
    }): Promise<AuthActionResult> => {
      setAuthError(null);
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        const data = await parseApiResponse(res);
        if (!res.ok) {
          const msg =
            data?.error ||
            `Impossible de finaliser l’inscription (erreur serveur ${res.status}).`;
          setAuthError(msg);
          return { ok: false, error: msg, code: data?.code };
        }
        if (!data?.user) {
          const msg = 'Réponse inattendue du serveur lors de l’inscription.';
          setAuthError(msg);
          return { ok: false, error: msg };
        }
        setCustomUser(data.user);
        setSessionToken(data.token);
        return { ok: true, user: data.user };
      } catch {
        const msg = 'Connexion au serveur impossible. Vérifie ta connexion internet pour t’inscrire.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const loginAccount = useCallback(
    async (input: {
      identifier: string;
      password: string;
      loginMethod?: 'email' | 'facebook';
    }): Promise<AuthActionResult> => {
      setAuthError(null);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        const data = await parseApiResponse(res);
        if (!res.ok) {
          const msg =
            data?.error ||
            `Impossible de te connecter (erreur serveur ${res.status}).`;
          setAuthError(msg);
          return { ok: false, error: msg, code: data?.code };
        }
        if (!data?.user) {
          const msg = 'Réponse inattendue du serveur lors de la connexion.';
          setAuthError(msg);
          return { ok: false, error: msg };
        }
        setCustomUser(data.user);
        setSessionToken(data.token);
        return { ok: true, user: data.user };
      } catch {
        const msg = 'Connexion au serveur impossible. Vérifie ta connexion internet.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const signInWithGoogle = useCallback(
    async (
      modeArg?: 'login' | 'register',
      facebookProfile?: string
    ): Promise<AuthActionResult> => {
      const mode = modeArg === 'login' || modeArg === 'register' ? modeArg : 'register';
      setAuthError(null);
      try {
        const cred = await signInWithPopup(auth, googleAuthProvider);
        const idToken = await cred.user.getIdToken();
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            mode,
            facebookProfile: typeof facebookProfile === 'string' ? facebookProfile : undefined,
          }),
        });
        const data = await parseApiResponse(res);
        if (!res.ok) {
          if (data?.code === 'USER_NOT_REGISTERED') {
            await signOut(auth).catch(() => {});
          }
          const msg =
            data?.error ||
            `Erreur de connexion Google (erreur serveur ${res.status}).`;
          setAuthError(msg);
          return {
            ok: false,
            error: msg,
            code: data?.code,
            prefill: data?.prefill,
          };
        }
        if (!data?.user) {
          const msg = 'Réponse inattendue du serveur lors de la connexion Google.';
          setAuthError(msg);
          return { ok: false, error: msg };
        }
        setCustomUser(data.user);
        setSessionToken(null);
        return { ok: true, user: data.user };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Erreur de connexion Google.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setAuthError(null);
    setCustomUser(null);
    setSessionToken(null);
    if (auth.currentUser) {
      await signOut(auth).catch(() => {});
    }
  }, []);

  const getIdToken = useCallback(async () => {
    if (sessionToken) return sessionToken;
    if (!auth.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }, [sessionToken]);

  const user = useMemo<AppUser | null>(() => {
    if (customUser) return customUser;
    if (firebaseUser) {
      return {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: firebaseUser.displayName || "Élève IVOIR'MATHS",
      };
    }
    return null;
  }, [customUser, firebaseUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        clearAuthError,
        registerAccount,
        loginAccount,
        signInWithGoogle,
        logout,
        getIdToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
