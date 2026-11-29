import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';

interface CoverLandingPageProps {
  onEnterApp: (identifier?: string) => void;
}

export const CoverLandingPage: React.FC<CoverLandingPageProps> = ({ onEnterApp }) => {
  const { signInWithGoogle, authError } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isConnectingGoogle, setIsConnectingGoogle] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    onEnterApp(identifier.trim() || undefined);
  };

  const handleGoogleLogin = async () => {
    setNotice(null);
    setIsConnectingGoogle(true);
    try {
      const ok = await signInWithGoogle();
      if (ok) {
        onEnterApp(identifier.trim() || undefined);
      }
    } finally {
      setIsConnectingGoogle(false);
    }
  };

  const handleFacebookClick = () => {
    setNotice(
      'La connexion via Facebook n’est pas encore activée. Clique sur « Se connecter » ou utilise Google pour accéder aux formules.'
    );
  };

  const handleForgotPassword = () => {
    setNotice(
      'Accès libre activé : clique directement sur « Se connecter » ou connecte-toi avec Google pour retrouver tes révisions.'
    );
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#5B8AE6] via-[#4777D9] to-[#315BC1] flex items-center justify-center px-2 py-4 sm:px-6 sm:py-8">
      {/* Subtle ambient light behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.22),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl grid items-center gap-8 lg:grid-cols-[1fr_440px] lg:gap-12">
        {/* Desktop Editorial Welcome Column (keeps 1440px desktop rich & balanced) */}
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
            Consulte, comprends et maîtrise l’essentiel du programme de mathématiques, du
            primaire jusqu’au supérieur, avec exemples détaillés, quiz et outils de calcul.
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

        {/* Cover Page Visual Card (Reference Image with Full French Interactive UI & No Apple Symbol) */}
        <div className="mx-auto w-full max-w-[430px] lg:max-w-[440px]">
          <div className="relative w-full overflow-hidden rounded-[32px] bg-[#4A76D6] shadow-[0_24px_60px_rgba(15,35,95,0.45)] ring-1 ring-white/25">
            {/* Reference Illustration Stage (1080 x 1594 aspect ratio) */}
            <div className="relative w-full aspect-[1080/1594] select-none">
              <img
                src="/assets/aistudio/WA_1795959566997_cdc30eec.jpeg"
                alt="Page de garde IVOIR'MATHS PRO"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />

              {/* Top-left corner: Replace screenshot X button with IVOIR'MATHS PRO brand badge */}
              <div className="absolute top-[6.6%] left-[2.2%] h-[7.9%] w-[12.6%] rounded-2xl bg-white/95 shadow-md flex items-center justify-center p-1.5">
                <BrandLogo size={32} />
              </div>

              {/* Top-right corner: Replace screenshot '...' button with French Help/Info trigger */}
              <button
                type="button"
                onClick={() => setShowAbout((prev) => !prev)}
                aria-label="Informations sur l’application"
                className="absolute top-[6.6%] right-[2.2%] h-[7.9%] w-[12.6%] rounded-2xl bg-[#3A65C9]/90 hover:bg-[#2F57B8] text-white shadow-md backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <HelpCircle className="w-5 h-5" />
              </button>

              {/* About popover when clicking the top-right info button */}
              {showAbout && (
                <div className="absolute top-[16%] right-[4%] left-[4%] z-30 rounded-2xl bg-white/98 p-4 text-[#172B20] shadow-xl ring-1 ring-[#165CE0]/15 backdrop-blur-md">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-[#138A45]">
                        IVOIR&apos;MATHS PRO
                      </p>
                      <p className="mt-0.5 text-xs text-[#172B20]/80">
                        Toutes les formules mathématiques à portée de main !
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

              {/* French Title Patch covering "Welcome Back" right below the crown */}
              <div className="absolute top-[17.9%] left-[20%] right-[20%] h-[4.4%] bg-[#F4F6FA] flex items-center justify-center rounded-md">
                <h1 className="font-display text-[19px] sm:text-[23px] font-extrabold tracking-tight text-[#165CE0] leading-none whitespace-nowrap">
                  {mode === 'login' ? 'Bon retour !' : 'Bienvenue !'}
                </h1>
              </div>

              {/* French Subtitle Patch covering "Login to continue your journey" without touching the boy's hair */}
              <div className="absolute top-[22.1%] left-[41.5%] right-[18.2%] h-[2.6%] bg-[#F4F6FA] flex items-center justify-center rounded-sm">
                <p className="text-[9.5px] sm:text-[11px] font-medium text-[#4A5568] leading-none whitespace-nowrap truncate">
                  {mode === 'login'
                    ? 'Connecte-toi pour continuer'
                    : 'Crée ton espace de révision'}
                </p>
              </div>

              {/* Interactive French 3D Form Overlay seamlessly replacing the lower white card & removing Apple icon */}
              <div className="absolute top-[48.8%] left-[16.4%] right-[16.4%] min-h-[41.6%] rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#FAFBFD] via-[#F5F7FC] to-[#EEF2FA] px-3.5 py-3 sm:px-5 sm:py-4 shadow-[0_12px_28px_rgba(18,45,112,0.18),inset_0_2px_3px_rgba(255,255,255,0.95)] flex flex-col justify-between">
                <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-2.5">
                  {/* Email or Username Input */}
                  <div className="relative flex items-center rounded-full bg-white shadow-[0_3px_10px_rgba(22,92,224,0.08),inset_0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 p-1">
                    <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#337BF9] to-[#1A5FE0] text-white shadow-sm">
                      <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={
                        mode === 'login'
                          ? 'E-mail ou nom d’utilisateur'
                          : 'Nom complet ou e-mail'
                      }
                      aria-label="E-mail ou nom d'utilisateur"
                      className="w-full bg-transparent px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#1E293B] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Password Input with Visibility Toggle */}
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
                        showPassword
                          ? 'Masquer le mot de passe'
                          : 'Afficher le mot de passe'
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

                  {/* Forgot Password Link */}
                  <div className="flex justify-end px-1">
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[10px] sm:text-[11px] font-semibold text-[#165CE0] hover:underline cursor-pointer"
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>

                  {/* Primary "Se connecter" CTA Button */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#2B76FA] to-[#1455D8] py-2 sm:py-2.5 px-4 text-xs sm:text-sm font-bold text-white shadow-[0_8px_18px_rgba(20,85,216,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.45)] hover:from-[#226BEE] hover:to-[#0F4AC4] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{mode === 'login' ? 'Se connecter' : 'Créer mon compte'}</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </form>

                {/* Inline Notice or Firebase Auth Error */}
                {(notice || authError) && (
                  <p
                    role="status"
                    className="mt-1.5 rounded-xl bg-[#EAF1FE] px-2.5 py-1.5 text-center text-[10px] font-medium leading-snug text-[#1649B5]"
                  >
                    {notice || authError}
                  </p>
                )}

                {/* Social Continue Section — Apple Symbol Completely Removed */}
                <div className="mt-2 sm:mt-2.5 space-y-2">
                  <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-medium text-slate-500">
                    <span className="h-px flex-1 bg-slate-300/80" />
                    <span className="whitespace-nowrap">ou continuer avec</span>
                    <span className="h-px flex-1 bg-slate-300/80" />
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    {/* Google Sign-In Button */}
                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={isConnectingGoogle}
                      aria-label="Continuer avec Google"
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

                    {/* Facebook Button */}
                    <button
                      type="button"
                      onClick={handleFacebookClick}
                      aria-label="Continuer avec Facebook"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" fill="#1877F2" />
                        <path
                          fill="#FFFFFF"
                          d="M13.6 19v-6.2h2.1l.3-2.4h-2.4V8.9c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H9v2.4h2V19h2.6z"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Sign Up / Login Toggle */}
                  <div className="pt-0.5 text-center text-[10px] sm:text-[11px] font-medium text-slate-600">
                    {mode === 'login' ? (
                      <>
                        <span>Pas encore de compte ? </span>
                        <button
                          type="button"
                          onClick={() => {
                            setMode('register');
                            setNotice(null);
                          }}
                          className="font-bold text-[#165CE0] hover:underline cursor-pointer"
                        >
                          S&apos;inscrire
                        </button>
                      </>
                    ) : (
                      <>
                        <span>Déjà un compte ? </span>
                        <button
                          type="button"
                          onClick={() => {
                            setMode('login');
                            setNotice(null);
                          }}
                          className="font-bold text-[#165CE0] hover:underline cursor-pointer"
                        >
                          Se connecter
                        </button>
                      </>
                    )}
                  </div>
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
