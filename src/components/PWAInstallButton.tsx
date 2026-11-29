import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'card' }> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          variant === 'card'
            ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#138A45] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer'
            : 'inline-flex items-center gap-2 rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-xs font-semibold text-[#087A3A] transition-colors hover:bg-[#A5D6A7]/30 whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        Installer l’application
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-xs font-semibold text-[#087A3A] transition-colors hover:bg-[#A5D6A7]/30 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          Installer sur iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl border border-[#138A45]/20 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-[#172B20]">
                  Installer sur iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#172B20]/70 hover:bg-[#F1F8F3] cursor-pointer"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[#172B20]/85 leading-relaxed">
                <li>1. Appuie sur le bouton <strong>Partager</strong> dans la barre Safari.</li>
                <li>2. Fais défiler et sélectionne <strong>Sur l’écran d’accueil</strong>.</li>
                <li>3. Confirme en appuyant sur <strong>Ajouter</strong> pour accéder aux formules hors connexion.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#138A45] py-2.5 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="border-b border-[#138A45]/20 bg-[#F1F8F3] px-4 py-2 text-xs font-medium text-[#087A3A]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <WifiOff className="w-3.5 h-3.5 shrink-0" />
        <span>Mode hors connexion actif — Toutes tes formules, favoris et outils restent disponibles.</span>
      </div>
    </div>
  );
};
