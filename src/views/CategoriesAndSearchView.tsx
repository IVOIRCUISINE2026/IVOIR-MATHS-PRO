import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, Search, X } from 'lucide-react';
import { Category, Formula, MathLevel } from '../types/math';
import { CategoryIcon } from '../components/BrandLogo';
import { FormulaBox } from '../components/MathFormula';

interface CategoriesViewProps {
  categories: Category[];
  formulas: Formula[];
  selectedCategoryId: string | null;
  favorites: string[];
  onSelectCategory: (id: string | null) => void;
  onOpenFormula: (formula: Formula) => void;
  onToggleFavorite: (formulaId: string) => void;
}

const LEVELS: Array<'Tous' | MathLevel> = ['Tous', 'Primaire', 'Collège', 'Lycée', 'Supérieur'];

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  categories,
  formulas,
  selectedCategoryId,
  favorites,
  onSelectCategory,
  onOpenFormula,
  onToggleFavorite,
}) => {
  const [levelFilter, setLevelFilter] = useState<'Tous' | MathLevel>('Tous');

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) || null,
    [categories, selectedCategoryId]
  );

  const visibleFormulas = useMemo(() => {
    return formulas.filter((f) => {
      const catOk =
        !selectedCategoryId || selectedCategoryId === 'all' || f.categoryId === selectedCategoryId;
      const lvlOk = levelFilter === 'Tous' || f.level === levelFilter;
      return catOk && lvlOk;
    });
  }, [formulas, selectedCategoryId, levelFilter]);

  if (!selectedCategoryId) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
            Toutes les catégories
          </h1>
          <p className="mt-1 text-sm text-[#172B20]/75">
            Choisis un chapitre pour consulter chaque formule en grand format, avec variables, conditions et exemple corrigé.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = formulas.filter((f) => f.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#138A45]/20 bg-white p-6 text-left transition-colors hover:border-[#138A45] hover:bg-[#F1F8F3]/70 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F8F3] text-[#138A45] transition-colors group-hover:bg-[#138A45] group-hover:text-white">
                      <CategoryIcon iconKey={cat.iconKey} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#087A3A] tabular-nums">
                      {count} formule{count > 1 ? 's' : ''}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-[#172B20]">
                    {cat.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#172B20]/75 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#138A45]/10 pt-3 text-xs font-medium text-[#087A3A]">
                  <span>{cat.levelRange}</span>
                  <span className="inline-flex items-center gap-1">
                    Ouvrir <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#138A45]/20 bg-[#F1F8F3] text-[#087A3A] hover:bg-[#A5D6A7]/30 cursor-pointer"
            aria-label="Retour aux catégories"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#172B20]">
              {activeCategory ? activeCategory.name : 'Toutes les formules'}
            </h1>
            <p className="text-xs text-[#087A3A]">
              {visibleFormulas.length} formule{visibleFormulas.length > 1 ? 's' : ''} affichée{visibleFormulas.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Level Filter Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F8F3] p-1">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[#138A45] text-white'
                  : 'text-[#172B20]/75 hover:text-[#172B20]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {visibleFormulas.length === 0 ? (
        <div className="rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-8 text-center">
          <p className="text-sm font-medium text-[#172B20]">
            Aucune formule ne correspond au niveau « {levelFilter} » dans cette catégorie.
          </p>
          <button
            type="button"
            onClick={() => setLevelFilter('Tous')}
            className="mt-3 rounded-xl bg-[#138A45] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Afficher tous les niveaux
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleFormulas.map((formula) => {
            const isFav = favorites.includes(formula.id);
            return (
              <div
                key={formula.id}
                className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#138A45]/18 bg-white p-4 sm:p-5 transition-colors hover:border-[#138A45]"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-[#087A3A]">
                        {categories.find((c) => c.id === formula.categoryId)?.name} · {formula.level}
                      </span>
                      <h2 className="mt-0.5 font-display text-base font-bold text-[#172B20]">
                        {formula.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(formula.id)}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#138A45] text-white'
                          : 'bg-[#F1F8F3] text-[#172B20]/65 hover:text-[#138A45]'
                      }`}
                      aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <FormulaBox
                    latex={formula.latex}
                    variant="card"
                    onClick={() => onOpenFormula(formula)}
                    className="mt-3"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-[#172B20]/70">{formula.conditions}</span>
                  <button
                    type="button"
                    onClick={() => onOpenFormula(formula)}
                    className="inline-flex items-center gap-1 font-semibold text-[#138A45] hover:text-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Détails & exemple <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface SearchViewProps {
  categories: Category[];
  formulas: Formula[];
  favorites: string[];
  query: string;
  onQueryChange: (q: string) => void;
  onOpenFormula: (formula: Formula) => void;
  onToggleFavorite: (formulaId: string) => void;
}

const SYMBOL_CHIPS = [
  { label: 'Δ', value: 'Δ' },
  { label: '√', value: 'sqrt' },
  { label: 'π', value: 'pi' },
  { label: 'ln', value: 'ln' },
  { label: 'eˣ', value: 'e^' },
  { label: 'sin', value: 'sin' },
  { label: 'cos', value: 'cos' },
  { label: 'tan', value: 'tan' },
  { label: 'Σ', value: 'somme' },
  { label: 'x²', value: '^2' },
  { label: 'P(A)', value: 'P(A)' },
  { label: 'det', value: 'determinant' },
];

export const SearchView: React.FC<SearchViewProps> = ({
  categories,
  formulas,
  favorites,
  query,
  onQueryChange,
  onOpenFormula,
  onToggleFavorite,
}) => {
  const [catFilter, setCatFilter] = useState<string>('all');

  const categoryMap = useMemo(() => {
    const map = new Map<string, Category>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return formulas.filter((f) => {
      if (catFilter !== 'all' && f.categoryId !== catFilter) return false;
      if (!q) return true;
      const catName = categoryMap.get(f.categoryId)?.name.toLowerCase() || '';
      const varMatch = f.variables.some(
        (v) => v.symbol.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
      );
      return (
        f.title.toLowerCase().includes(q) ||
        f.plainSearch.toLowerCase().includes(q) ||
        f.latex.toLowerCase().includes(q) ||
        f.conditions.toLowerCase().includes(q) ||
        catName.includes(q) ||
        varMatch
      );
    });
  }, [query, catFilter, formulas, categoryMap]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
          Recherche instantanée
        </h1>
        <p className="mt-1 text-sm text-[#172B20]/75">
          Cherche par nom de formule, symbole mathématique (Δ, √, ln, π) ou chapitre.
        </p>
      </div>

      {/* Search Bar */}
      <div className="rounded-2xl border border-[#138A45]/20 bg-[#F1F8F3] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 flex items-center rounded-xl border border-[#138A45]/25 bg-white px-4">
            <Search className="w-5 h-5 text-[#138A45] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Ex : identité remarquable, discriminant, cos(2x), Pythagore..."
              className="ml-3 w-full py-3 text-sm text-[#172B20] placeholder:text-[#172B20]/45 focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172B20]/60 hover:bg-[#F1F8F3] cursor-pointer"
                aria-label="Effacer la recherche"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            aria-label="Filtrer par catégorie"
            className="rounded-xl border border-[#138A45]/25 bg-white px-4 py-3 text-sm font-medium text-[#172B20] focus:border-[#138A45] focus:outline-none"
          >
            <option value="all">Toutes les catégories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Mathematical Symbol Keys */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-[#087A3A]">Symboles rapides :</span>
          {SYMBOL_CHIPS.map((sym) => (
            <button
              key={sym.label}
              type="button"
              onClick={() => onQueryChange(sym.value)}
              className="rounded-lg border border-[#138A45]/20 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-[#087A3A] hover:bg-[#138A45] hover:text-white transition-colors cursor-pointer"
            >
              {sym.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-medium text-[#087A3A]">
        <span className="tabular-nums">
          {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-[#138A45]/15 bg-white p-8 text-center">
          <p className="text-sm font-medium text-[#172B20]">
            Aucune formule trouvée pour « {query} ».
          </p>
          <p className="mt-1 text-xs text-[#172B20]/65">
            Essaie un mot-clé plus court (ex. aire, racine, dérivée, sin, ln).
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((formula) => {
            const isFav = favorites.includes(formula.id);
            return (
              <div
                key={formula.id}
                className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#138A45]/18 bg-white p-4 sm:p-5 transition-colors hover:border-[#138A45]"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#087A3A]">
                        {categoryMap.get(formula.categoryId)?.name} · {formula.level}
                      </p>
                      <h2 className="mt-0.5 font-display text-base font-bold text-[#172B20]">
                        {formula.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(formula.id)}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#138A45] text-white'
                          : 'bg-[#F1F8F3] text-[#172B20]/65 hover:text-[#138A45]'
                      }`}
                      aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <FormulaBox
                    latex={formula.latex}
                    variant="card"
                    onClick={() => onOpenFormula(formula)}
                    className="mt-3"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-[#172B20]/70">{formula.conditions}</span>
                  <button
                    type="button"
                    onClick={() => onOpenFormula(formula)}
                    className="inline-flex items-center gap-1 font-semibold text-[#138A45] hover:text-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Détails & exemple <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
