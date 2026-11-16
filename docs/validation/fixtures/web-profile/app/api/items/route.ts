import { itemSchema } from '../../../lib/item-schema';

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return Response.json({ error: 'JSON inválido.' }, { status: 400 }); }
  const result = itemSchema.safeParse(body);
  if (!result.success) return Response.json({ error: 'Dados inválidos.', fields: result.error.flatten().fieldErrors }, { status: 400 });
  return Response.json({ item: result.data }, { status: 200 });
}
