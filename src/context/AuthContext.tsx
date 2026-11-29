import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';
import {
  authenticateLocalGoogle,
  hydrateLocalAccounts,
  loginLocalUser,
  registerLocalUser,
} from '../lib/localAuthStore';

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
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    hydrateLocalAccounts().finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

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
        const result = await registerLocalUser(input);
        if (!result.ok || !result.user) {
          const msg = result.error || 'Impossible de finaliser l’inscription.';
          setAuthError(msg);
          return { ok: false, error: msg, code: result.code };
        }
        setUser(result.user);
        return { ok: true, user: result.user };
      } catch {
        const msg = 'Impossible d’enregistrer le compte localement sur cet appareil.';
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
        const result = await loginLocalUser(input);
        if (!result.ok || !result.user) {
          const msg = result.error || 'Impossible de te connecter.';
          setAuthError(msg);
          return { ok: false, error: msg, code: result.code };
        }
        setUser(result.user);
        return { ok: true, user: result.user };
      } catch {
        const msg = 'Erreur lors de la vérification locale du compte.';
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
        const result = await authenticateLocalGoogle({
          uid: cred.user.uid,
          email: cred.user.email || '',
          displayName: cred.user.displayName || undefined,
          mode,
          facebookProfile,
        });

        if (!result.ok || !result.user) {
          if (result.code === 'USER_NOT_REGISTERED') {
            await signOut(auth).catch(() => {});
          }
          const msg = result.error || 'Impossible de poursuivre avec Google.';
          setAuthError(msg);
          return {
            ok: false,
            error: msg,
            code: result.code,
            prefill: result.prefill,
          };
        }

        setUser(result.user);
        return { ok: true, user: result.user };
      } catch (err) {
        const rawCode =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code)
            : '';
        let msg = 'Connexion Google indisponible sur ce domaine. Inscris-toi ou connecte-toi par e-mail ci-dessus.';
        if (rawCode === 'auth/popup-closed-by-user') {
          msg = 'Fenêtre Google fermée avant la fin de la connexion.';
        } else if (rawCode === 'auth/popup-blocked') {
          msg = 'La fenêtre Google a été bloquée par le navigateur. Utilise l’inscription par e-mail ci-dessus.';
        }
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setAuthError(null);
    setUser(null);
    if (auth.currentUser) {
      await signOut(auth).catch(() => {});
    }
  }, []);

  const getIdToken = useCallback(async () => {
    return user ? `local:${user.uid}` : null;
  }, [user]);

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
