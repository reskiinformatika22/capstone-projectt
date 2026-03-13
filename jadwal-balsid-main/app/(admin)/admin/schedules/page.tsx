import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { FiPlus, FiCalendar } from 'react-icons/fi';
import ScheduleTable from '@/components/ScheduleTable';

async function getSchedules() {
  return prisma.schedule.findMany({
    orderBy: { createdAt: 'desc' },
    include: { createdBy: { select: { name: true } } }
  });
}

export default async function AdminSchedulesPage() {
  const schedules = await getSchedules();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FiCalendar className="text-purple-400" />
            Manajemen Jadwal
          </h1>
          <p className="text-gray-400 mt-1">Kelola semua jadwal penyewaan Balai Sidang</p>
        </div>
        <Link href="/admin/schedules/create" className="btn-primary flex items-center gap-2">
          <FiPlus />
          Buat Jadwal
        </Link>
      </div>

      {/* Table */}
      <div className="card">
        <ScheduleTable schedules={schedules} isAdmin={true} />
      </div>
    </div>
  );
}
