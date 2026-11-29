import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  Flame,
  HelpCircle,
  Layers,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Category, ExerciseItem, Formula, QuizQuestion } from '../types/math';
import { QuizScoreRecord } from '../lib/indexedDb';
import { FormulaBox, MathFormula, RichMathText } from '../components/MathFormula';

interface PracticeViewProps {
  categories: Category[];
  formulas: Formula[];
  quizzes: QuizQuestion[];
  exercises: ExerciseItem[];
  masteredIds: string[];
  quizScores: Record<string, QuizScoreRecord>;
  bestChallengeScore: number;
  onToggleMastered: (formulaId: string, mastered: boolean) => void;
  onRecordQuizResult: (categoryId: string, score: number, total: number) => void;
  onRecordChallengeScore: (score: number) => void;
}

type PracticeMode = 'quiz' | 'exercises' | 'challenge' | 'revision';

export const PracticeView: React.FC<PracticeViewProps> = ({
  categories,
  formulas,
  quizzes,
  exercises,
  masteredIds,
  quizScores,
  bestChallengeScore,
  onToggleMastered,
  onRecordQuizResult,
  onRecordChallengeScore,
}) => {
  const [mode, setMode] = useState<PracticeMode>('quiz');

  // Quiz state
  const [quizCat, setQuizCat] = useState<string>('all');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Exercises state
  const [exCat, setExCat] = useState<string>('all');
  const [exHintOpen, setExHintOpen] = useState<Record<string, boolean>>({});
  const [exStepCount, setExStepCount] = useState<Record<string, number>>({});

  // Timed Challenge state
  const [challengeActive, setChallengeActive] = useState(false);
  const [challengeTimeLeft, setChallengeTimeLeft] = useState(60);
  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeStreak, setChallengeStreak] = useState(0);
  const [challengeQIndex, setChallengeQIndex] = useState(0);
  const [challengeEnded, setChallengeEnded] = useState(false);
  const [challengeFeedback, setChallengeFeedback] = useState<'ok' | 'err' | null>(null);

  // Flashcard revision state
  const [revCat, setRevCat] = useState<string>('all');
  const [revIndex, setRevIndex] = useState(0);
  const [revRevealed, setRevRevealed] = useState(false);

  const catMap = useMemo(() => {
    const map = new Map<string, Category>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const filteredQuizzes = useMemo(() => {
    if (quizCat === 'all') return quizzes;
    return quizzes.filter((q) => q.categoryId === quizCat);
  }, [quizzes, quizCat]);

  const activeQuizQ = filteredQuizzes[quizIndex] || null;

  const resetQuiz = (cat = quizCat) => {
    setQuizCat(cat);
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizCorrectCount(0);
    setQuizFinished(false);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (selectedOption !== null || !activeQuizQ) return;
    setSelectedOption(optionIdx);
    if (optionIdx === activeQuizQ.correctIndex) {
      setQuizCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIndex + 1 < filteredQuizzes.length) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      onRecordQuizResult(quizCat, quizCorrectCount, filteredQuizzes.length);
    }
  };

  // Challenge timer
  const challengeQuestions = useMemo(() => {
    return [...quizzes].sort((a, b) => a.id.localeCompare(b.id));
  }, [quizzes]);

  useEffect(() => {
    if (!challengeActive) return;
    if (challengeTimeLeft <= 0) {
      setChallengeActive(false);
      setChallengeEnded(true);
      onRecordChallengeScore(challengeScore);
      return;
    }
    const timer = window.setTimeout(() => {
      setChallengeTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [challengeActive, challengeTimeLeft, challengeScore, onRecordChallengeScore]);

  const startChallenge = () => {
    setChallengeActive(true);
    setChallengeTimeLeft(60);
    setChallengeScore(0);
    setChallengeStreak(0);
    setChallengeQIndex(0);
    setChallengeEnded(false);
    setChallengeFeedback(null);
  };

  const handleChallengeAnswer = (idx: number) => {
    if (!challengeActive || challengeQuestions.length === 0) return;
    const q = challengeQuestions[challengeQIndex % challengeQuestions.length];
    const isRight = idx === q.correctIndex;
    if (isRight) {
      const nextStreak = challengeStreak + 1;
      const bonus = nextStreak >= 3 ? 2 : 1;
      setChallengeScore((s) => s + 10 * bonus);
      setChallengeStreak(nextStreak);
      setChallengeFeedback('ok');
    } else {
      setChallengeStreak(0);
      setChallengeFeedback('err');
    }
    window.setTimeout(() => {
      setChallengeFeedback(null);
      setChallengeQIndex((i) => i + 1);
    }, 320);
  };

  // Revision flashcards
  const revisionDeck = useMemo(() => {
    if (revCat === 'all') return formulas;
    return formulas.filter((f) => f.categoryId === revCat);
  }, [formulas, revCat]);

  const currentCard = revisionDeck[revIndex] || null;

  const nextFlashcard = (mastered: boolean) => {
    if (!currentCard) return;
    onToggleMastered(currentCard.id, mastered);
    setRevRevealed(false);
    setRevIndex((i) => (i + 1 < revisionDeck.length ? i + 1 : 0));
  };

  const filteredExercises = useMemo(() => {
    if (exCat === 'all') return exercises;
    return exercises.filter((e) => e.categoryId === exCat);
  }, [exercises, exCat]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
            Exercices, Quiz & Révision
          </h1>
          <p className="mt-1 text-sm text-[#172B20]/75">
            Entraîne-toi par chapitre, relève le défi chrono ou révise tes formules en cartes mémo.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F8F3] p-1">
          {(
            [
              { id: 'quiz', label: 'Quiz' },
              { id: 'exercises', label: 'Exercices' },
              { id: 'challenge', label: 'Défi 60s' },
              { id: 'revision', label: 'Révision' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#138A45] text-white'
                  : 'text-[#172B20]/75 hover:text-[#172B20]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MODE 1 : QUIZ PAR CATÉGORIE */}
      {mode === 'quiz' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-4">
            <div className="flex items-center gap-3">
              <label htmlFor="quiz-cat-select" className="text-xs font-semibold text-[#087A3A]">
                Chapitre :
              </label>
              <select
                id="quiz-cat-select"
                value={quizCat}
                onChange={(e) => resetQuiz(e.target.value)}
                className="rounded-xl border border-[#138A45]/25 bg-white px-3 py-2 text-sm font-medium text-[#172B20] focus:border-[#138A45] focus:outline-none"
              >
                <option value="all">Toutes les catégories ({quizzes.length})</option>
                {categories.map((c) => {
                  const qCount = quizzes.filter((q) => q.categoryId === c.id).length;
                  if (qCount === 0) return null;
                  return (
                    <option key={c.id} value={c.id}>
                      {c.name} ({qCount})
                    </option>
                  );
                })}
              </select>
            </div>
            {quizScores[quizCat] && (
              <span className="text-xs font-semibold text-[#087A3A] tabular-nums">
                Meilleur score : {quizScores[quizCat].bestScore}/{quizScores[quizCat].totalQuestions}
              </span>
            )}
          </div>

          {filteredQuizzes.length === 0 ? (
            <div className="rounded-2xl border border-[#138A45]/15 bg-white p-8 text-center">
              <p className="text-sm text-[#172B20]">Aucune question disponible pour ce filtre.</p>
            </div>
          ) : quizFinished ? (
            <div className="rounded-3xl border border-[#138A45]/20 bg-white p-8 text-center">
              <Award className="mx-auto h-12 w-12 text-[#138A45]" />
              <h2 className="mt-3 font-display text-2xl font-bold text-[#172B20]">
                Quiz terminé !
              </h2>
              <p className="mt-2 text-base text-[#172B20]/80 tabular-nums">
                Score obtenu :{' '}
                <strong className="text-[#138A45]">
                  {quizCorrectCount} / {filteredQuizzes.length}
                </strong>{' '}
                ({Math.round((quizCorrectCount / filteredQuizzes.length) * 100)}%)
              </p>
              <button
                type="button"
                onClick={() => resetQuiz(quizCat)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Recommencer le quiz
              </button>
            </div>
          ) : (
            activeQuizQ && (
              <div className="min-w-0 rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#087A3A]">
                  <span className="truncate">
                    {catMap.get(activeQuizQ.categoryId)?.name} · {activeQuizQ.level}
                  </span>
                  <span className="tabular-nums shrink-0">
                    Question {quizIndex + 1} / {filteredQuizzes.length}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#172B20]">
                  {activeQuizQ.question}
                </h2>

                {activeQuizQ.questionLatex && (
                  <FormulaBox latex={activeQuizQ.questionLatex} variant="hero" className="mt-4" />
                )}

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activeQuizQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === activeQuizQ.correctIndex;
                    const showResult = selectedOption !== null;

                    let cardClass =
                      'border-[#138A45]/20 bg-white hover:border-[#138A45] hover:bg-[#F1F8F3]/60';
                    if (showResult) {
                      if (isCorrect) {
                        cardClass = 'border-[#138A45] bg-[#138A45]/10 text-[#087A3A]';
                      } else if (isPicked) {
                        cardClass = 'border-red-600 bg-red-50 text-red-900';
                      } else {
                        cardClass = 'border-[#138A45]/10 bg-white opacity-60';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={showResult}
                        onClick={() => handleAnswerQuiz(idx)}
                        className={`min-w-0 flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer disabled:cursor-default ${cardClass}`}
                      >
                        <div className="min-w-0 flex-1 text-sm font-medium">
                          {activeQuizQ.optionsAreLatex ? (
                            <MathFormula latex={opt} fit align="left" />
                          ) : (
                            <span className="break-words">{opt}</span>
                          )}
                        </div>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 shrink-0 text-[#138A45]" />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="w-5 h-5 shrink-0 text-red-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 rounded-2xl border border-[#138A45]/20 bg-[#F1F8F3] p-4">
                    <p className="text-xs font-semibold text-[#087A3A]">
                      {selectedOption === activeQuizQ.correctIndex
                        ? 'Bonne réponse !'
                        : 'Explication :'}
                    </p>
                    <p className="mt-1 text-sm text-[#172B20] leading-relaxed">
                      {activeQuizQ.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuizQuestion}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
                    >
                      {quizIndex + 1 < filteredQuizzes.length
                        ? 'Question suivante'
                        : 'Voir mon résultat'}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* MODE 2 : EXERCICES D'APPLICATION CORRIGÉS */}
      {mode === 'exercises' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-4">
            <label htmlFor="ex-cat-select" className="text-xs font-semibold text-[#087A3A]">
              Filtrer :
            </label>
            <select
              id="ex-cat-select"
              value={exCat}
              onChange={(e) => setExCat(e.target.value)}
              className="rounded-xl border border-[#138A45]/25 bg-white px-3 py-2 text-sm font-medium text-[#172B20] focus:border-[#138A45] focus:outline-none"
            >
              <option value="all">Tous les exercices ({exercises.length})</option>
              {categories.map((c) => {
                const count = exercises.filter((ex) => ex.categoryId === c.id).length;
                if (count === 0) return null;
                return (
                  <option key={c.id} value={c.id}>
                    {c.name} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {filteredExercises.map((ex) => {
              const revealed = exStepCount[ex.id] || 0;
              const hintVisible = !!exHintOpen[ex.id];
              return (
                <article
                  key={ex.id}
                  className="min-w-0 flex flex-col justify-between rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-6"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#087A3A]">
                      <span className="truncate">
                        {catMap.get(ex.categoryId)?.name} · {ex.level}
                      </span>
                      <span className="tabular-nums shrink-0">
                        {revealed} / {ex.steps.length} étapes
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-[#172B20]">
                      {ex.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#172B20]/85 leading-relaxed">
                      <RichMathText text={ex.statement} />
                    </p>
                    {ex.statementLatex && (
                      <FormulaBox latex={ex.statementLatex} variant="card" className="mt-3" />
                    )}

                    {hintVisible && (
                      <div className="mt-3 rounded-xl border border-[#138A45]/20 bg-[#F1F8F3]/70 px-3.5 py-2.5 text-xs text-[#087A3A]">
                        <strong>Indice :</strong> {ex.hint}
                      </div>
                    )}

                    {revealed > 0 && (
                      <ol className="mt-4 space-y-2">
                        {ex.steps.slice(0, revealed).map((step, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 rounded-xl bg-[#F1F8F3] px-3 py-2 text-sm text-[#172B20]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#138A45] text-xs font-bold text-white tabular-nums">
                              {i + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <RichMathText text={step} />
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}

                    {revealed >= ex.steps.length && (
                      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-[#138A45]/30 bg-[#138A45]/10 px-4 py-2.5 min-w-0">
                        <span className="text-xs font-semibold text-[#087A3A] shrink-0">Réponse</span>
                        <div className="katex-formula-result min-w-0 w-full sm:w-auto sm:max-w-[75%] font-semibold text-[#172B20]">
                          <MathFormula latex={ex.finalAnswer} fit align="right" className="sm:justify-end justify-start" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExHintOpen((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#087A3A] hover:bg-[#F1F8F3] cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {hintVisible ? 'Masquer l’indice' : 'Voir un indice'}
                    </button>

                    {revealed < ex.steps.length ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExStepCount((prev) => ({
                            ...prev,
                            [ex.id]: (prev[ex.id] || 0) + 1,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
                      >
                        <BookOpenCheck className="w-3.5 h-3.5" />
                        {revealed === 0 ? 'Corriger étape 1' : 'Étape suivante'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setExStepCount((prev) => ({ ...prev, [ex.id]: 0 }))}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3.5 py-2 text-xs font-semibold text-[#087A3A] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Masquer la correction
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 3 : DÉFI MATHÉMATIQUE CHRONO (60s) */}
      {mode === 'challenge' && (
        <div className="rounded-3xl border border-[#138A45]/20 bg-white p-6 sm:p-8">
          {!challengeActive && !challengeEnded && (
            <div className="mx-auto max-w-lg text-center py-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F8F3] text-[#138A45]">
                <Flame className="w-7 h-7" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#172B20]">
                Défi Chrono · 60 secondes
              </h2>
              <p className="mt-2 text-sm text-[#172B20]/75 leading-relaxed">
                Enchaîne un maximum de bonnes réponses en 1 minute. Chaque série de 3 bonnes réponses d’affilée double les points !
              </p>
              <p className="mt-3 text-xs font-semibold text-[#087A3A] tabular-nums">
                Record personnel actuel : {bestChallengeScore} points
              </p>
              <button
                type="button"
                onClick={startChallenge}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
              >
                Lancer le chrono
              </button>
            </div>
          )}

          {challengeActive && challengeQuestions.length > 0 && (() => {
            const q = challengeQuestions[challengeQIndex % challengeQuestions.length];
            return (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#138A45]/10 pb-4">
                  <div className="flex items-center gap-4 text-sm font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#087A3A] tabular-nums">
                      <Clock className="w-4 h-4" /> {challengeTimeLeft} s
                    </span>
                    <span className="text-[#172B20] tabular-nums">Score : {challengeScore}</span>
                    {challengeStreak >= 2 && (
                      <span className="text-xs font-semibold text-[#138A45] tabular-nums">
                        Série ×{challengeStreak}
                      </span>
                    )}
                  </div>
                  {challengeFeedback && (
                    <span
                      className={`text-xs font-semibold ${
                        challengeFeedback === 'ok' ? 'text-[#138A45]' : 'text-red-600'
                      }`}
                    >
                      {challengeFeedback === 'ok' ? '+ Points !' : 'Raté !'}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#172B20]">
                  {q.question}
                </h3>
                {q.questionLatex && (
                  <FormulaBox latex={q.questionLatex} variant="hero" className="mt-3" />
                )}

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChallengeAnswer(idx)}
                      className="min-w-0 flex min-h-[54px] items-center rounded-2xl border border-[#138A45]/20 bg-white p-4 text-left text-sm font-medium hover:border-[#138A45] hover:bg-[#F1F8F3] transition-colors cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        {q.optionsAreLatex ? (
                          <MathFormula latex={opt} fit align="left" />
                        ) : (
                          <span className="break-words">{opt}</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {challengeEnded && (
            <div className="mx-auto max-w-md text-center py-6">
              <Award className="mx-auto h-12 w-12 text-[#138A45]" />
              <h2 className="mt-3 font-display text-2xl font-bold text-[#172B20]">
                Temps écoulé !
              </h2>
              <p className="mt-2 text-base text-[#172B20] tabular-nums">
                Score final : <strong className="text-[#138A45]">{challengeScore} points</strong>
              </p>
              <p className="mt-1 text-xs text-[#087A3A] tabular-nums">
                Meilleur score : {Math.max(bestChallengeScore, challengeScore)} points
              </p>
              <button
                type="button"
                onClick={startChallenge}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Rejouer le défi
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 4 : MODE RÉVISION (FLASHCARDS) */}
      {mode === 'revision' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-4">
            <div className="flex items-center gap-3">
              <label htmlFor="rev-cat-select" className="text-xs font-semibold text-[#087A3A]">
                Paquet :
              </label>
              <select
                id="rev-cat-select"
                value={revCat}
                onChange={(e) => {
                  setRevCat(e.target.value);
                  setRevIndex(0);
                  setRevRevealed(false);
                }}
                className="rounded-xl border border-[#138A45]/25 bg-white px-3 py-2 text-sm font-medium text-[#172B20] focus:border-[#138A45] focus:outline-none"
              >
                <option value="all">Toutes les formules ({formulas.length})</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087A3A] tabular-nums">
              <Layers className="w-4 h-4" />
              Maîtrisées : {masteredIds.length} / {formulas.length}
            </span>
          </div>

          {currentCard && (
            <div className="mx-auto max-w-2xl rounded-3xl border border-[#138A45]/20 bg-white p-6 sm:p-8 text-center">
              <div className="flex items-center justify-between text-xs font-medium text-[#087A3A]">
                <span>
                  {catMap.get(currentCard.categoryId)?.name} · {currentCard.level}
                </span>
                <span className="tabular-nums">
                  Carte {revIndex + 1} / {revisionDeck.length}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-[#172B20]">
                {currentCard.title}
              </h2>
              <p className="mt-2 text-xs text-[#172B20]/65">
                Essaie de réciter la formule de mémoire avant de révéler la réponse.
              </p>

              {!revRevealed ? (
                <button
                  type="button"
                  onClick={() => setRevRevealed(true)}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#138A45] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  Afficher la formule
                </button>
              ) : (
                <div className="mt-6 space-y-5 min-w-0">
                  <FormulaBox latex={currentCard.latex} variant="hero" />
                  <p className="text-sm text-[#172B20]/80">{currentCard.conditions}</p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => nextFlashcard(false)}
                      className="rounded-xl border border-[#138A45]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#172B20] hover:bg-[#F1F8F3] cursor-pointer"
                    >
                      À revoir plus tard
                    </button>
                    <button
                      type="button"
                      onClick={() => nextFlashcard(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#138A45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087A3A] cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Je maîtrise cette formule
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
