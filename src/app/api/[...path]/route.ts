import type { NextRequest } from 'next/server';
import { handleApiRequest } from '@/server/api-controller';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = { params: Promise<{ path: string[] }> };

async function handler(request: NextRequest, context: RouteContext) {
  return handleApiRequest(request, (await context.params).path);
}

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
