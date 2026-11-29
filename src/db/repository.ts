import { eq, or } from 'drizzle-orm';
import { db } from './index.ts';
import {
  customCategories,
  customExercises,
  customFormulas,
  customQuizzes,
  userProgress,
  users,
} from './schema.ts';
import type {
  Category,
  ExerciseItem,
  Formula,
  QuizQuestion,
  UsageStats,
} from '../types/math.ts';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizeFacebookProfile(raw: string): string {
  let cleaned = raw.trim().toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\/(www\.|m\.|mbasic\.)?facebook\.com\//, '');
  cleaned = cleaned.split('?')[0].split('#')[0];
  cleaned = cleaned.replace(/^profile\.php/, '').replace(/^@+/, '').replace(/\/+$/, '').trim();
  return cleaned;
}

export async function findUserByEmail(email: string) {
  const normalized = normalizeEmail(email);
  if (!normalized) return null;
  const rows = await db.select().from(users).where(eq(users.email, normalized)).limit(1);
  return rows[0] || null;
}

export async function findUserByFacebookProfile(fb: string) {
  const normalized = normalizeFacebookProfile(fb);
  if (!normalized) return null;
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.facebookProfile, normalized))
    .limit(1);
  return rows[0] || null;
}

export async function findUserByEmailOrFacebook(identifier: string) {
  const emailNorm = normalizeEmail(identifier);
  const fbNorm = normalizeFacebookProfile(identifier);
  if (!emailNorm && !fbNorm) return null;

  const rows = await db
    .select()
    .from(users)
    .where(
      or(
        eq(users.email, emailNorm),
        eq(users.facebookProfile, fbNorm || emailNorm)
      )
    )
    .limit(1);
  return rows[0] || null;
}

export async function findUserByUid(uid: string) {
  const rows = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
  return rows[0] || null;
}

export async function registerUserAccount(input: {
  uid: string;
  email: string;
  facebookProfile?: string | null;
  passwordHash?: string | null;
  authProvider: 'email' | 'facebook' | 'google';
  displayName: string;
  schoolLevel?: string;
}) {
  const emailNorm = normalizeEmail(input.email);
  const fbNorm = input.facebookProfile ? normalizeFacebookProfile(input.facebookProfile) : null;

  const [created] = await db
    .insert(users)
    .values({
      uid: input.uid,
      email: emailNorm,
      facebookProfile: fbNorm || null,
      passwordHash: input.passwordHash || null,
      authProvider: input.authProvider,
      displayName: input.displayName.trim() || "Élève IVOIR'MATHS",
      schoolLevel: input.schoolLevel?.trim() || 'Lycée',
    })
    .returning();

  await db
    .insert(userProgress)
    .values({
      userId: created.id,
      favorites: [],
      history: [],
      masteredIds: [],
      quizScores: {},
      stats: {
        totalViews: 0,
        categoryViews: {},
        quizzesCompleted: 0,
        bestChallengeScore: 0,
        lastActiveAt: Date.now(),
      },
    })
    .onConflictDoNothing();

  return created;
}

export async function getOrCreateUser(uid: string, email: string, displayName?: string) {
  try {
    const emailNorm = normalizeEmail(email);
    const existingByUid = await findUserByUid(uid);
    if (existingByUid) {
      const [updated] = await db
        .update(users)
        .set({
          email: emailNorm || existingByUid.email,
          updatedAt: new Date(),
        })
        .where(eq(users.id, existingByUid.id))
        .returning();
      return updated;
    }

    const existingByEmail = emailNorm ? await findUserByEmail(emailNorm) : null;
    if (existingByEmail) {
      return existingByEmail;
    }

    const result = await db
      .insert(users)
      .values({
        uid,
        email: emailNorm || `${uid}@ivoirmaths.local`,
        displayName: displayName || "Élève IVOIR'MATHS",
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database error in getOrCreateUser:', error);
    throw new Error('Impossible de synchroniser le profil utilisateur.', { cause: error });
  }
}

export async function getUserFullState(uid: string, email: string, displayName?: string) {
  try {
    const user = await getOrCreateUser(uid, email, displayName);
    const existingProgress = await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, user.id));

    let progress = existingProgress[0];
    if (!progress) {
      const inserted = await db
        .insert(userProgress)
        .values({
          userId: user.id,
          favorites: [],
          history: [],
          masteredIds: [],
          quizScores: {},
          stats: {
            totalViews: 0,
            categoryViews: {},
            quizzesCompleted: 0,
            bestChallengeScore: 0,
            lastActiveAt: Date.now(),
          },
        })
        .onConflictDoNothing()
        .returning();

      if (inserted[0]) {
        progress = inserted[0];
      } else {
        const retry = await db
          .select()
          .from(userProgress)
          .where(eq(userProgress.userId, user.id));
        progress = retry[0];
      }
    }

    return { user, progress };
  } catch (error) {
    console.error('Database error in getUserFullState:', error);
    throw new Error('Erreur lors du chargement de la progression.', { cause: error });
  }
}

export async function upsertUserFullState(
  uid: string,
  email: string,
  payload: {
    displayName: string;
    schoolLevel: string;
    dailyGoal: number;
    favorites: string[];
    history: Array<{ formulaId: string; viewedAt: number }>;
    masteredIds: string[];
    quizScores: Record<string, {
      bestScore: number;
      totalQuestions: number;
      attempts: number;
      lastAttemptAt: number;
    }>;
    stats: UsageStats;
  }
) {
  try {
    const user = await getOrCreateUser(uid, email, payload.displayName);

    await db
      .update(users)
      .set({
        displayName: payload.displayName,
        schoolLevel: payload.schoolLevel,
        dailyGoal: payload.dailyGoal,
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id));

    await db
      .insert(userProgress)
      .values({
        userId: user.id,
        favorites: payload.favorites,
        history: payload.history,
        masteredIds: payload.masteredIds,
        quizScores: payload.quizScores,
        stats: payload.stats,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: userProgress.userId,
        set: {
          favorites: payload.favorites,
          history: payload.history,
          masteredIds: payload.masteredIds,
          quizScores: payload.quizScores,
          stats: payload.stats,
          updatedAt: new Date(),
        },
      });

    return { ok: true };
  } catch (error) {
    console.error('Database error in upsertUserFullState:', error);
    throw new Error('Impossible de sauvegarder votre progression.', { cause: error });
  }
}

