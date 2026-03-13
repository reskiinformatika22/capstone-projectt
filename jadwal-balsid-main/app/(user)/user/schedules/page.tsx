import { prisma } from '@/lib/prisma';
import { FiCalendar } from 'react-icons/fi';
import ScheduleTable from '@/components/ScheduleTable';

async function getSchedules() {
    return prisma.schedule.findMany({
        orderBy: { startDate: 'asc' },
        include: { createdBy: { select: { name: true } } }
    });
}

export default async function UserSchedulesPage() {
    const schedules = await getSchedules();

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <FiCalendar className="text-cyan-400" />
                    Daftar Jadwal
                </h1>
                <p className="text-gray-400 mt-1">Lihat semua jadwal yang tersedia di Balai Sidang</p>
            </div>

            {/* Table */}
            <div className="card">
                <ScheduleTable schedules={schedules} isAdmin={false} />
            </div>
        </div>
    );
}
