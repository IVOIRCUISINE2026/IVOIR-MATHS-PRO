import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  Mail,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { AppUser, useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';

interface CoverLandingPageProps {
  onEnterApp: (user: AppUser) => void;
}

const FacebookBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M13.6 20v-7h2.3l.35-2.7H13.6V8.6c0-.78.22-1.3 1.33-1.3H16.4V4.9c-.25-.03-1.12-.1-2.13-.1-2.11 0-3.55 1.29-3.55 3.66v1.84H8.4V13h2.32v7h2.88z"
    />
  </svg>
);

export const CoverLandingPage: React.FC<CoverLandingPageProps> = ({ onEnterApp }) => {
  const { registerAccount, loginAccount, signInWithGoogle, authError, clearAuthError } = useAuth();
  const [mode, setMode] = useState<'login' | 'facebook' | 'register'>('login');

  // Login / Facebook fields
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // Registration fields
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [facebookProfile, setFacebookProfile] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const switchMode = (nextMode: 'login' | 'facebook' | 'register') => {
    setMode(nextMode);
    setNotice(null);
    clearAuthError();
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    clearAuthError();

    const trimmedId = identifier.trim();
    if (!trimmedId || !password) {
      setNotice(
        mode === 'facebook'
          ? 'Saisis ton profil Facebook et ton mot de passe, ou inscris-toi d’abord.'
          : 'Saisis ton adresse e-mail (ou profil Facebook) et ton mot de passe.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await loginAccount({
        identifier: trimmedId,
        password,
        loginMethod: mode === 'facebook' ? 'facebook' : 'email',
      });

      if (result.ok && result.user) {
        onEnterApp(result.user);
      } else if (result.code === 'USER_NOT_REGISTERED') {
        if (mode === 'facebook' && !trimmedId.includes('@')) {
          setFacebookProfile(trimmedId);
        } else if (trimmedId.includes('@')) {
          setRegEmail(trimmedId);
        }
        setNotice(
          result.error ||
            'Aucun compte trouvé. Tout nouvel usager doit obligatoirement s’inscrire.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    clearAuthError();

    if (fullName.trim().length < 2) {
      setNotice('Saisis ton nom complet (au moins 2 caractères).');
      return;
    }
    if (!regEmail.trim().includes('@')) {
      setNotice('Saisis une adresse e-mail valide.');
      return;
    }
    if (regPassword.length < 6) {
      setNotice('Choisis un mot de passe d’au moins 6 caractères.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await registerAccount({
        displayName: fullName.trim(),
        email: regEmail.trim(),
        facebookProfile: facebookProfile.trim() || undefined,
        password: regPassword,
      });
      if (result.ok && result.user) {
        onEnterApp(result.user);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleAction = async () => {
    setNotice(null);
    clearAuthError();
    setIsSubmitting(true);
    try {
      const targetMode = mode === 'register' ? 'register' : 'login';
      const result = await signInWithGoogle(
        targetMode,
        mode === 'register' ? facebookProfile.trim() || undefined : undefined
      );
      if (result.ok && result.user) {
        onEnterApp(result.user);
      } else if (result.code === 'USER_NOT_REGISTERED') {
        if (result.prefill?.email) setRegEmail(result.prefill.email);
        if (result.prefill?.displayName) setFullName(result.prefill.displayName);
        setMode('register');
        setNotice(
          'Compte non encore inscrit : complète ton inscription ci-dessous (ou clique sur Google ici pour t’inscrire).'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setNotice(
      'Pour retrouver ton accès, utilise l’adresse e-mail ou le profil Facebook lié lors de ton inscription, ou connecte-toi avec Google si tu es inscrit(e) via Google.'
    );
  };

  const activeMessage = notice || authError;

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#5B8AE6] via-[#4777D9] to-[#315BC1] flex items-center justify-center px-2 py-4 sm:px-6 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.22),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl grid items-center gap-8 lg:grid-cols-[1fr_440px] lg:gap-12">
        {/* Desktop Editorial Welcome Column */}
        <div className="hidden lg:flex flex-col items-start text-white pr-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white p-2 shadow-lg shadow-black/15">
              <BrandLogo size={38} />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">
              IVOIR&apos;MATHS PRO
            </span>
          </div>

          <h2 className="mt-6 font-display text-4xl xl:text-[42px] font-bold leading-[1.15] text-balance">
            Toutes les formules mathématiques à portée de main !
          </h2>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90">
            Inscris-toi gratuitement pour accéder aux 13 chapitres de mathématiques, aux exercices
            corrigés, aux quiz chronométrés et aux outils de calcul scientifique.
          </p>

          <div className="mt-8 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
            <div>
              <div className="flex items-center gap-2 text-white font-display text-xl font-bold tabular-nums">
                <BookOpen className="w-5 h-5 text-[#A5D6A7]" />
                <span>13+</span>
              </div>
              <p className="mt-1 text-xs text-white/80">Chapitres complets</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-white font-display text-xl font-bold tabular-nums">
                <Calculator className="w-5 h-5 text-[#A5D6A7]" />
                <span>7 outils</span>
              </div>
              <p className="mt-1 text-xs text-white/80">Calcul &amp; solveurs</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-white font-display text-xl font-bold">
                <WifiOff className="w-5 h-5 text-[#A5D6A7]" />
                <span>100%</span>
              </div>
              <p className="mt-1 text-xs text-white/80">Hors connexion</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-white/75">
            <span>Conçu en Côte d’Ivoire par Jean Cyrille Ahoret</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">0704002387</span>
          </div>
        </div>

        {/* Cover Page Visual Card (Reference Image with Mandatory Registration & Email/Facebook Login) */}
        <div className="mx-auto w-full max-w-[430px] lg:max-w-[440px]">
          <div className="relative w-full overflow-hidden rounded-[32px] bg-[#3E68CA] shadow-[0_24px_60px_rgba(15,35,95,0.45)] ring-1 ring-white/25 pb-5 sm:pb-6">
            {/* Upper Reference Artwork Stage (1080 x 1594 exact aspect ratio) */}
            <div className="relative w-full aspect-[1080/1594] select-none">
              <img
                src="/assets/aistudio/WA_1795959566997_cdc30eec.jpeg"
                alt="Page de garde IVOIR'MATHS PRO"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />

              {/* Top-left corner: Brand logo replacing screenshot X */}
              <div className="absolute top-[6.6%] left-[2.2%] h-[7.9%] w-[12.6%] rounded-2xl bg-white/95 shadow-md flex items-center justify-center p-1.5">
                <BrandLogo size={32} />
              </div>

              {/* Top-right corner: Info button replacing screenshot '...' */}
              <button
                type="button"
                onClick={() => setShowAbout((prev) => !prev)}
                aria-label="Informations sur l’application"
                className="absolute top-[6.6%] right-[2.2%] h-[7.9%] w-[12.6%] rounded-2xl bg-[#3A65C9]/90 hover:bg-[#2F57B8] text-white shadow-md backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <HelpCircle className="w-5 h-5" />
              </button>

              {showAbout && (
                <div className="absolute top-[16%] right-[4%] left-[4%] z-30 rounded-2xl bg-white/98 p-4 text-[#172B20] shadow-xl ring-1 ring-[#165CE0]/15 backdrop-blur-md">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-[#138A45]">
                        IVOIR&apos;MATHS PRO
                      </p>
                      <p className="mt-0.5 text-xs text-[#172B20]/80">
                        Tout nouvel usager doit s’inscrire sur la page d’accueil. Les membres
                        inscrits peuvent se connecter par e-mail ou profil Facebook.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAbout(false)}
                      className="rounded-lg p-1 text-[#172B20]/60 hover:bg-slate-100 cursor-pointer"
                      aria-label="Fermer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-[#172B20]/70">
                    Concepteur : Jean Cyrille Ahoret · Contact : 0704002387
                  </p>
                </div>
              )}

              {/* French Title Patch covering "Welcome Back" */}
              <div className="absolute top-[17.9%] left-[20%] right-[20%] h-[4.4%] bg-[#F4F6FA] flex items-center justify-center rounded-md">
                <h1 className="font-display text-[19px] sm:text-[23px] font-extrabold tracking-tight text-[#165CE0] leading-none whitespace-nowrap">
                  {mode === 'register' ? 'Inscription' : 'Bon retour !'}
                </h1>
              </div>

              {/* French Subtitle Patch covering "Login to continue your journey" */}
              <div className="absolute top-[22.2%] left-[34%] right-[16%] h-[2.8%] bg-[#F4F6FA] flex items-center justify-center rounded-sm px-1">
                <p className="text-[9px] sm:text-[10.5px] font-medium text-[#4A5568] leading-none whitespace-nowrap truncate">
                  {mode === 'register'
                    ? 'Obligatoire pour accéder à l’app'
                    : mode === 'facebook'
                    ? 'Connexion par profil Facebook'
                    : 'Connecte-toi pour continuer'}
                </p>
              </div>
            </div>

            {/* Flow-based 3D Form Card starting at exact 48.8% image height (-mt-[75.6%]) so it expands cleanly without clipping */}
            <div className="relative z-20 mx-[16.2%] -mt-[75.6%] rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#FAFBFD] via-[#F5F7FC] to-[#EEF2FA] px-3.5 py-3.5 sm:px-5 sm:py-4 shadow-[0_12px_28px_rgba(18,45,112,0.22),inset_0_2px_3px_rgba(255,255,255,0.95)]">
              {mode === 'register' ? (
                <form onSubmit={handleRegisterSubmit} className="space-y-2">
                  {/* Full Name */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#337BF9] to-[#1A5FE0] text-white shadow-sm">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nom complet"
                      aria-label="Nom complet"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#337BF9] to-[#1A5FE0] text-white shadow-sm">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="Adresse e-mail"
                      aria-label="Adresse e-mail"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Optional Facebook Profile for future Facebook login */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-sm">
                      <FacebookBadgeIcon className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="text"
                      value={facebookProfile}
                      onChange={(e) => setFacebookProfile(e.target.value)}
                      placeholder="Profil Facebook (optionnel)"
                      aria-label="Profil Facebook (optionnel)"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Password */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#337BF9] to-[#1A5FE0] text-white shadow-sm">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Mot de passe (6 car. min.)"
                      aria-label="Mot de passe"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                      }
                      className="mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-[#165CE0] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#2B76FA] to-[#1455D8] py-2 sm:py-2.5 px-4 text-xs sm:text-sm font-bold text-white shadow-[0_8px_18px_rgba(20,85,216,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.45)] hover:from-[#226BEE] hover:to-[#0F4AC4] disabled:opacity-60 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Inscription...' : 'S’inscrire et accéder'}</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-2 sm:space-y-2.5">
                  {mode === 'facebook' && (
                    <div className="flex items-center justify-between px-1">
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#165CE0] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        Connexion par e-mail
                      </button>
                      <span className="text-[10px] font-semibold text-[#1877F2]">
                        Profil Facebook
                      </span>
                    </div>
                  )}

                  {/* Email or Facebook Profile Input */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span
                      className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
                        mode === 'facebook'
                          ? 'bg-[#1877F2]'
                          : 'bg-gradient-to-b from-[#337BF9] to-[#1A5FE0]'
                      }`}
                    >
                      {mode === 'facebook' ? (
                        <FacebookBadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : (
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                    </span>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={
                        mode === 'facebook'
                          ? 'Nom ou lien du profil Facebook'
                          : 'E-mail ou profil Facebook'
                      }
                      aria-label={
                        mode === 'facebook'
                          ? 'Nom ou lien du profil Facebook'
                          : 'E-mail ou profil Facebook'
                      }
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Password Input */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#337BF9] to-[#1A5FE0] text-white shadow-sm">
                      <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mot de passe"
                      aria-label="Mot de passe"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                      }
                      className="mr-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-[#165CE0] transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex justify-end px-1">
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[10px] sm:text-[11px] font-semibold text-[#165CE0] hover:underline cursor-pointer"
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#2B76FA] to-[#1455D8] py-2 sm:py-2.5 px-4 text-xs sm:text-sm font-bold text-white shadow-[0_8px_18px_rgba(20,85,216,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.45)] hover:from-[#226BEE] hover:to-[#0F4AC4] disabled:opacity-60 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>
                      {isSubmitting
                        ? 'Vérification...'
                        : mode === 'facebook'
                        ? 'Connexion Facebook'
                        : 'Se connecter'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </form>
              )}

              {/* Validation / Registration Feedback */}
              {activeMessage && (
                <div
                  role="status"
                  className="mt-2 rounded-xl bg-[#EAF1FE] px-2.5 py-2 text-center text-[10px] sm:text-[11px] font-medium leading-snug text-[#1649B5]"
                >
                  <p>{activeMessage}</p>
                  {mode !== 'register' && (
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="mt-1 inline-block font-bold text-[#1455D8] underline cursor-pointer"
                    >
                      S’inscrire maintenant →
                    </button>
                  )}
                </div>
              )}

              {/* Social Continue Section — Apple Symbol Completely Removed */}
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-medium text-slate-500">
                  <span className="h-px flex-1 bg-slate-300/80" />
                  <span className="whitespace-nowrap">
                    {mode === 'register' ? 'ou s’inscrire avec' : 'ou continuer avec'}
                  </span>
                  <span className="h-px flex-1 bg-slate-300/80" />
                </div>

                <div className="flex items-center justify-center gap-4">
                  {/* Google Sign-In / Sign-Up */}
                  <button
                    type="button"
                    onClick={handleGoogleAction}
                    disabled={isSubmitting}
                    aria-label={
                      mode === 'register'
                        ? 'S’inscrire avec Google'
                        : 'Se connecter avec Google'
                    }
                    className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 hover:scale-105 active:scale-95 transition-transform disabled:opacity-60 cursor-pointer"
                  >
                    <svg className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#EA4335"
                        d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
                      />
                      <path
                        fill="#34A853"
                        d="M3.3 7.5l3.2 2.3C7.4 7.7 9.5 6.2 12 6.2c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 8.2 2.2 4.9 4.4 3.3 7.5z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M12 21.8c2.6 0 4.7-.9 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5C4.8 19.6 8.1 21.8 12 21.8z"
                      />
                      <path
                        fill="#4285F4"
                        d="M21.4 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.4-2.1 3.1l2.9 2.4c1.7-1.6 3.2-4.1 3.2-7.8z"
                      />
                    </svg>
                  </button>

                  {/* Facebook Profile Sign-In Button */}
                  <button
                    type="button"
                    onClick={() => switchMode(mode === 'facebook' ? 'login' : 'facebook')}
                    disabled={isSubmitting}
                    aria-label="Se connecter avec son profil Facebook"
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full shadow-[0_4px_12px_rgba(15,23,42,0.12)] ring-1 transition-transform hover:scale-105 active:scale-95 disabled:opacity-60 cursor-pointer ${
                      mode === 'facebook'
                        ? 'bg-[#1877F2] text-white ring-[#1877F2]'
                        : 'bg-white text-[#1877F2] ring-slate-200/80'
                    }`}
                  >
                    <FacebookBadgeIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Sign Up / Login Toggle */}
                <div className="pt-0.5 text-center text-[10px] sm:text-[11px] font-medium text-slate-600">
                  {mode === 'register' ? (
                    <>
                      <span>Déjà inscrit(e) ? </span>
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="font-bold text-[#165CE0] hover:underline cursor-pointer"
                      >
                        Se connecter
                      </button>
                    </>
                  ) : (
                    <>
                      <span>Nouvel usager ? </span>
                      <button
                        type="button"
                        onClick={() => switchMode('register')}
                        className="font-bold text-[#165CE0] hover:underline cursor-pointer"
                      >
                        S&apos;inscrire
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile compact brand signature below card */}
          <p className="mt-3 text-center text-[11px] font-medium text-white/85 lg:hidden">
            IVOIR&apos;MATHS PRO · Toutes les formules mathématiques à portée de main !
          </p>
        </div>
      </div>
    </div>
  );
};
