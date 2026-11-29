import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { adminAuth } from './src/lib/firebase-admin.ts';
import {
  hashPassword,
  signAdminToken,
  signSessionToken,
  verifyAdminToken,
  verifyPassword,
} from './src/lib/session.ts';
import { requireAuth } from './src/middleware/auth.ts';
import type { AuthRequest } from './src/middleware/auth.ts';
import {
  findUserByEmail,
  findUserByEmailOrFacebook,
  findUserByFacebookProfile,
  findUserByUid,
  getCatalogAdditions,
  getUserFullState,
  insertCustomCategory,
  insertCustomExercise,
  insertCustomQuiz,
  markFormulaDeleted,
  normalizeEmail,
  normalizeFacebookProfile,
  registerUserAccount,
  upsertCustomFormula,
  upsertUserFullState,
} from './src/db/repository.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_ADMIN_PASSWORD_HASH =
  '7565e4d313c14295d1239b6541b78f7b:79328001adf30e7db9fc13c87ada7bc11ecd4f6262d52fe076e04561f93f89882735ce4fe9c07f55b648c6f6b639bb81fb8f9582016f6c0565c7bb888f2a092c';

async function verifyAdminPassword(candidate: string): Promise<boolean> {
  if (!candidate) return false;
  const envPin = process.env.ADMIN_PIN?.trim();
  if (envPin) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPin).digest();
    return crypto.timingSafeEqual(a, b);
  }
  return verifyPassword(candidate, DEFAULT_ADMIN_PASSWORD_HASH);
}

