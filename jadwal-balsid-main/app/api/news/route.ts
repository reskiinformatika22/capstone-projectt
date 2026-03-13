import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// This API route is for backward compatibility
// New features should use server actions in lib/schedule-actions.ts

export async function GET() {
  try {
    const schedules = await prisma.schedule.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(schedules);
  } catch (error) {
    console.error('Error fetching schedules:', error);
    return NextResponse.json({ error: 'Failed to fetch schedule data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { instansi, tarif, startDate, endDate, status } = await request.json();
    const newSchedule = await prisma.schedule.create({
      data: {
        instansi,
        tarif: Number(tarif),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status: status || 'pending',
      },
    });
    return NextResponse.json(newSchedule);
  } catch (error) {
    console.error('Error creating schedule:', error);
    return NextResponse.json({ error: 'Failed to create schedule' }, { status: 500 });
  }
}


export async function PUT(request: Request) {
  try {
    const { id, instansi, tarif, startDate, endDate, status } = await request.json();
    const updatedSchedule = await prisma.schedule.update({
      where: { id },
      data: {
        instansi,
        tarif: Number(tarif),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status,
      },
    });
    return NextResponse.json(updatedSchedule);
  } catch (error) {
    console.error('Error updating schedule:', error);
    return NextResponse.json({ error: 'Failed to update schedule' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    await prisma.schedule.delete({
      where: { id },
    });
    return NextResponse.json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    console.error('Error deleting schedule:', error);
    return NextResponse.json({ error: 'Failed to delete schedule' }, { status: 500 });
  }
}
