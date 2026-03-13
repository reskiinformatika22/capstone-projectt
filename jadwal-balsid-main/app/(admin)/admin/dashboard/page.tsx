import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { FiCalendar, FiDollarSign, FiClock, FiCheckCircle } from 'react-icons/fi';

async function getStats() {
    const [totalSchedules, confirmedSchedules, pendingSchedules, totalRevenue] = await Promise.all([
        prisma.schedule.count(),
        prisma.schedule.count({ where: { status: 'confirmed' } }),
        prisma.schedule.count({ where: { status: 'pending' } }),
        prisma.schedule.aggregate({
            where: { status: 'confirmed' },
            _sum: { tarif: true }
        })
    ]);

    return {
        totalSchedules,
        confirmedSchedules,
        pendingSchedules,
        totalRevenue: totalRevenue._sum.tarif || 0
    };
}

async function getRecentSchedules() {
    return prisma.schedule.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { createdBy: { select: { name: true } } }
    });
}

export default async function AdminDashboard() {
    const session = await auth();
    const stats = await getStats();
    const recentSchedules = await getRecentSchedules();

    const statCards = [
        {
            label: 'Total Jadwal',
            value: stats.totalSchedules,
            icon: FiCalendar,
            gradient: 'from-purple-500 to-pink-500',
            glow: 'glow-purple'
        },
        {
            label: 'Confirmed',
            value: stats.confirmedSchedules,
            icon: FiCheckCircle,
            gradient: 'from-green-400 to-emerald-500',
            glow: 'glow-cyan'
        },
        {
            label: 'Pending',
            value: stats.pendingSchedules,
            icon: FiClock,
            gradient: 'from-orange-400 to-amber-500',
            glow: 'glow-pink'
        },
        {
            label: 'Total Revenue',
            value: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(stats.totalRevenue),
            icon: FiDollarSign,
            gradient: 'from-cyan-400 to-blue-500',
            glow: 'glow-cyan'
        },
    ];

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'badge-confirmed';
            case 'pending':
                return 'badge-pending';
            case 'cancelled':
                return 'badge-cancelled';
            default:
                return '';
        }
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">
                        Selamat datang, <span className="gradient-text">{session?.user?.name}</span>
                    </h1>
                    <p className="text-gray-400 mt-1">Admin Dashboard - Balai Sidang UMM</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="px-4 py-2 rounded-xl glass text-sm text-gray-300">
                        {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <div
                        key={stat.label}
                        className={`card-stat ${stat.glow} animate-fadeIn`}
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient}`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Schedules */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Jadwal Terbaru</h2>
                    <a href="/admin/schedules" className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
                        Lihat Semua →
                    </a>
                </div>

                <div className="overflow-x-auto">
                    <table className="table-modern">
                        <thead>
                            <tr>
                                <th>Instansi</th>
                                <th>Tarif</th>
                                <th>Periode</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentSchedules.map((schedule, index) => (
                                <tr
                                    key={schedule.id}
                                    className="animate-fadeIn"
                                    style={{ animationDelay: `${(index + 4) * 100}ms` }}
                                >
                                    <td>
                                        <div>
                                            <p className="font-medium text-white">{schedule.instansi}</p>
                                            <p className="text-xs text-gray-500">by {schedule.createdBy?.name || 'Unknown'}</p>
                                        </div>
                                    </td>
                                    <td className="text-gray-300">
                                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(schedule.tarif)}
                                    </td>
                                    <td className="text-gray-400 text-sm">
                                        {formatDate(schedule.startDate)} - {formatDate(schedule.endDate)}
                                    </td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(schedule.status)}`}>
                                            {schedule.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
