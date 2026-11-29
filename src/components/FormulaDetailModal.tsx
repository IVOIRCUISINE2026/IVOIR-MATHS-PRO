import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Heart,
  RotateCcw,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Category, Formula } from '../types/math';
import { FormulaBox, MathFormula, RichMathText } from './MathFormula';

interface FormulaDetailModalProps {
  formula: Formula | null;
  category?: Category;
  isFavorite: boolean;
  onToggleFavorite: (formulaId: string) => void;
  onClose: () => void;
  onShareFeedback: (msg: string) => void;
}

export const FormulaDetailModal: React.FC<FormulaDetailModalProps> = ({
  formula,
  category,
  isFavorite,
  onToggleFavorite,
  onClose,
  onShareFeedback,
}) => {
  const [revealedSteps, setRevealedSteps] = useState(1);

  useEffect(() => {
    setRevealedSteps(1);
  }, [formula?.id]);

  useEffect(() => {
    if (!formula) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [formula, onClose]);

  if (!formula) return null;

  const totalSteps = formula.example.steps.length;
  const allRevealed = revealedSteps >= totalSteps;

  const handleShare = async () => {
    const shareText = `${formula.title} (${category?.name || 'Maths'})\nFormule : ${formula.plainSearch}\nConditions : ${formula.conditions}\n— IVOIR'MATHS PRO`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `IVOIR'MATHS PRO — ${formula.title}`,
          text: shareText,
        });
        return;
      } catch {
        // Fallback to clipboard below
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      onShareFeedback('Formule copiée dans le presse-papiers !');
    } catch {
      onShareFeedback('Impossible de copier automatiquement.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#172B20]/45 p-0 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="formula-modal-title"
    >
      <div
        className="max-h-[92vh] w-full sm:max-w-2xl overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-2xl border border-[#138A45]/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag affordance on mobile */}
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-[#138A45]/20 sm:hidden" />

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#138A45]/10 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#087A3A]">
              <span>{category?.name || 'Formule'}</span>
              <span aria-hidden="true">·</span>
              <span>{formula.level}</span>
            </div>
            <h2
              id="formula-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#172B20]"
            >
              {formula.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(formula.id)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#138A45] bg-[#138A45] text-white'
                  : 'border-[#138A45]/20 bg-[#F1F8F3] text-[#172B20] hover:border-[#138A45]'
              }`}
              aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#138A45]/20 bg-[#F1F8F3] text-[#172B20] transition-colors hover:border-[#138A45] cursor-pointer"
              aria-label="Partager la formule"
              title="Partager la formule"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-[#172B20]/70 hover:bg-[#F1F8F3] cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-4 sm:p-6">
          {/* Large Formula Display */}
          <FormulaBox latex={formula.latex} variant="hero" />

          {/* Variables */}
          {formula.variables.length > 0 && (
            <section className="min-w-0">
              <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-[#087A3A]">
                <BookOpen className="w-4 h-4 shrink-0" />
                Définition des variables
              </h3>
              <dl className="mt-3 divide-y divide-[#138A45]/10 rounded-xl border border-[#138A45]/15 bg-white">
                {formula.variables.map((v, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-3 min-w-0">
                    <dt className="min-w-[84px] max-w-full shrink-0 font-semibold text-[#087A3A]">
                      <MathFormula latex={v.symbol} fit align="left" />
                    </dt>
                    <dd className="min-w-0 text-sm text-[#172B20]/85 break-words">{v.meaning}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Validity Conditions */}
          <section>
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-[#087A3A]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Conditions d’application
            </h3>
            <p className="mt-2 rounded-xl border border-[#138A45]/15 bg-[#F1F8F3]/65 px-4 py-3 text-sm text-[#172B20] leading-relaxed">
              {formula.conditions}
            </p>
          </section>

          {/* Progressive Worked Example */}
          <section className="rounded-2xl border border-[#138A45]/20 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-[#172B20]">
                Exemple corrigé étape par étape
              </h3>
              <span className="text-xs font-medium text-[#087A3A] tabular-nums">
                {Math.min(revealedSteps, totalSteps)} / {totalSteps} étape{totalSteps > 1 ? 's' : ''}
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-[#172B20]">
              <RichMathText text={formula.example.statement} />
            </p>

            <ol className="mt-4 space-y-2.5">
              {formula.example.steps.slice(0, revealedSteps).map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-[#F1F8F3] px-3.5 py-2.5 text-sm text-[#172B20]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#138A45] text-xs font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 leading-relaxed">
                    <RichMathText text={step} />
                  </div>
                </li>
              ))}
            </ol>

            {allRevealed && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 rounded-xl border border-[#138A45]/30 bg-[#138A45]/8 px-4 py-3 min-w-0">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#087A3A] shrink-0">
                  <Check className="w-4 h-4" />
                  Résultat final
                </span>
                <div className="katex-formula-result min-w-0 w-full sm:w-auto sm:max-w-[70%] font-semibold text-[#172B20]">
                  <MathFormula latex={formula.example.result} fit align="right" className="sm:justify-end justify-start" />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {!allRevealed ? (
                <>
                  <button
                    type="button"
                    onClick={() => setRevealedSteps((s) => Math.min(totalSteps, s + 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#087A3A] cursor-pointer"
                  >
                    Étape suivante
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealedSteps(totalSteps)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#087A3A] transition-colors hover:bg-[#F1F8F3] cursor-pointer"
                  >
                    Tout afficher
                  </button>
                </>
              ) : (
                totalSteps > 1 && (
                  <button
                    type="button"
                    onClick={() => setRevealedSteps(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#087A3A] transition-colors hover:bg-[#F1F8F3] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Revoir étape par étape
                  </button>
                )
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
