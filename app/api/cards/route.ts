import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserFromRequest } from "@/lib/auth";

export async function GET(request: Request) {
  const user = await getCurrentUserFromRequest(request as any);

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const cards = await prisma.card.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(cards);
}

export async function POST(request: Request) {
  const user = await getCurrentUserFromRequest(request as any);

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json();
  const card = await prisma.card.create({
    data: {
      name: body.name,
      type: body.type,
      hp: Number(body.hp),
      attack: body.attack,
      description: body.description,
      imageUrl: body.imageUrl,
      rarity: body.rarity,
      userId: user.id,
    },
  });

  return NextResponse.json(card, { status: 201 });
}
