import { getUmas, votarUma } from '@/lib/umas';

// GET /api/umas → lista de umas ordenada por votos
export async function GET() {
  return Response.json(await getUmas());
}

// POST /api/umas con { "slug": "..." } → suma un voto
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.slug !== 'string') {
    return Response.json({ error: 'Falta "slug" en el body' }, { status: 400 });
  }

  const uma = await votarUma(body.slug);
  if (!uma) {
    return Response.json({ error: 'Uma no encontrada' }, { status: 404 });
  }
  return Response.json(uma, { status: 201 });
}
