import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const wishes = await prisma.guestWish.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(wishes);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch wishes' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const wish = await prisma.guestWish.create({
      data: {
        name: body.name,
        message: body.message,
      },
    });
    return NextResponse.json(wish);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create wish' }, { status: 500 });
  }
}
