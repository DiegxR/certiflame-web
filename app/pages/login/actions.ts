'use server';

import { fetchJson } from '@/app/lib/api';
import type { User, UserRole as AuthUserRole } from '@/store/auth-store';

interface LoginResponse {
  access_token: string;
}

interface JwtPayload {
  sub?: string;
  email?: string;
  username?: string;
  role?: AuthUserRole;
}

interface LoginResult {
  token: string;
  user: User;
}

const getBackendUrl = () => {
  const url = process.env.NEST_BACKEND_URL?.replace(/\/+$/, "");
  if (!url) {
    throw new Error("NEST_BACKEND_URL no está configurada en el servidor");
  }
  return url;
};

function decodeJwtPayload<T>(token: string): T | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const payload = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
    return JSON.parse(payload) as T;
  } catch {
    return null;
  }
}

function getUserFromToken(token: string): User | null {
  const payload = decodeJwtPayload<JwtPayload>(token);

  if (!payload?.sub || !payload?.email || !payload?.role) {
    return null;
  }

  return {
    id: payload.sub,
    email: payload.email,
    name: payload.username || '',
    role: payload.role,
  };
}

export async function loginServerAction(email: string, password: string): Promise<LoginResult> {
  const backendUrl = getBackendUrl();
  const data = await fetchJson<LoginResponse>(`${backendUrl}/auth/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    cache: 'no-store',
  });

  const token = data.access_token;
  if (!token) {
    throw new Error('No se recibió token de autenticación');
  }

  const user = getUserFromToken(token);
  if (!user) {
    throw new Error('No se pudo leer la información del usuario del token');
  }

  return { token, user };
}
