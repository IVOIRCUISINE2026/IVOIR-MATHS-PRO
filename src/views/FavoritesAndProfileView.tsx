import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Clock,
  Download,
  Edit3,
  Heart,
  Lock,
  LogIn,
  LogOut,
  Plus,
  Shield,
  Trash2,
  Unlock,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  Category,
  ExerciseItem,
  Formula,
  MathLevel,
  QuizQuestion,
  UsageStats,
  UserProfile,
} from '../types/math';
import { HistoryEntry, QuizScoreRecord } from '../lib/indexedDb';
import { FormulaBox } from '../components/MathFormula';
import { PWAInstallButton } from '../components/PWAInstallButton';

interface FavoritesViewProps {
  categories: Category[];
  formulas: Formula[];
  favorites: string[];
  history: HistoryEntry[];
  onOpenFormula: (formula: Formula) => void;
  onToggleFavorite: (formulaId: string) => void;
  onClearHistory: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  categories,
  formulas,
  favorites,
  history,
  onOpenFormula,
  onToggleFavorite,
  onClearHistory,
}) => {
  const formulaMap = useMemo(() => {
    const m = new Map<string, Formula>();
    formulas.forEach((f) => m.set(f.id, f));
    return m;
  }, [formulas]);

  const catMap = useMemo(() => {
    const m = new Map<string, Category>();
    categories.forEach((c) => m.set(c.id, c));
    return m;
  }, [categories]);

  const favList = favorites.map((id) => formulaMap.get(id)).filter((f): f is Formula => !!f);
  const histList = history
    .map((h) => ({ ...h, formula: formulaMap.get(h.formulaId) }))
    .filter((h): h is HistoryEntry & { formula: Formula } => !!h.formula);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
          Favoris & historique
        </h1>
        <p className="mt-1 text-sm text-[#172B20]/75">
          Tes formules sauvegardées localement pour réviser rapidement, même sans connexion.
        </p>
      </div>

      {/* Favorites */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#172B20]">
          <Heart className="w-5 h-5 text-[#138A45]" />
          Formules favorites ({favList.length})
        </h2>

        {favList.length === 0 ? (
          <div className="rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-6 text-sm text-[#172B20]/75">
            Aucune formule en favori pour le moment. Appuie sur le cœur d’une formule pour la sauvegarder ici.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {favList.map((f) => (
              <div
                key={f.id}
                className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#138A45]/18 bg-white p-4 sm:p-5 transition-colors hover:border-[#138A45]"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#087A3A]">
                        {catMap.get(f.categoryId)?.name} · {f.level}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#172B20]">
                        {f.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(f.id)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#138A45] text-white cursor-pointer"
                      aria-label="Retirer des favoris"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <FormulaBox
                    latex={f.latex}
                    variant="card"
                    onClick={() => onOpenFormula(f)}
                    className="mt-3"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-[#172B20]/70">{f.conditions}</span>
                  <button
                    type="button"
                    onClick={() => onOpenFormula(f)}
                    className="inline-flex items-center gap-1 font-semibold text-[#138A45] hover:text-[#087A3A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Détails & exemple <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent History */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#172B20]">
            <Clock className="w-5 h-5 text-[#138A45]" />
            Historique de consultation ({histList.length})
          </h2>
          {histList.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
            >
              Effacer l’historique
            </button>
          )}
        </div>

        {histList.length === 0 ? (
          <div className="rounded-2xl border border-[#138A45]/15 bg-white p-6 text-sm text-[#172B20]/70">
            Ton historique de consultation apparaîtra ici.
          </div>
        ) : (
          <ul className="divide-y divide-[#138A45]/10 rounded-2xl border border-[#138A45]/18 bg-white">
            {histList.map((entry) => (
              <li key={`${entry.formulaId}-${entry.viewedAt}`}>
                <button
                  type="button"
                  onClick={() => onOpenFormula(entry.formula)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-[#F1F8F3] cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#172B20]">
                      {entry.formula.title}
                    </p>
                    <p className="text-xs text-[#087A3A]">
                      {catMap.get(entry.formula.categoryId)?.name}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#138A45]" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

interface ProfileAndAdminViewProps {
  profile: UserProfile;
  stats: UsageStats;
  categories: Category[];
  formulas: Formula[];
  masteredIds: string[];
  favoritesCount: number;
  quizScores: Record<string, QuizScoreRecord>;
  onUpdateProfile: (profile: UserProfile) => void;
  onExportBackup: () => void;
  onAddCategory: (cat: Category) => void;
  onSaveFormula: (formula: Formula, isEdit: boolean) => void;
  onDeleteFormula: (formulaId: string) => void;
  onAddExercise: (ex: ExerciseItem) => void;
  onAddQuiz: (quiz: QuizQuestion) => void;
  adminToken: string | null;
  onAdminTokenChange: (token: string | null) => void;
}

export const ProfileAndAdminView: React.FC<ProfileAndAdminViewProps> = ({
  profile,
  stats,
  categories,
  formulas,
  masteredIds,
  favoritesCount,
  quizScores,
  onUpdateProfile,
  onExportBackup,
  onAddCategory,
  onSaveFormula,
  onDeleteFormula,
  onAddExercise,
  onAddQuiz,
  adminToken,
  onAdminTokenChange,
}) => {
  const { user, signInWithGoogle, logout, authError, getIdToken } = useAuth();
  const [name, setName] = useState(profile.name);
  const [schoolLevel, setSchoolLevel] = useState(profile.schoolLevel);
  const [savedToast, setSavedToast] = useState(false);

  // Admin state (verified server-side only)
  const adminUnlocked = !!adminToken;
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [isVerifyingAdmin, setIsVerifyingAdmin] = useState(false);
  const [adminTab, setAdminTab] = useState<'formulas' | 'categories' | 'content' | 'stats'>('formulas');

  // Formula form
  const [editingFormulaId, setEditingFormulaId] = useState<string | null>(null);
  const [fCatId, setFCatId] = useState(categories[0]?.id || 'algebre');
  const [fTitle, setFTitle] = useState('');
  const [fLatex, setFLatex] = useState('');
  const [fLevel, setFLevel] = useState<MathLevel>('Lycée');
  const [fConditions, setFConditions] = useState('Valable pour tout réel.');
  const [fExStmt, setFExStmt] = useState('');
  const [fExStep, setFExStep] = useState('');
  const [fExRes, setFExRes] = useState('');

  // Category form
  const [cName, setCName] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cRange, setCRange] = useState('Collège · Lycée');

  // Quiz form
  const [qCat, setQCat] = useState(categories[0]?.id || 'algebre');
  const [qText, setQText] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplain, setQExplain] = useState('');

  // Exercise form
  const [eCat, setECat] = useState(categories[0]?.id || 'algebre');
  const [eTitle, setETitle] = useState('');
  const [eStmt, setEStmt] = useState('');
  const [eHint, setEHint] = useState('');
  const [eStep, setEStep] = useState('');
  const [eAns, setEAns] = useState('');

  const [adminNotice, setAdminNotice] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: name.trim() || 'Élève IVOIR’MATHS',
      schoolLevel,
      updatedAt: Date.now(),
    });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const handleUnlockAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput) {
      setPinError('Saisis le mot de passe administrateur.');
      return;
    }
    setPinError('');
    setIsVerifyingAdmin(true);
    try {
      const token = await getIdToken();
      if (!token) {
        setPinError('Session requise pour vérifier l’accès administrateur.');
        return;
      }
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ password: pinInput }),
      });
      const data = await res.json();
      if (!res.ok || !data?.adminToken) {
        setPinError('Mot de passe administrateur incorrect.');
        return;
      }
      onAdminTokenChange(data.adminToken);
      setPinInput('');
      setPinError('');
    } catch {
      setPinError('Impossible de vérifier le mot de passe pour le moment.');
    } finally {
      setIsVerifyingAdmin(false);
    }
  };

  const handleSubmitFormula = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fTitle.trim() || !fLatex.trim()) return;
    const item: Formula = {
      id: editingFormulaId || `custom-f-${Date.now()}`,
      categoryId: fCatId,
      title: fTitle.trim(),
      latex: fLatex.trim(),
      plainSearch: `${fTitle.trim()} ${fLatex.trim()}`,
      level: fLevel,
      variables: [],
      conditions: fConditions.trim() || 'Voir cours associé.',
      example: {
        statement: fExStmt.trim() || 'Application directe de la formule.',
        steps: fExStep.trim() ? fExStep.split('\n').filter(Boolean) : ['Substituer les valeurs numériques connues.'],
        result: fExRes.trim() || fLatex.trim(),
      },
      isCustom: true,
      createdAt: Date.now(),
    };
    onSaveFormula(item, !!editingFormulaId);
    setEditingFormulaId(null);
    setFTitle('');
    setFLatex('');
    setFExStmt('');
    setFExStep('');
    setFExRes('');
    setAdminNotice('Formule enregistrée avec succès.');
  };

  const startEditFormula = (f: Formula) => {
    setEditingFormulaId(f.id);
    setFCatId(f.categoryId);
    setFTitle(f.title);
    setFLatex(f.latex);
    setFLevel(f.level);
    setFConditions(f.conditions);
    setFExStmt(f.example.statement);
    setFExStep(f.example.steps.join('\n'));
    setFExRes(f.example.result);
    setAdminTab('formulas');
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim()) return;
    onAddCategory({
      id: `cat-${Date.now()}`,
      name: cName.trim(),
      description: cDesc.trim() || 'Catégorie pédagogique personnalisée.',
      iconKey: 'sigma',
      levelRange: cRange,
      order: categories.length + 1,
      isCustom: true,
    });
    setCName('');
    setCDesc('');
    setAdminNotice('Nouvelle catégorie créée.');
  };

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || !qOpt1.trim() || !qOpt2.trim()) return;
    const opts = [qOpt1.trim(), qOpt2.trim(), qOpt3.trim() || 'Aucune de ces réponses'];
    onAddQuiz({
      id: `custom-q-${Date.now()}`,
      categoryId: qCat,
      level: 'Lycée',
      question: qText.trim(),
      options: opts,
      optionsAreLatex: false,
      correctIndex: qCorrect,
      explanation: qExplain.trim() || 'Vérifie la formule correspondante dans le cours.',
      isCustom: true,
    });
    setQText('');
    setQOpt1('');
    setQOpt2('');
    setQOpt3('');
    setQExplain('');
    setAdminNotice('Question de quiz publiée.');
  };

  const handleCreateExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eTitle.trim() || !eStmt.trim()) return;
    onAddExercise({
      id: `custom-ex-${Date.now()}`,
      categoryId: eCat,
      title: eTitle.trim(),
      level: 'Lycée',
      statement: eStmt.trim(),
      hint: eHint.trim() || 'Identifie d’abord la formule adaptée.',
      steps: eStep.trim() ? eStep.split('\n').filter(Boolean) : ['Appliquer la formule pas à pas.'],
      finalAnswer: eAns.trim() || '\\text{Voir correction}',
      isCustom: true,
    });
    setETitle('');
    setEStmt('');
    setEHint('');
    setEStep('');
    setEAns('');
    setAdminNotice('Exercice ajouté.');
  };

  const masteryPct = formulas.length > 0 ? Math.round((masteredIds.length / formulas.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
            Profil, Progression & Administration
          </h1>
          <p className="mt-1 text-sm text-[#172B20]/75">
            Synchronise ton avancement sur le cloud, sauvegarde tes données hors connexion et gère le catalogue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 rounded-2xl border border-[#138A45]/20 bg-[#F1F8F3] px-4 py-2">
              <div className="text-left">
                <p className="text-xs font-semibold text-[#172B20]">
                  {user.displayName || user.email}
                </p>
                <p className="text-[11px] text-[#087A3A]">Compte synchronisé</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#087A3A] hover:bg-[#A5D6A7]/20 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signInWithGoogle('register')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Se connecter avec Google
            </button>
          )}
        </div>
      </div>

      {authError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
          {authError}
        </div>
      )}

      {/* Progression Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#138A45]/18 bg-[#F1F8F3] p-5">
          <p className="text-xs font-semibold text-[#087A3A]">Formules maîtrisées</p>
          <p className="mt-2 font-mono text-2xl font-bold text-[#172B20] tabular-nums">
            {masteredIds.length} / {formulas.length}
          </p>
          <p className="mt-1 text-xs text-[#172B20]/65 tabular-nums">{masteryPct}% du programme</p>
        </div>
        <div className="rounded-2xl border border-[#138A45]/18 bg-[#F1F8F3] p-5">
          <p className="text-xs font-semibold text-[#087A3A]">Consultations totales</p>
          <p className="mt-2 font-mono text-2xl font-bold text-[#172B20] tabular-nums">
            {stats.totalViews}
          </p>
          <p className="mt-1 text-xs text-[#172B20]/65">Fiches étudiées</p>
        </div>
        <div className="rounded-2xl border border-[#138A45]/18 bg-[#F1F8F3] p-5">
          <p className="text-xs font-semibold text-[#087A3A]">Quiz terminés</p>
          <p className="mt-2 font-mono text-2xl font-bold text-[#172B20] tabular-nums">
            {stats.quizzesCompleted}
          </p>
          <p className="mt-1 text-xs text-[#172B20]/65 tabular-nums">
            Record défi : {stats.bestChallengeScore} pts
          </p>
        </div>
        <div className="rounded-2xl border border-[#138A45]/18 bg-[#F1F8F3] p-5">
          <p className="text-xs font-semibold text-[#087A3A]">Favoris enregistrés</p>
          <p className="mt-2 font-mono text-2xl font-bold text-[#172B20] tabular-nums">
            {favoritesCount}
          </p>
          <p className="mt-1 text-xs text-[#172B20]/65">Stockés hors connexion</p>
        </div>
      </div>

      {/* Student Profile + Offline Backup */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 rounded-3xl border border-[#138A45]/20 bg-white p-6 space-y-4"
        >
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#172B20]">
            <User className="w-5 h-5 text-[#138A45]" />
            Mon profil d’apprentissage
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#087A3A]">Nom / Prénom</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm text-[#172B20]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#087A3A]">Niveau scolaire</label>
              <select
                value={schoolLevel}
                onChange={(e) => setSchoolLevel(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm font-medium text-[#172B20]"
              >
                <option value="Primaire">Élève du primaire</option>
                <option value="Collège">Élève du collège</option>
                <option value="Lycée">Élève du lycée</option>
                <option value="Étudiant">Étudiant</option>
                <option value="Enseignant">Enseignant de mathématiques</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#138A45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
            >
              Enregistrer le profil
            </button>
            {savedToast && (
              <span className="text-xs font-semibold text-[#138A45]">Profil mis à jour !</span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 rounded-3xl border border-[#138A45]/20 bg-[#F1F8F3] p-6 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#172B20]">
              Application mobile & sauvegarde
            </h2>
            <p className="mt-1.5 text-sm text-[#172B20]/75 leading-relaxed">
              Tes formules, favoris et progrès sont enregistrés localement sur cet appareil (IndexedDB + cache hors connexion).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PWAInstallButton variant="card" />
            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center gap-2 rounded-xl border border-[#138A45]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#087A3A] hover:bg-[#A5D6A7]/20 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exporter mes données
            </button>
          </div>
        </div>
      </div>

      {/* ESPACE ADMINISTRATION */}
      <section className="rounded-3xl border border-[#138A45]/25 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#138A45]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#138A45]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#172B20]">
                Espace Administration
              </h2>
              <p className="text-xs text-[#172B20]/65">
                Réservé à l’administrateur · Gestion des formules, catégories, exercices, quiz et statistiques
              </p>
            </div>
          </div>

          {adminUnlocked && (
            <button
              type="button"
              onClick={() => onAdminTokenChange(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-xs font-semibold text-[#087A3A] cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              Verrouiller
            </button>
          )}
        </div>

        {!adminUnlocked ? (
          <form onSubmit={handleUnlockAdmin} className="mt-5 max-w-md space-y-3">
            <label htmlFor="admin-pin" className="block text-xs font-semibold text-[#087A3A]">
              Mot de passe administrateur
            </label>
            <div className="flex gap-2">
              <input
                id="admin-pin"
                type="password"
                autoComplete="current-password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••••••"
                className="flex-1 rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-sm"
              />
              <button
                type="submit"
                disabled={isVerifyingAdmin}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#087A3A] disabled:opacity-60 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                {isVerifyingAdmin ? 'Vérification...' : 'Accéder'}
              </button>
            </div>
            {pinError && <p className="text-xs font-medium text-red-700">{pinError}</p>}
          </form>
        ) : (
          <div className="mt-5 space-y-6">
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F1F8F3] p-1">
              {(
                [
                  { id: 'formulas', label: 'Formules (Ajouter / Modifier / Supprimer)' },
                  { id: 'categories', label: 'Créer une catégorie' },
                  { id: 'content', label: 'Ajouter Exercice / Quiz' },
                  { id: 'stats', label: 'Statistiques d’utilisation' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setAdminTab(tab.id);
                    setAdminNotice('');
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer ${
                    adminTab === tab.id ? 'bg-[#138A45] text-white' : 'text-[#087A3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {adminNotice && (
              <div className="rounded-xl border border-[#138A45]/30 bg-[#F1F8F3] px-4 py-2.5 text-xs font-semibold text-[#087A3A]">
                {adminNotice}
              </div>
            )}

            {adminTab === 'formulas' && (
              <div className="grid gap-6 lg:grid-cols-12">
                <form onSubmit={handleSubmitFormula} className="lg:col-span-6 space-y-3">
                  <h3 className="font-display text-base font-bold text-[#172B20]">
                    {editingFormulaId ? 'Modifier la formule' : 'Ajouter une nouvelle formule'}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      value={fCatId}
                      onChange={(e) => setFCatId(e.target.value)}
                      className="rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <select
                      value={fLevel}
                      onChange={(e) => setFLevel(e.target.value as MathLevel)}
                      className="rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-sm"
                    >
                      <option value="Primaire">Primaire</option>
                      <option value="Collège">Collège</option>
                      <option value="Lycée">Lycée</option>
                      <option value="Supérieur">Supérieur</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Titre de la formule (ex : Aire du secteur circulaire)"
                    value={fTitle}
                    onChange={(e) => setFTitle(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Expression LaTeX (ex : A = \frac{1}{2} r^2 \theta)"
                    value={fLatex}
                    onChange={(e) => setFLatex(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-sm"
                    required
                  />
                  {fLatex.trim() && (
                    <FormulaBox latex={fLatex} variant="compact" />
                  )}
                  <input
                    type="text"
                    placeholder="Conditions d'application"
                    value={fConditions}
                    onChange={(e) => setFConditions(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Énoncé exemple corrigé"
                    value={fExStmt}
                    onChange={(e) => setFExStmt(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Étapes de résolution (une par ligne)"
                    value={fExStep}
                    onChange={(e) => setFExStep(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Résultat final LaTeX"
                    value={fExRes}
                    onChange={(e) => setFExRes(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 font-mono text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      {editingFormulaId ? 'Mettre à jour' : 'Publier la formule'}
                    </button>
                    {editingFormulaId && (
                      <button
                        type="button"
                        onClick={() => setEditingFormulaId(null)}
                        className="rounded-xl border border-[#138A45]/25 px-4 py-2.5 text-xs font-semibold text-[#087A3A] cursor-pointer"
                      >
                        Annuler
                      </button>
                    )}
                  </div>
                </form>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-base font-bold text-[#172B20]">
                    Catalogue ({formulas.length} formules)
                  </h3>
                  <ul className="mt-3 max-h-96 overflow-y-auto divide-y divide-[#138A45]/10 rounded-2xl border border-[#138A45]/15">
                    {formulas.slice(0, 30).map((f) => (
                      <li key={f.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#172B20]">{f.title}</p>
                          <p className="text-xs text-[#087A3A]">{f.level}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditFormula(f)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#087A3A] hover:bg-[#F1F8F3] cursor-pointer"
                            aria-label="Modifier"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteFormula(f.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-red-700 hover:bg-red-50 cursor-pointer"
                            aria-label="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {adminTab === 'categories' && (
              <form onSubmit={handleCreateCategory} className="max-w-md space-y-3">
                <h3 className="font-display text-base font-bold text-[#172B20]">
                  Créer une nouvelle catégorie
                </h3>
                <input
                  type="text"
                  placeholder="Nom de la catégorie (ex : Intégrales)"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="Description courte"
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Niveaux (ex : Lycée · Supérieur)"
                  value={cRange}
                  onChange={(e) => setCRange(e.target.value)}
                  className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#138A45] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Créer la catégorie
                </button>
              </form>
            )}

            {adminTab === 'content' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <form onSubmit={handleCreateExercise} className="space-y-3">
                  <h3 className="font-display text-base font-bold text-[#172B20]">
                    Ajouter un exercice corrigé
                  </h3>
                  <select
                    value={eCat}
                    onChange={(e) => setECat(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Titre de l'exercice"
                    value={eTitle}
                    onChange={(e) => setETitle(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                    required
                  />
                  <textarea
                    rows={2}
                    placeholder="Énoncé"
                    value={eStmt}
                    onChange={(e) => setEStmt(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Indice pédagogique"
                    value={eHint}
                    onChange={(e) => setEHint(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Étapes (une par ligne)"
                    value={eStep}
                    onChange={(e) => setEStep(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Réponse finale (LaTeX)"
                    value={eAns}
                    onChange={(e) => setEAns(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 font-mono text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Ajouter l’exercice
                  </button>
                </form>

                <form onSubmit={handleCreateQuiz} className="space-y-3">
                  <h3 className="font-display text-base font-bold text-[#172B20]">
                    Publier une question de quiz
                  </h3>
                  <select
                    value={qCat}
                    onChange={(e) => setQCat(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Intitulé de la question"
                    value={qText}
                    onChange={(e) => setQText(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Option 1"
                    value={qOpt1}
                    onChange={(e) => setQOpt1(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Option 2"
                    value={qOpt2}
                    onChange={(e) => setQOpt2(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Option 3"
                    value={qOpt3}
                    onChange={(e) => setQOpt3(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <select
                    value={qCorrect}
                    onChange={(e) => setQCorrect(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 text-sm"
                  >
                    <option value={0}>Bonne réponse : Option 1</option>
                    <option value={1}>Bonne réponse : Option 2</option>
                    <option value={2}>Bonne réponse : Option 3</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Explication après réponse"
                    value={qExplain}
                    onChange={(e) => setQExplain(e.target.value)}
                    className="w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Publier la question
                  </button>
                </form>
              </div>
            )}

            {adminTab === 'stats' && (
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#172B20]">
                  <BarChart2 className="w-4 h-4 text-[#138A45]" />
                  Statistiques d’utilisation locales
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-xl bg-[#F1F8F3] px-4 py-3 text-sm"
                    >
                      <span className="truncate font-medium text-[#172B20]">{c.name}</span>
                      <span className="font-mono font-bold text-[#138A45] tabular-nums">
                        {stats.categoryViews[c.id] || 0} vues
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#172B20]/70 tabular-nums">
                  Catégories de quiz évaluées : {Object.keys(quizScores).length} · Meilleur score Défi Chrono : {stats.bestChallengeScore} pts
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
