import type { NextFunction, Request, Response } from 'express';
import { adminAuth } from '../lib/firebase-admin.ts';
import { verifySessionToken } from '../lib/session.ts';

export interface AuthenticatedUser {
  uid: string;
  email?: string;
  name?: string;
}

export interface AuthRequest extends Request {
  user?: AuthenticatedUser;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Non autorisé : jeton manquant.' });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: 'Non autorisé : jeton invalide.' });
  }

  // Check custom server-signed session token first
  const sessionUser = verifySessionToken(token);
  if (sessionUser) {
    req.user = {
      uid: sessionUser.uid,
      email: sessionUser.email,
      name: sessionUser.name,
    };
    return next();
  }

  // Otherwise verify Firebase ID token
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      name: typeof decodedToken.name === 'string' ? decodedToken.name : undefined,
    };
    return next();
  } catch (error) {
    console.error('Error verifying auth token:', error);
    return res.status(401).json({ error: 'Non autorisé : jeton invalide.' });
  }
};
