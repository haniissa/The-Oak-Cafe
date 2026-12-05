import { handle } from 'hono/vercel';
import { oakHonoApp } from '@/lib/hono-app';

export const runtime = 'nodejs';

export const GET = handle(oakHonoApp);
export const POST = handle(oakHonoApp);
export const PUT = handle(oakHonoApp);
export const DELETE = handle(oakHonoApp);