function isAuthorizedAdmin(req: AuthRequest): boolean {
  if (!req.user?.uid) return false;
  const adminToken = String(req.headers['x-admin-token'] || '');
  return verifyAdminToken(adminToken, req.user.uid);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public catalog additions (cached offline on client via IndexedDB)
  app.get('/api/catalog', async (_req, res) => {
    try {
      const catalog = await getCatalogAdditions();
      res.json(catalog);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur catalogue';
      res.status(500).json({ error: message });
    }
  });

  // Registration (mandatory for every new user)
  app.post('/api/auth/register', async (req, res) => {
    try {
      const body = req.body || {};
      const displayName = String(body.displayName || '').trim();
      const email = normalizeEmail(String(body.email || ''));
      const rawFb = String(body.facebookProfile || '').trim();
      const facebookProfile = rawFb ? normalizeFacebookProfile(rawFb) : null;
      const password = String(body.password || '');

      if (displayName.length < 2 || displayName.length > 120) {
        return res.status(400).json({ error: 'Saisis ton nom complet (au moins 2 caractères).' });
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: 'Adresse e-mail invalide.' });
      }
      if (password.length < 6 || password.length > 128) {
        return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères.' });
      }

      const existingEmail = await findUserByEmail(email);
      if (existingEmail) {
        return res.status(409).json({
          error: 'Un compte existe déjà avec cette adresse e-mail. Connecte-toi directement.',
        });
      }

      if (facebookProfile) {
        const existingFb = await findUserByFacebookProfile(facebookProfile);
        if (existingFb) {
          return res.status(409).json({
            error: 'Ce profil Facebook est déjà associé à un autre compte inscrit.',
          });
        }
      }

      const passwordHash = await hashPassword(password);
      const uid = `usr_${crypto.randomUUID()}`;
      const created = await registerUserAccount({
        uid,
        email,
        facebookProfile,
        passwordHash,
        authProvider: facebookProfile ? 'facebook' : 'email',
        displayName,
        schoolLevel: typeof body.schoolLevel === 'string' ? body.schoolLevel : 'Lycée',
      });

      const token = signSessionToken({
        uid: created.uid,
        email: created.email,
        name: created.displayName,
      });

      return res.status(201).json({
        token,
        user: {
          uid: created.uid,
          email: created.email,
          displayName: created.displayName,
          facebookProfile: created.facebookProfile,
          schoolLevel: created.schoolLevel,
        },
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur lors de l’inscription.';
      return res.status(500).json({ error: message });
    }
  });

  // Login for already-registered users (via email or Facebook profile)
  app.post('/api/auth/login', async (req, res) => {
    try {
      const body = req.body || {};
      const identifier = String(body.identifier || '').trim();
      const password = String(body.password || '');
      const loginMethod = body.loginMethod === 'facebook' ? 'facebook' : 'email';

      if (!identifier || !password) {
        return res.status(400).json({
          error:
            loginMethod === 'facebook'
              ? 'Saisis ton profil Facebook et ton mot de passe.'
              : 'Saisis ton adresse e-mail (ou profil Facebook) et ton mot de passe.',
        });
      }

      const userRecord =
        loginMethod === 'facebook'
          ? (await findUserByFacebookProfile(identifier)) ||
            (identifier.includes('@') ? await findUserByEmail(identifier) : null)
          : await findUserByEmailOrFacebook(identifier);

      if (!userRecord) {
        return res.status(404).json({
          error:
            'Aucun compte inscrit trouvé. Tout nouvel usager doit obligatoirement s’inscrire pour accéder à l’application.',
          code: 'USER_NOT_REGISTERED',
        });
      }

      if (!userRecord.passwordHash) {
        return res.status(400).json({
          error: 'Ce compte utilise la connexion Google. Clique sur l’icône Google ci-dessous.',
        });
      }

      const valid = await verifyPassword(password, userRecord.passwordHash);
      if (!valid) {
        return res.status(401).json({ error: 'Identifiant ou mot de passe incorrect.' });
      }

      const token = signSessionToken({
        uid: userRecord.uid,
        email: userRecord.email,
        name: userRecord.displayName,
      });

      return res.json({
        token,
        user: {
          uid: userRecord.uid,
          email: userRecord.email,
          displayName: userRecord.displayName,
          facebookProfile: userRecord.facebookProfile,
          schoolLevel: userRecord.schoolLevel,
        },
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur de connexion.';
      return res.status(500).json({ error: message });
    }
  });

  // Google Auth verification (enforces mandatory registration for new users)
  app.post('/api/auth/google', async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Jeton Google manquant.' });
      }
      const idToken = authHeader.slice(7).trim();
      const decoded = await adminAuth.verifyIdToken(idToken);
      const email = normalizeEmail(decoded.email || '');
      const mode = req.body?.mode === 'register' ? 'register' : 'login';
      const rawFb = String(req.body?.facebookProfile || '').trim();
      const facebookProfile = rawFb ? normalizeFacebookProfile(rawFb) : null;

      let existing = (await findUserByUid(decoded.uid)) || (email ? await findUserByEmail(email) : null);

      if (!existing && mode === 'login') {
        return res.status(404).json({
          error:
            'Ce compte Google n’est pas encore inscrit. Tout nouvel usager doit obligatoirement s’inscrire pour accéder à l’application.',
          code: 'USER_NOT_REGISTERED',
          prefill: {
            email,
            displayName: typeof decoded.name === 'string' ? decoded.name : '',
          },
        });
      }

      if (!existing && mode === 'register') {
        if (facebookProfile) {
          const existingFb = await findUserByFacebookProfile(facebookProfile);
          if (existingFb) {
            return res.status(409).json({
              error: 'Ce profil Facebook est déjà associé à un autre compte.',
            });
          }
        }
        existing = await registerUserAccount({
          uid: decoded.uid,
          email: email || `${decoded.uid}@ivoirmaths.local`,
          facebookProfile,
          passwordHash: null,
          authProvider: 'google',
          displayName:
            (typeof decoded.name === 'string' && decoded.name.trim()) ||
            String(req.body?.displayName || '').trim() ||
            "Élève IVOIR'MATHS",
        });
      }

      return res.json({
        user: {
          uid: existing!.uid,
          email: existing!.email,
          displayName: existing!.displayName,
          facebookProfile: existing!.facebookProfile,
          schoolLevel: existing!.schoolLevel,
        },
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur Google Auth.';
      return res.status(401).json({ error: message });
    }
  });

  // Authenticated user profile & progress sync
  app.get('/api/user/state', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email || '';
      const displayName = typeof req.user!.name === 'string' ? req.user!.name : undefined;
      const data = await getUserFullState(uid, email, displayName);
      res.json(data);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur serveur';
      res.status(500).json({ error: message });
    }
  });

  app.put('/api/user/state', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email || '';
      const body = req.body || {};

      await upsertUserFullState(uid, email, {
        displayName: String(body.displayName || "Élève IVOIR'MATHS").slice(0, 120),
        schoolLevel: String(body.schoolLevel || 'Lycée').slice(0, 60),
        dailyGoal: Math.max(1, Math.min(50, Number(body.dailyGoal || 5))),
        favorites: Array.isArray(body.favorites) ? body.favorites : [],
        history: Array.isArray(body.history) ? body.history : [],
        masteredIds: Array.isArray(body.masteredIds) ? body.masteredIds : [],
        quizScores: body.quizScores && typeof body.quizScores === 'object' ? body.quizScores : {},
        stats: body.stats && typeof body.stats === 'object' ? body.stats : {
          totalViews: 0,
          categoryViews: {},
          quizzesCompleted: 0,
          bestChallengeScore: 0,
          lastActiveAt: Date.now(),
        },
      });
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur de synchronisation';
      res.status(500).json({ error: message });
    }
  });

  // Admin password verification endpoint (no hints, server-only check)
  app.post('/api/admin/verify', requireAuth, async (req: AuthRequest, res) => {
    try {
      const password = String(req.body?.password || '');
      const valid = await verifyAdminPassword(password);
      if (!valid) {
        return res.status(401).json({ error: 'Mot de passe administrateur incorrect.' });
      }
      const adminToken = signAdminToken(req.user!.uid);
      return res.json({ adminToken });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur de vérification.';
      return res.status(500).json({ error: message });
    }
  });

  // Admin routes (require authenticated user + valid signed x-admin-token)
  app.post('/api/admin/categories', requireAuth, async (req: AuthRequest, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(403).json({ error: 'Accès administrateur refusé.' });
    }
    try {
      await insertCustomCategory(req.body, req.user!.uid);
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur création catégorie';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/formulas', requireAuth, async (req: AuthRequest, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(403).json({ error: 'Accès administrateur refusé.' });
    }
    try {
      await upsertCustomFormula(req.body, req.user!.uid, false);
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur enregistrement formule';
      res.status(500).json({ error: message });
    }
  });

  app.delete('/api/admin/formulas/:id', requireAuth, async (req: AuthRequest, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(403).json({ error: 'Accès administrateur refusé.' });
    }
    try {
      await markFormulaDeleted(String(req.params.id), req.user!.uid);
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur suppression formule';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/exercises', requireAuth, async (req: AuthRequest, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(403).json({ error: 'Accès administrateur refusé.' });
    }
    try {
      await insertCustomExercise(req.body, req.user!.uid);
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur ajout exercice';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/quizzes', requireAuth, async (req: AuthRequest, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(403).json({ error: 'Accès administrateur refusé.' });
    }
    try {
      await insertCustomQuiz(req.body, req.user!.uid);
      res.json({ ok: true });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Erreur publication quiz';
      res.status(500).json({ error: message });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Point d’accès API introuvable.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const useHmr = process.env.DISABLE_HMR !== 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: useHmr ? { server: httpServer } : false,
        ws: useHmr ? { server: httpServer } : false,
      },
      appType: 'spa',
    });

    if (!useHmr) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const result = await vite.transformRequest('/@vite/client');
          if (!result) {
            return next();
          }
          const patched = result.code
            .replaceAll('await wsTransport.connect(handlers);', 'return;')
            .replaceAll('await wsTransport.disconnect();', 'return;')
            .replaceAll('wsTransport.send(data);', 'return;');
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          return res.status(200).send(patched);
        } catch (err) {
          return next(err);
        }
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`IVOIR'MATHS PRO server listening on port ${PORT}`);
  });
}

startServer();