export async function getCatalogAdditions() {
  try {
    const [cats, forms, exs, qzs] = await Promise.all([
      db.select().from(customCategories),
      db.select().from(customFormulas),
      db.select().from(customExercises),
      db.select().from(customQuizzes),
    ]);

    return {
      customCategories: cats.map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
        iconKey: c.iconKey,
        levelRange: c.levelRange,
        order: c.sortOrder,
        isCustom: true,
      })),
      formulasData: forms,
      customExercises: exs.map((e) => ({
        id: e.id,
        categoryId: e.categoryId,
        title: e.title,
        level: e.level,
        statement: e.statement,
        statementLatex: e.statementLatex || undefined,
        hint: e.hint,
        steps: e.steps,
        finalAnswer: e.finalAnswer,
        isCustom: true,
      })),
      customQuizzes: qzs.map((q) => ({
        id: q.id,
        categoryId: q.categoryId,
        question: q.question,
        questionLatex: q.questionLatex || undefined,
        options: q.options,
        optionsAreLatex: q.optionsAreLatex,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        level: q.level,
        isCustom: true,
      })),
    };
  } catch (error) {
    console.error('Database error in getCatalogAdditions:', error);
    throw new Error('Erreur lors du chargement du catalogue.', { cause: error });
  }
}

export async function insertCustomCategory(cat: Category, uid: string) {
  try {
    await db
      .insert(customCategories)
      .values({
        id: cat.id,
        name: cat.name,
        description: cat.description,
        iconKey: cat.iconKey,
        levelRange: cat.levelRange,
        sortOrder: cat.order,
        createdByUid: uid,
      })
      .onConflictDoUpdate({
        target: customCategories.id,
        set: {
          name: cat.name,
          description: cat.description,
          levelRange: cat.levelRange,
        },
      });
  } catch (error) {
    console.error('Database error in insertCustomCategory:', error);
    throw new Error('Impossible de créer la catégorie.', { cause: error });
  }
}

export async function upsertCustomFormula(formula: Formula, uid: string, isDeleted = false) {
  try {
    await db
      .insert(customFormulas)
      .values({
        id: formula.id,
        categoryId: formula.categoryId,
        title: formula.title,
        latex: formula.latex,
        plainSearch: formula.plainSearch,
        level: formula.level,
        variables: formula.variables,
        conditions: formula.conditions,
        example: formula.example,
        isDeleted,
        createdByUid: uid,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: customFormulas.id,
        set: {
          categoryId: formula.categoryId,
          title: formula.title,
          latex: formula.latex,
          plainSearch: formula.plainSearch,
          level: formula.level,
          variables: formula.variables,
          conditions: formula.conditions,
          example: formula.example,
          isDeleted,
          updatedAt: new Date(),
        },
      });
  } catch (error) {
    console.error('Database error in upsertCustomFormula:', error);
    throw new Error('Impossible d’enregistrer la formule.', { cause: error });
  }
}

export async function markFormulaDeleted(formulaId: string, uid: string) {
  try {
    const existing = await db
      .select()
      .from(customFormulas)
      .where(eq(customFormulas.id, formulaId));

    if (existing[0]) {
      await db
        .update(customFormulas)
        .set({ isDeleted: true, updatedAt: new Date() })
        .where(eq(customFormulas.id, formulaId));
    } else {
      await db.insert(customFormulas).values({
        id: formulaId,
        categoryId: 'deleted',
        title: 'Supprimée',
        latex: '',
        plainSearch: '',
        level: 'Lycée',
        variables: [],
        conditions: '',
        example: { statement: '', steps: [], result: '' },
        isDeleted: true,
        createdByUid: uid,
      });
    }
  } catch (error) {
    console.error('Database error in markFormulaDeleted:', error);
    throw new Error('Impossible de supprimer la formule.', { cause: error });
  }
}

export async function insertCustomExercise(ex: ExerciseItem, uid: string) {
  try {
    await db.insert(customExercises).values({
      id: ex.id,
      categoryId: ex.categoryId,
      title: ex.title,
      level: ex.level,
      statement: ex.statement,
      statementLatex: ex.statementLatex || null,
      hint: ex.hint,
      steps: ex.steps,
      finalAnswer: ex.finalAnswer,
      createdByUid: uid,
    });
  } catch (error) {
    console.error('Database error in insertCustomExercise:', error);
    throw new Error("Impossible d'ajouter l'exercice.", { cause: error });
  }
}

export async function insertCustomQuiz(quiz: QuizQuestion, uid: string) {
  try {
    await db.insert(customQuizzes).values({
      id: quiz.id,
      categoryId: quiz.categoryId,
      question: quiz.question,
      questionLatex: quiz.questionLatex || null,
      options: quiz.options,
      optionsAreLatex: !!quiz.optionsAreLatex,
      correctIndex: quiz.correctIndex,
      explanation: quiz.explanation,
      level: quiz.level,
      createdByUid: uid,
    });
  } catch (error) {
    console.error('Database error in insertCustomQuiz:', error);
    throw new Error('Impossible de publier la question.', { cause: error });
  }
}
