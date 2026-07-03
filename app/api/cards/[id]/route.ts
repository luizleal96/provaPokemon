import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserFromRequest } from "@/lib/auth";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUserFromRequest(request as any);

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const card = await prisma.card.findFirst({ where: { id, userId: user.id } });

  if (!card) {
    return NextResponse.json({ error: "Card não encontrado." }, { status: 404 });
  }

  return NextResponse.json(card);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUserFromRequest(request as any);

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const card = await prisma.card.updateMany({
    where: { id, userId: user.id },
    data: {
      name: body.name,
      type: body.type,
      hp: Number(body.hp),
      attack: body.attack,
      description: body.description,
      imageUrl: body.imageUrl,
      rarity: body.rarity,
    },
  });

  return NextResponse.json(card);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUserFromRequest(request as any);

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const card = await prisma.card.deleteMany({ where: { id, userId: user.id } });

  return NextResponse.json(card);
}
