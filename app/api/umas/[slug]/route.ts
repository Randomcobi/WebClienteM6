import { getUma } from '@/lib/umas';

// GET /api/umas/:slug → una uma o 404
export async function GET(_request: Request, { params }: RouteContext<'/api/umas/[slug]'>) {
  const { slug } = await params;
  const uma = await getUma(slug);
  if (!uma) {
    return Response.json({ error: 'Uma no encontrada' }, { status: 404 });
  }
  return Response.json(uma);
}
