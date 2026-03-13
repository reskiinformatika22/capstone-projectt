import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { FiCalendar, FiClock } from 'react-icons/fi';
import Link from 'next/link';

async function getUpcomingSchedules() {
    return prisma.schedule.findMany({
        where: {
            startDate: { gte: new Date() },
            status: { in: ['confirmed', 'pending'] }
        },
        orderBy: { startDate: 'asc' },
        take: 10
    });
}

async function getStats() {
    const [upcomingCount, confirmedCount] = await Promise.all([
        prisma.schedule.count({
            where: {
                startDate: { gte: new Date() }
            }
        }),
        prisma.schedule.count({
            where: {
                status: 'confirmed',
                startDate: { gte: new Date() }
            }
        })
    ]);

    return { upcomingCount, confirmedCount };
}

export default async function UserDashboard() {
    const session = await auth();
    const upcomingSchedules = await getUpcomingSchedules();
    const stats = await getStats();

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'from-green-500 to-emerald-500';
            case 'pending':
                return 'from-orange-500 to-amber-500';
            default:
                return 'from-gray-500 to-gray-600';
        }
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">
                        Halo, <span className="gradient-text-accent">{session?.user?.name}</span> 👋
                    </h1>
                    <p className="text-gray-400 mt-1">Lihat jadwal yang tersedia di Balai Sidang UMM</p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card-stat glow-cyan">
                    <div className="flex items-center gap-4">
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500">
                            <FiCalendar className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Jadwal Mendatang</p>
                            <p className="text-3xl font-bold text-white">{stats.upcomingCount}</p>
                        </div>
                    </div>
                </div>
                <div className="card-stat glow-purple">
                    <div className="flex items-center gap-4">
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500">
                            <FiClock className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Sudah Dikonfirmasi</p>
                            <p className="text-3xl font-bold text-white">{stats.confirmedCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Upcoming Schedules */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Jadwal Mendatang</h2>
                    <Link
                        href="/user/schedules"
                        className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
                    >
                        Lihat Semua →
                    </Link>
                </div>

                {upcomingSchedules.length === 0 ? (
                    <div className="card text-center py-12">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                            <FiCalendar className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-400">Belum ada jadwal mendatang</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {upcomingSchedules.map((schedule, index) => (
                            <div
                                key={schedule.id}
                                className="card hover:scale-[1.02] transition-transform"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${getStatusColor(schedule.status)} mb-4`}></div>
                                <h3 className="font-semibold text-white text-lg mb-2">{schedule.instansi}</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <FiCalendar className="w-4 h-4" />
                                        <span>{formatDate(schedule.startDate)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <FiClock className="w-4 h-4" />
                                        <span>s/d {formatDate(schedule.endDate)}</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                                    <span className={`badge ${schedule.status === 'confirmed' ? 'badge-confirmed' : 'badge-pending'}`}>
                                        {schedule.status}
                                    </span>
                                    <span className="text-gray-400 text-sm">
                                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(schedule.tarif)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
