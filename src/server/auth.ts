import 'server-only';
import type { NextRequest } from 'next/server';
import { SignJWT, jwtVerify } from 'jose';
import type { AdminPrincipal } from './cqrs/messages';
import { TooManyRequestsError, UnauthorizedError } from './errors';

const attempts = new Map<string, { count: number; resetAt: number }>();

function jwtKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET must contain at least 32 characters.');
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminSession(principal: AdminPrincipal) {
  return new SignJWT({ email: principal.email, name: principal.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(principal.sub)
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(jwtKey());
}

export async function verifyAdminSession(token: string): Promise<AdminPrincipal> {
  try {
    const { payload } = await jwtVerify(token, jwtKey(), {
      algorithms: ['HS256'],
    });
    if (
      !payload.sub ||
      typeof payload.email !== 'string' ||
      typeof payload.name !== 'string'
    ) {
      throw new Error('Invalid session payload.');
    }
    return { sub: payload.sub, email: payload.email, name: payload.name };
  } catch {
    throw new UnauthorizedError('Your session has expired.');
  }
}

export async function requireAdmin(request: NextRequest) {
  const bearer = request.headers
    .get('authorization')
    ?.replace(/^Bearer\s+/i, '');
  const token = request.cookies.get('gb_admin')?.value ?? bearer;
  if (!token) throw new UnauthorizedError();
  return verifyAdminSession(token);
}

export function consumeLoginAttempt(request: NextRequest, email: string) {
  const address =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  const key = `${address}:${email.toLowerCase()}`;
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + 60_000 });
    return;
  }
  if (current.count >= 5) throw new TooManyRequestsError();
  current.count += 1;
}

export function clearLoginAttempts(request: NextRequest, email: string) {
  const address =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  attempts.delete(`${address}:${email.toLowerCase()}`);
}
