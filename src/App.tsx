import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Compass,
  Heart,
  Home,
  Search,
  User,
} from 'lucide-react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_EXERCISES,
  DEFAULT_FORMULAS,
  DEFAULT_QUIZZES,
} from './data/mathData';
import {
  INITIAL_PERSISTED_STATE,
  PersistedAppState,
  loadPersistedState,
  savePersistedState,
} from './lib/indexedDb';
import {
  AppTab,
  Category,
  ExerciseItem,
  Formula,
  QuizQuestion,
  UserProfile,
} from './types/math';
import { AppUser, useAuth } from './context/AuthContext';
import { BrandLogo } from './components/BrandLogo';
import { CoverLandingPage } from './components/CoverLandingPage';
import { FormulaDetailModal } from './components/FormulaDetailModal';
import { OfflineBanner } from './components/PWAInstallButton';
import { HomeView } from './views/HomeView';
import { CategoriesView, SearchView } from './views/CategoriesAndSearchView';
import { PracticeView } from './views/PracticeView';
import { ToolsView } from './views/ToolsView';
import { FavoritesView, ProfileAndAdminView } from './views/FavoritesAndProfileView';

export default function App() {
  const { user, getIdToken, logout } = useAuth();
  const [state, setState] = useState<PersistedAppState>(INITIAL_PERSISTED_STATE);
  const [hydrated, setHydrated] = useState(false);

  const [hasEnteredApp, setHasEnteredApp] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const sessionSnapshotRef = useRef<PersistedAppState | null>(null);
  const skipNextAutoSaveRef = useRef(false);
  const [activeTab, setActiveTab] = useState<AppTab>('accueil');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFormula, setOpenFormula] = useState<Formula | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadPersistedState().then(async (loaded) => {
      if (!mounted) return;
      setState(loaded);
      setHydrated(true);

      // Fetch shared PostgreSQL catalog additions when online
      if (navigator.onLine) {
        try {
          const res = await fetch('/api/catalog');
          if (res.ok) {
            const catalog = await res.json();
            if (!mounted) return;
            setState((prev) => {
              const serverCategories: Category[] = Array.isArray(catalog.customCategories)
                ? catalog.customCategories
                : [];
              const serverFormulasRaw: Array<Formula & { isDeleted?: boolean }> = Array.isArray(
                catalog.formulasData
              )
                ? catalog.formulasData
                : [];
              const deletedIds = new Set(prev.deletedFormulaIds);
              const editedMap = { ...prev.editedFormulas };
              const customForms = [...prev.customFormulas];

              for (const f of serverFormulasRaw) {
                if (f.isDeleted) {
                  deletedIds.add(f.id);
                } else if (f.id.startsWith('custom-f-')) {
                  if (!customForms.some((cf) => cf.id === f.id)) {
                    customForms.push(f);
                  } else {
                    editedMap[f.id] = f;
                  }
                } else {
                  editedMap[f.id] = f;
                }
              }

              const mergedCats = [...prev.customCategories];
              for (const c of serverCategories) {
                if (!mergedCats.some((mc) => mc.id === c.id)) mergedCats.push(c);
              }

              const serverExs: ExerciseItem[] = Array.isArray(catalog.customExercises)
                ? catalog.customExercises
                : [];
              const mergedExs = [...prev.customExercises];
              for (const ex of serverExs) {
                if (!mergedExs.some((mx) => mx.id === ex.id)) mergedExs.push(ex);
              }

              const serverQzs: QuizQuestion[] = Array.isArray(catalog.customQuizzes)
                ? catalog.customQuizzes
                : [];
              const mergedQzs = [...prev.customQuizzes];
              for (const qz of serverQzs) {
                if (!mergedQzs.some((mq) => mq.id === qz.id)) mergedQzs.push(qz);
              }

              return {
                ...prev,
                customCategories: mergedCats,
                customFormulas: customForms,
                editedFormulas: editedMap,
                deletedFormulaIds: Array.from(deletedIds),
                customExercises: mergedExs,
                customQuizzes: mergedQzs,
              };
            });
          }
        } catch {
          // Offline or unavailable: keep IndexedDB data silently
        }
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Load user progress from PostgreSQL upon Google Sign-In
  useEffect(() => {
    if (!hydrated || !user || !navigator.onLine) return;
    let active = true;
    (async () => {
      try {
        const token = await getIdToken();
        if (!token || !active) return;
        const res = await fetch('/api/user/state', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok || !active) return;
        const data = await res.json();
        if (!active || !data?.progress) return;

        setState((prev) => {
          const cloudFavs: string[] = Array.isArray(data.progress.favorites)
            ? data.progress.favorites
            : [];
          const cloudMastered: string[] = Array.isArray(data.progress.masteredIds)
            ? data.progress.masteredIds
            : [];
          const mergedFavs = Array.from(new Set([...cloudFavs, ...prev.favorites]));
          const mergedMastered = Array.from(new Set([...cloudMastered, ...prev.masteredIds]));
          return {
            ...prev,
            favorites: mergedFavs,
            masteredIds: mergedMastered,
            history:
              prev.history.length > 0
                ? prev.history
                : Array.isArray(data.progress.history)
                ? data.progress.history
                : [],
            quizScores: {
              ...(data.progress.quizScores || {}),
              ...prev.quizScores,
            },
            profile: {
              name: data.user?.displayName || prev.profile.name,
              schoolLevel: data.user?.schoolLevel || prev.profile.schoolLevel,
              dailyGoal: data.user?.dailyGoal || prev.profile.dailyGoal,
              updatedAt: Date.now(),
            },
            stats: {
              totalViews: Math.max(prev.stats.totalViews, data.progress.stats?.totalViews || 0),
              categoryViews: {
                ...(data.progress.stats?.categoryViews || {}),
                ...prev.stats.categoryViews,
              },
              quizzesCompleted: Math.max(
                prev.stats.quizzesCompleted,
                data.progress.stats?.quizzesCompleted || 0
              ),
              bestChallengeScore: Math.max(
                prev.stats.bestChallengeScore,
                data.progress.stats?.bestChallengeScore || 0
              ),
              lastActiveAt: Date.now(),
            },
          };
        });
      } catch {
        // Keep local IndexedDB progress on network failure
      }
    })();
    return () => {
      active = false;
    };
  }, [hydrated, user, getIdToken]);

  // Persist to IndexedDB immediately + sync to PostgreSQL when signed in
  useEffect(() => {
    if (!hydrated) return;
    if (skipNextAutoSaveRef.current) {
      skipNextAutoSaveRef.current = false;
      return;
    }
    savePersistedState(state);

    if (!user || !navigator.onLine) return;
    const timer = window.setTimeout(async () => {
      try {
        const token = await getIdToken();
        if (!token) return;
        await fetch('/api/user/state', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            displayName: state.profile.name,
            schoolLevel: state.profile.schoolLevel,
            dailyGoal: state.profile.dailyGoal,
            favorites: state.favorites,
            history: state.history,
            masteredIds: state.masteredIds,
            quizScores: state.quizScores,
            stats: state.stats,
          }),
        });
      } catch {
        // Offline / retry on next state update
      }
    }, 800);

    return () => window.clearTimeout(timer);
  }, [state, hydrated, user, getIdToken]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2600);
  }, []);

  const categories = useMemo<Category[]>(() => {
    return [...DEFAULT_CATEGORIES, ...state.customCategories].sort((a, b) => a.order - b.order);
  }, [state.customCategories]);

  const formulas = useMemo<Formula[]>(() => {
    const deletedSet = new Set(state.deletedFormulaIds);
    const mergedDefaults = DEFAULT_FORMULAS.filter((f) => !deletedSet.has(f.id)).map(
      (f) => state.editedFormulas[f.id] || f
    );
    const customs = state.customFormulas
      .filter((f) => !deletedSet.has(f.id))
      .map((f) => state.editedFormulas[f.id] || f);
    return [...mergedDefaults, ...customs];
  }, [state.deletedFormulaIds, state.editedFormulas, state.customFormulas]);

  const quizzes = useMemo<QuizQuestion[]>(() => {
    return [...DEFAULT_QUIZZES, ...state.customQuizzes];
  }, [state.customQuizzes]);

  const exercises = useMemo<ExerciseItem[]>(() => {
    return [...DEFAULT_EXERCISES, ...state.customExercises];
  }, [state.customExercises]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, Category>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const handleOpenFormula = useCallback((formula: Formula) => {
    setOpenFormula(formula);
    setState((prev) => {
      const nextHistory = [
        { formulaId: formula.id, viewedAt: Date.now() },
        ...prev.history.filter((h) => h.formulaId !== formula.id),
      ].slice(0, 20);
      return {
        ...prev,
        history: nextHistory,
        stats: {
          ...prev.stats,
          totalViews: prev.stats.totalViews + 1,
          categoryViews: {
            ...prev.stats.categoryViews,
            [formula.categoryId]: (prev.stats.categoryViews[formula.categoryId] || 0) + 1,
          },
          lastActiveAt: Date.now(),
        },
      };
    });
  }, []);

  const handleToggleFavorite = useCallback((formulaId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(formulaId);
      const nextFavs = exists
        ? prev.favorites.filter((id) => id !== formulaId)
        : [formulaId, ...prev.favorites];
      return { ...prev, favorites: nextFavs };
    });
  }, []);

  const handleToggleMastered = useCallback((formulaId: string, mastered: boolean) => {
    setState((prev) => {
      const set = new Set(prev.masteredIds);
      if (mastered) set.add(formulaId);
      else set.delete(formulaId);
      return { ...prev, masteredIds: Array.from(set) };
    });
  }, []);

  const handleRecordQuizResult = useCallback(
    (categoryId: string, score: number, total: number) => {
      setState((prev) => {
        const existing = prev.quizScores[categoryId];
        return {
          ...prev,
          quizScores: {
            ...prev.quizScores,
            [categoryId]: {
              bestScore: existing ? Math.max(existing.bestScore, score) : score,
              totalQuestions: total,
              attempts: (existing?.attempts || 0) + 1,
              lastAttemptAt: Date.now(),
            },
          },
          stats: {
            ...prev.stats,
            quizzesCompleted: prev.stats.quizzesCompleted + 1,
            lastActiveAt: Date.now(),
          },
        };
      });
    },
    []
  );

  const handleRecordChallengeScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        bestChallengeScore: Math.max(prev.stats.bestChallengeScore, score),
        lastActiveAt: Date.now(),
      },
    }));
  }, []);

  const handleExportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ivoir-maths-pro-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Sauvegarde JSON téléchargée !');
  }, [state, showToast]);

  const navigateTab = (tab: AppTab) => {
    setActiveTab(tab);
    if (tab !== 'categories') {
      setSelectedCategoryId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'categories', label: 'Catégories' },
    { id: 'recherche', label: 'Recherche' },
    { id: 'exercices', label: 'Exercices' },
    { id: 'outils', label: 'Outils' },
  ];

  const mobileTabs: Array<{ id: AppTab; label: string; icon: React.ReactNode }> = [
    { id: 'accueil', label: 'Accueil', icon: <Home className="w-5 h-5" /> },
    { id: 'categories', label: 'Catégories', icon: <Compass className="w-5 h-5" /> },
    { id: 'exercices', label: 'Exercices', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'outils', label: 'Outils', icon: <Calculator className="w-5 h-5" /> },
    { id: 'favoris', label: 'Favoris', icon: <Heart className="w-5 h-5" /> },
  ];

  const handleEnterFromCover = useCallback(
    (loggedInUser: AppUser) => {
      sessionSnapshotRef.current = JSON.parse(JSON.stringify(state)) as PersistedAppState;
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          name: loggedInUser.displayName || prev.profile.name,
          schoolLevel: loggedInUser.schoolLevel || prev.profile.schoolLevel,
          updatedAt: Date.now(),
        },
      }));
      setHasEnteredApp(true);
      window.scrollTo({ top: 0 });
    },
    [state]
  );

  const handleSaveAndQuit = useCallback(async () => {
    await savePersistedState(state);
    if (user && navigator.onLine) {
      try {
        const token = await getIdToken();
        if (token) {
          await fetch('/api/user/state', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              displayName: state.profile.name,
              schoolLevel: state.profile.schoolLevel,
              dailyGoal: state.profile.dailyGoal,
              favorites: state.favorites,
              history: state.history,
              masteredIds: state.masteredIds,
              quizScores: state.quizScores,
              stats: state.stats,
            }),
          });
        }
      } catch {
        // Ignore network failure during logout; local IndexedDB is saved
      }
      await logout().catch(() => {});
    }
    setAdminToken(null);
    setActiveTab('accueil');
    setSelectedCategoryId(null);
    setHasEnteredApp(false);
    window.scrollTo({ top: 0 });
  }, [state, user, getIdToken, logout]);

  const handleQuitWithoutSaving = useCallback(async () => {
    const restored = sessionSnapshotRef.current || INITIAL_PERSISTED_STATE;
    skipNextAutoSaveRef.current = true;
    setState(restored);
    await savePersistedState(restored);
    if (user) {
      await logout().catch(() => {});
    }
    setAdminToken(null);
    setActiveTab('accueil');
    setSelectedCategoryId(null);
    setHasEnteredApp(false);
    window.scrollTo({ top: 0 });
  }, [user, logout]);

  if (!hasEnteredApp) {
    return <CoverLandingPage onEnterApp={handleEnterFromCover} />;
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white text-[#172B20]">
      {/* Top Bar — 3-Zone Contract on Desktop, Compact 52px on Mobile */}
      <header className="sticky top-0 z-30 border-b border-[#138A45]/15 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-13 sm:h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line brand lockup */}
          <button
            type="button"
            onClick={() => navigateTab('accueil')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandLogo size={32} />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#172B20] whitespace-nowrap shrink-0">
              IVOIR&apos;MATHS PRO
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links on desktop */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navigation principale">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#138A45] underline underline-offset-8 decoration-2'
                      : 'text-[#172B20]/75 hover:text-[#138A45]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile search/favoris/profil triggers */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTab('recherche')}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl text-[#172B20]/80 hover:bg-[#F1F8F3] cursor-pointer"
              aria-label="Rechercher"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navigateTab('favoris')}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'favoris'
                  ? 'bg-[#A5D6A7]/35 text-[#087A3A]'
                  : 'text-[#172B20]/80 hover:bg-[#F1F8F3]'
              }`}
            >
              <Heart className="w-4 h-4 text-[#138A45]" />
              Favoris
            </button>
            <button
              type="button"
              onClick={() => navigateTab('profil')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'profil'
                  ? 'bg-[#087A3A] text-white'
                  : 'bg-[#138A45] text-white hover:bg-[#087A3A]'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span>Profil</span>
            </button>
          </div>
        </div>
      </header>

      <OfflineBanner />

      {/* Main Content Area */}
      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12">
        {activeTab === 'accueil' && (
          <HomeView
            categories={categories}
            formulas={formulas}
            favorites={state.favorites}
            recentIds={state.history.map((h) => h.formulaId)}
            onSelectCategory={(catId) => {
              setSelectedCategoryId(catId);
              setActiveTab('categories');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenFormula={handleOpenFormula}
            onGoSearch={(q) => {
              setSearchQuery(q || '');
              setActiveTab('recherche');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoExercises={() => navigateTab('exercices')}
            onGoTools={() => navigateTab('outils')}
            onSaveAndQuit={handleSaveAndQuit}
            onQuitWithoutSaving={handleQuitWithoutSaving}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesView
            categories={categories}
            formulas={formulas}
            selectedCategoryId={selectedCategoryId}
            favorites={state.favorites}
            onSelectCategory={setSelectedCategoryId}
            onOpenFormula={handleOpenFormula}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'recherche' && (
          <SearchView
            categories={categories}
            formulas={formulas}
            favorites={state.favorites}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onOpenFormula={handleOpenFormula}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'exercices' && (
          <PracticeView
            categories={categories}
            formulas={formulas}
            quizzes={quizzes}
            exercises={exercises}
            masteredIds={state.masteredIds}
            quizScores={state.quizScores}
            bestChallengeScore={state.stats.bestChallengeScore}
            onToggleMastered={handleToggleMastered}
            onRecordQuizResult={handleRecordQuizResult}
            onRecordChallengeScore={handleRecordChallengeScore}
          />
        )}

        {activeTab === 'outils' && <ToolsView />}

        {activeTab === 'favoris' && (
          <FavoritesView
            categories={categories}
            formulas={formulas}
            favorites={state.favorites}
            history={state.history}
            onOpenFormula={handleOpenFormula}
            onToggleFavorite={handleToggleFavorite}
            onClearHistory={() => setState((prev) => ({ ...prev, history: [] }))}
          />
        )}

        {activeTab === 'profil' && (
          <ProfileAndAdminView
            profile={state.profile}
            stats={state.stats}
            categories={categories}
            formulas={formulas}
            masteredIds={state.masteredIds}
            favoritesCount={state.favorites.length}
            quizScores={state.quizScores}
            onUpdateProfile={(profile: UserProfile) =>
              setState((prev) => ({ ...prev, profile }))
            }
            onExportBackup={handleExportBackup}
            adminToken={adminToken}
            onAdminTokenChange={setAdminToken}
            onAddCategory={async (cat) => {
              setState((prev) => ({
                ...prev,
                customCategories: [...prev.customCategories, cat],
              }));
              const token = await getIdToken();
              if (token && adminToken && navigator.onLine) {
                fetch('/api/admin/categories', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                    'x-admin-token': adminToken,
                  },
                  body: JSON.stringify(cat),
                }).catch(() => {});
              }
            }}
            onSaveFormula={async (formula, isEdit) => {
              setState((prev) => {
                if (isEdit) {
                  return {
                    ...prev,
                    editedFormulas: { ...prev.editedFormulas, [formula.id]: formula },
                  };
                }
                return {
                  ...prev,
                  customFormulas: [formula, ...prev.customFormulas],
                };
              });
              const token = await getIdToken();
              if (token && adminToken && navigator.onLine) {
                fetch('/api/admin/formulas', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                    'x-admin-token': adminToken,
                  },
                  body: JSON.stringify(formula),
                }).catch(() => {});
              }
            }}
            onDeleteFormula={async (formulaId) => {
              setState((prev) => ({
                ...prev,
                deletedFormulaIds: [...prev.deletedFormulaIds, formulaId],
              }));
              const token = await getIdToken();
              if (token && adminToken && navigator.onLine) {
                fetch(`/api/admin/formulas/${encodeURIComponent(formulaId)}`, {
                  method: 'DELETE',
                  headers: {
                    Authorization: `Bearer ${token}`,
                    'x-admin-token': adminToken,
                  },
                }).catch(() => {});
              }
            }}
            onAddExercise={async (ex) => {
              setState((prev) => ({
                ...prev,
                customExercises: [ex, ...prev.customExercises],
              }));
              const token = await getIdToken();
              if (token && adminToken && navigator.onLine) {
                fetch('/api/admin/exercises', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                    'x-admin-token': adminToken,
                  },
                  body: JSON.stringify(ex),
                }).catch(() => {});
              }
            }}
            onAddQuiz={async (quiz) => {
              setState((prev) => ({
                ...prev,
                customQuizzes: [quiz, ...prev.customQuizzes],
              }));
              const token = await getIdToken();
              if (token && adminToken && navigator.onLine) {
                fetch('/api/admin/quizzes', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                    'x-admin-token': adminToken,
                  },
                  body: JSON.stringify(quiz),
                }).catch(() => {});
              }
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#138A45]/15 bg-[#F1F8F3] pb-20 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-6 text-center sm:text-left">
          <div>
            <p className="font-display text-sm font-bold text-[#172B20]">IVOIR&apos;MATHS PRO</p>
            <p className="mt-0.5 text-xs text-[#087A3A]">
              Une formule comprise est un problème à moitié résolu.
            </p>
          </div>
          <div className="text-xs text-[#172B20]/75">
            <span>Concepteur : <strong>Jean Cyrille Ahoret</strong></span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Contact : <strong className="font-mono tabular-nums">0704002387</strong></span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (56px height, thumb-zone anchored) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[#138A45]/15 bg-white/95 backdrop-blur-md pb-safe"
        aria-label="Navigation mobile"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          {mobileTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 h-full cursor-pointer ${
                  active ? 'text-[#138A45] font-semibold' : 'text-[#172B20]/65'
                }`}
              >
                {tab.icon}
                <span className="text-[10px] tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Formula Detail Modal */}
      <FormulaDetailModal
        formula={openFormula}
        category={openFormula ? categoryMap.get(openFormula.categoryId) : undefined}
        isFavorite={openFormula ? state.favorites.includes(openFormula.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setOpenFormula(null)}
        onShareFeedback={showToast}
      />

      {/* Ephemeral Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 right-4 z-50 rounded-xl bg-[#172B20] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
