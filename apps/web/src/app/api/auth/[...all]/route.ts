import { toNextJsHandler } from 'better-auth/next-js';
import { getAuth } from '@/lib/auth';

async function handle(request: Request) {
  const { GET, POST } = toNextJsHandler(getAuth());
  return request.method === 'GET' ? GET(request) : POST(request);
}

export const GET = handle;
export const POST = handle;
