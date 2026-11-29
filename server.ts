import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { AuthRequest, requireAuth } from './src/middleware/auth.ts';
import {
  getCatalogAdditions,
  getUserFullState,
  insertCustomCategory,
  insertCustomExercise,
  insertCustomQuiz,
  markFormulaDeleted,
  upsertCustomFormula,
  upsertUserFullState,
} from './src/db/repository.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OWNER_EMAIL = 'ahoretjeancyrille777@gmail.com';
const ADMIN_PIN = process.env.ADMIN_PIN || '2026';

function isAuthorizedAdmin(req: AuthRequest): boolean {
  const email = req.user?.email?.toLowerCase();
  const pin = req.headers['x-admin-pin'];
  return email === OWNER_EMAIL || pin === ADMIN_PIN;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '2mb' }));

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

  // Admin routes (require authenticated Firebase user + owner email or admin PIN)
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

  if (process.env.NODE_ENV !== 'production') {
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
