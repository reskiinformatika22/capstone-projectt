'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const ScheduleSchema = z.object({
    instansi: z.string().min(3, 'Nama instansi minimal 3 karakter'),
    tarif: z.number().min(0, 'Tarif tidak boleh negatif'),
    startDate: z.date(),
    endDate: z.date(),
    status: z.enum(['pending', 'confirmed', 'cancelled']).default('pending'),
});

export async function createSchedule(prevState: unknown, formData: FormData) {
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
        return { error: 'Unauthorized' };
    }

    const rawData = {
        instansi: formData.get('instansi') as string,
        tarif: parseInt(formData.get('tarif') as string) || 0,
        startDate: new Date(formData.get('startDate') as string),
        endDate: new Date(formData.get('endDate') as string),
        status: (formData.get('status') as string) || 'pending',
    };

    const validated = ScheduleSchema.safeParse(rawData);

    if (!validated.success) {
        return {
            error: 'Validasi gagal',
            fieldErrors: validated.error.flatten().fieldErrors
        };
    }

    try {
        await prisma.schedule.create({
            data: {
                ...validated.data,
                createdById: session.user.id,
            }
        });
    } catch (error) {
        return { error: 'Gagal membuat jadwal' };
    }

    revalidatePath('/admin/schedules');
    redirect('/admin/schedules');
}

export async function updateSchedule(id: string, prevState: unknown, formData: FormData) {
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
        return { error: 'Unauthorized' };
    }

    const rawData = {
        instansi: formData.get('instansi') as string,
        tarif: parseInt(formData.get('tarif') as string) || 0,
        startDate: new Date(formData.get('startDate') as string),
        endDate: new Date(formData.get('endDate') as string),
        status: (formData.get('status') as string) || 'pending',
    };

    const validated = ScheduleSchema.safeParse(rawData);

    if (!validated.success) {
        return {
            error: 'Validasi gagal',
            fieldErrors: validated.error.flatten().fieldErrors
        };
    }

    try {
        await prisma.schedule.update({
            where: { id },
            data: validated.data,
        });
    } catch (error) {
        return { error: 'Gagal update jadwal' };
    }

    revalidatePath('/admin/schedules');
    redirect('/admin/schedules');
}

export async function deleteSchedule(id: string) {
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
        return { error: 'Unauthorized' };
    }

    try {
        await prisma.schedule.delete({
            where: { id }
        });
    } catch (error) {
        return { error: 'Gagal menghapus jadwal' };
    }

    revalidatePath('/admin/schedules');
    return { success: true };
}

export async function getSchedules() {
    return prisma.schedule.findMany({
        orderBy: { createdAt: 'desc' },
        include: { createdBy: { select: { name: true } } }
    });
}

export async function getScheduleById(id: string) {
    return prisma.schedule.findUnique({
        where: { id },
        include: { createdBy: { select: { name: true } } }
    });
}
