import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const rsvps = await prisma.rsvp.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(rsvps);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch RSVP' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rsvp = await prisma.rsvp.create({
      data: {
        name: body.name,
        status: body.status,
        guestCount: body.guestCount,
        message: body.message,
      },
    });
    return NextResponse.json(rsvp);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create RSVP' }, { status: 500 });
  }
}
