import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  Clock,
  Heart,
  Lightbulb,
  LogOut,
  Save,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { DAILY_MATH_TIPS, SIGN_RULES } from '../data/categories';
import { Category, Formula } from '../types/math';
import { CategoryIcon } from '../components/BrandLogo';
import { FormulaBox, MathFormula } from '../components/MathFormula';
import { PWAInstallButton } from '../components/PWAInstallButton';

interface HomeViewProps {
  categories: Category[];
  formulas: Formula[];
  favorites: string[];
  recentIds: string[];
  onSelectCategory: (categoryId: string) => void;
  onOpenFormula: (formula: Formula) => void;
  onGoSearch: (initialQuery?: string) => void;
  onGoExercises: () => void;
  onGoTools: () => void;
  onSaveAndQuit: () => Promise<void> | void;
  onQuitWithoutSaving: () => Promise<void> | void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  categories,
  formulas,
  favorites,
  recentIds,
  onSelectCategory,
  onOpenFormula,
  onGoSearch,
  onGoExercises,
  onGoTools,
  onSaveAndQuit,
  onQuitWithoutSaving,
}) => {
  const [quickQuery, setQuickQuery] = useState('');
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isProcessingLogout, setIsProcessingLogout] = useState(false);

  // Deterministic formula & tip of the day based on local calendar day
  const dayIndex = useMemo(() => {
    const now = new Date();
    return Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
  }, []);

  const formulaOfTheDay = useMemo(() => {
    if (formulas.length === 0) return null;
    return formulas[dayIndex % formulas.length];
  }, [formulas, dayIndex]);

  const tipOfTheDay = DAILY_MATH_TIPS[dayIndex % DAILY_MATH_TIPS.length];

  const formulaById = useMemo(() => {
    const map = new Map<string, Formula>();
    formulas.forEach((f) => map.set(f.id, f));
    return map;
  }, [formulas]);

  const categoryById = useMemo(() => {
    const map = new Map<string, Category>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const recentFormulas = useMemo(
    () => recentIds.map((id) => formulaById.get(id)).filter((f): f is Formula => !!f).slice(0, 4),
    [recentIds, formulaById]
  );

  const favoriteFormulas = useMemo(
    () => favorites.map((id) => formulaById.get(id)).filter((f): f is Formula => !!f).slice(0, 4),
    [favorites, formulaById]
  );

  const quickResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return formulas
      .filter((f) => {
        const catName = categoryById.get(f.categoryId)?.name.toLowerCase() || '';
        return (
          f.title.toLowerCase().includes(q) ||
          f.plainSearch.toLowerCase().includes(q) ||
          f.latex.toLowerCase().includes(q) ||
          catName.includes(q)
        );
      })
      .slice(0, 6);
  }, [quickQuery, formulas, categoryById]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGoSearch(quickQuery);
  };

  return (
    <div className="space-y-10">
      {/* Hero + Smart Search + Formula of the Day */}
      <section className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 min-w-0 flex flex-col justify-between rounded-3xl border border-[#138A45]/15 bg-[#F1F8F3] p-5 sm:p-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#087A3A]">
              Côte d’Ivoire · Primaire au Supérieur · Mode hors connexion
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172B20] [text-wrap:balance]">
              Bienvenue sur LES FORMULES MATHS
            </h1>
            <p className="mt-3 max-w-xl text-base text-[#172B20]/80 leading-relaxed">
              Retrouve rapidement toutes les formules mathématiques dont tu as besoin, avec leurs conditions d’application et des exemples corrigés étape par étape.
            </p>

            {/* Instant Smart Search */}
            <form onSubmit={handleSearchSubmit} className="relative mt-6">
              <label htmlFor="home-smart-search" className="sr-only">
                Rechercher une formule, un symbole ou une catégorie
              </label>
              <div className="flex items-center rounded-2xl border border-[#138A45]/25 bg-white px-4 py-2 shadow-xs focus-within:border-[#138A45] focus-within:ring-2 focus-within:ring-[#138A45]/20">
                <Search className="w-5 h-5 shrink-0 text-[#138A45]" />
                <input
                  id="home-smart-search"
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Rechercher : Δ, ln(ab), Pythagore, dérivée, volume..."
                  className="ml-3 w-full bg-transparent py-2 text-sm text-[#172B20] placeholder:text-[#172B20]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="ml-2 rounded-xl bg-[#138A45] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Rechercher
                </button>
              </div>

              {quickResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-[#138A45]/20 bg-white shadow-xl">
                  <ul className="divide-y divide-[#138A45]/10">
                    {quickResults.map((item) => (
                      <li key={item.id} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            setQuickQuery('');
                            onOpenFormula(item);
                          }}
                          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 px-4 py-3 text-left transition-colors hover:bg-[#F1F8F3] cursor-pointer"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#172B20]">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-[#087A3A]">
                              {categoryById.get(item.categoryId)?.name} · {item.level}
                            </p>
                          </div>
                          <div className="w-full sm:w-auto sm:max-w-[48%] min-w-0 rounded-lg bg-[#F1F8F3] px-2.5 py-1.5 text-xs sm:text-sm text-[#172B20]">
                            <MathFormula latex={item.latex} fit align="left" />
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoExercises}
              className="inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Accéder aux exercices
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onGoTools}
              className="inline-flex items-center gap-2 rounded-xl border border-[#138A45]/25 bg-white px-5 py-3 text-sm font-semibold text-[#087A3A] transition-colors hover:bg-[#A5D6A7]/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Outils & calculatrices
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>

        {/* Formula of the Day — Dominant Focal Anchor Card */}
        {formulaOfTheDay && (
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-7">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087A3A]">
                  <Sparkles className="w-4 h-4 text-[#138A45]" />
                  Formule du jour
                </span>
                <span className="truncate text-xs text-[#172B20]/60">
                  {categoryById.get(formulaOfTheDay.categoryId)?.name} · {formulaOfTheDay.level}
                </span>
              </div>

              <h2 className="mt-2 font-display text-xl font-bold text-[#172B20]">
                {formulaOfTheDay.title}
              </h2>

              <FormulaBox
                latex={formulaOfTheDay.latex}
                variant="hero"
                onClick={() => onOpenFormula(formulaOfTheDay)}
                className="mt-4"
              />

              <p className="mt-4 text-sm text-[#172B20]/80 leading-relaxed">
                <strong className="font-semibold text-[#087A3A]">Validité :</strong>{' '}
                {formulaOfTheDay.conditions}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenFormula(formulaOfTheDay)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#138A45] bg-white px-4 py-2.5 text-sm font-semibold text-[#138A45] transition-colors hover:bg-[#138A45] hover:text-white cursor-pointer"
            >
              Voir variables et exemple corrigé
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* Quick Access to Categories (Green & White Cards) */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#172B20]">
              Catégories de formules
            </h2>
            <p className="mt-1 text-sm text-[#172B20]/70">
              {categories.length} domaines essentiels · {formulas.length} formules vérifiées
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="text-sm font-semibold text-[#138A45] hover:text-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tout parcourir
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat) => {
            const count = formulas.filter((f) => f.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#138A45]/18 bg-white p-5 text-left transition-colors hover:border-[#138A45] hover:bg-[#F1F8F3]/65 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F8F3] text-[#138A45] transition-colors group-hover:bg-[#138A45] group-hover:text-white">
                      <CategoryIcon iconKey={cat.iconKey} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#087A3A] tabular-nums">
                      {count} formule{count > 1 ? 's' : ''}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#172B20] group-hover:text-[#087A3A]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#172B20]/70 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#087A3A]">
                  <span>{cat.levelRange}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sign Rules + Daily Tip */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 min-w-0 rounded-3xl border border-[#138A45]/18 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#172B20]">
              {SIGN_RULES.title}
            </h2>
            <span className="text-xs font-medium text-[#087A3A]">
              Règles de calcul fondamentales
            </span>
          </div>
          <p className="mt-2 text-sm text-[#172B20]/80">{SIGN_RULES.rule}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-2xl bg-[#F1F8F3] p-4">
              <h3 className="text-xs font-semibold text-[#087A3A]">Multiplication</h3>
              <ul className="mt-2.5 space-y-2">
                {SIGN_RULES.multiplication.map((row, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-2 text-sm min-w-0">
                    <span className="shrink-0">
                      <MathFormula latex={row.expr} />
                    </span>
                    <span className="text-xs text-[#172B20]/70 text-right truncate">
                      {row.label.split('=')[1]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 rounded-2xl bg-[#F1F8F3] p-4">
              <h3 className="text-xs font-semibold text-[#087A3A]">Division</h3>
              <ul className="mt-2.5 space-y-2">
                {SIGN_RULES.division.map((row, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-2 text-sm min-w-0">
                    <span className="shrink-0">
                      <MathFormula latex={row.expr} />
                    </span>
                    <span className="text-xs text-[#172B20]/70 text-right truncate">
                      {row.label.split('=')[1]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {SIGN_RULES.examples.map((ex, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#138A45]/15 px-3.5 py-2.5 text-sm min-w-0"
              >
                <span className="shrink-0">
                  <MathFormula latex={ex.expr} />
                </span>
                <span className="text-xs text-[#172B20]/65 text-right">{ex.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-4">
          {/* Conseil mathématique du jour */}
          <div className="rounded-3xl border border-[#138A45]/20 bg-[#138A45] p-6 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#A5D6A7]">
              <Lightbulb className="w-4 h-4" />
              Conseil mathématique du jour
            </div>
            <p className="mt-3 text-base font-medium leading-relaxed text-white">
              {tipOfTheDay}
            </p>
          </div>

          {/* Quick summary of recent & favorites */}
          <div className="rounded-3xl border border-[#138A45]/18 bg-[#F1F8F3] p-5 space-y-4">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold text-[#087A3A]">
                <Clock className="w-4 h-4" />
                Récemment consultées
              </h3>
              {recentFormulas.length === 0 ? (
                <p className="mt-1.5 text-xs text-[#172B20]/65">
                  Ouvre une formule pour la retrouver ici instantanément.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {recentFormulas.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        onClick={() => onOpenFormula(f)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-left text-xs font-medium text-[#172B20] hover:text-[#138A45] cursor-pointer"
                      >
                        <span className="truncate">{f.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#138A45]" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-[#138A45]/10 pt-3">
              <h3 className="flex items-center gap-2 text-xs font-semibold text-[#087A3A]">
                <Heart className="w-4 h-4" />
                Tes favoris ({favorites.length})
              </h3>
              {favoriteFormulas.length === 0 ? (
                <p className="mt-1.5 text-xs text-[#172B20]/65">
                  Ajoute tes formules clés en favoris pour réviser avant les devoirs.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {favoriteFormulas.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        onClick={() => onOpenFormula(f)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-left text-xs font-medium text-[#172B20] hover:text-[#138A45] cursor-pointer"
                      >
                        <span className="truncate">{f.title}</span>
                        <BookmarkCheck className="w-3.5 h-3.5 shrink-0 text-[#138A45]" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Déconnexion section at bottom of Accueil */}
      <section className="rounded-3xl border border-[#138A45]/18 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#172B20]">
            Session d’étude
          </h2>
          <p className="mt-1 text-sm text-[#172B20]/75">
            Revenir à la page de garde en choisissant d’enregistrer ou non tes modifications de session.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowLogoutDialog(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </section>

      {/* Déconnexion Confirmation Modal */}
      {showLogoutDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#138A45]/20 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F1F8F3] text-[#138A45]">
                  <LogOut className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id="logout-dialog-title"
                    className="font-display text-lg font-bold text-[#172B20]"
                  >
                    Déconnexion
                  </h3>
                  <p className="text-xs text-[#172B20]/70">
                    Choisis comment quitter ta session actuelle.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isProcessingLogout}
                onClick={() => setShowLogoutDialog(false)}
                aria-label="Fermer"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#172B20]/60 hover:bg-[#F1F8F3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={isProcessingLogout}
                onClick={async () => {
                  setIsProcessingLogout(true);
                  try {
                    await onSaveAndQuit();
                  } finally {
                    setIsProcessingLogout(false);
                    setShowLogoutDialog(false);
                  }
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#138A45] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#087A3A] disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Sauvegarder et quitter
              </button>

              <button
                type="button"
                disabled={isProcessingLogout}
                onClick={async () => {
                  setIsProcessingLogout(true);
                  try {
                    await onQuitWithoutSaving();
                  } finally {
                    setIsProcessingLogout(false);
                    setShowLogoutDialog(false);
                  }
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:opacity-60 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Quitter sans sauvegarder
              </button>

              <button
                type="button"
                disabled={isProcessingLogout}
                onClick={() => setShowLogoutDialog(false)}
                className="flex w-full items-center justify-center rounded-xl border border-[#138A45]/20 bg-white px-4 py-3 text-sm font-semibold text-[#172B20] transition-colors hover:bg-[#F1F8F3] disabled:opacity-60 cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
