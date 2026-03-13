import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiXCircle,
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowRight,
  FiUsers,
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

async function getSchedules() {
  return prisma.schedule.findMany({
    orderBy: { startDate: 'asc' },
    where: {
      startDate: { gte: new Date() }
    },
    take: 10
  });
}

async function getStats() {
  const [total, confirmed, pending] = await Promise.all([
    prisma.schedule.count({ where: { startDate: { gte: new Date() } } }),
    prisma.schedule.count({ where: { status: 'confirmed', startDate: { gte: new Date() } } }),
    prisma.schedule.count({ where: { status: 'pending', startDate: { gte: new Date() } } }),
  ]);
  return { total, confirmed, pending };
}

export default async function HomePage() {
  const schedules = await getSchedules();
  const stats = await getStats();

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'confirmed':
        return {
          label: 'Dikonfirmasi',
          color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: FiCheckCircle
        };
      case 'pending':
        return {
          label: 'Menunggu',
          color: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: FiClock
        };
      case 'cancelled':
        return {
          label: 'Dibatalkan',
          color: 'bg-red-500/10 text-red-400 border-red-500/30',
          icon: FiXCircle
        };
      default:
        return {
          label: status,
          color: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
          icon: FiClock
        };
    }
  };

  const getCardGradient = (index: number) => {
    const gradients = [
      'from-violet-500 to-purple-600',
      'from-blue-500 to-cyan-600',
      'from-emerald-500 to-teal-600',
      'from-rose-500 to-pink-600',
      'from-amber-500 to-orange-600',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-gradient-to-br from-emerald-500/15 to-teal-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <FiCalendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-white">Balai Sidang</h1>
                <p className="text-xs sm:text-sm text-gray-400">Unismuh Makassar</p>
              </div>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105"
            >
              <HiSparkles className="w-4 h-4" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 text-sm mb-6">
              <HiSparkles className="w-4 h-4 text-yellow-400" />
              <span>Sistem Booking Online</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Jadwal <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Balai Sidang</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
              Lihat ketersediaan jadwal dan booking ruangan untuk acara Anda di Balai Sidang Universitas Muhammadiyah Makassar
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-10 sm:mb-16">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-blue-500/30 transition-all">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <FiCalendar className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-gray-400 mb-1">Total Jadwal</p>
                    <p className="text-2xl sm:text-4xl font-bold text-white">{stats.total}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-emerald-500/30 transition-all">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <FiCheckCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-gray-400 mb-1">Dikonfirmasi</p>
                    <p className="text-2xl sm:text-4xl font-bold text-white">{stats.confirmed}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-amber-500/30 transition-all">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <FiClock className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-gray-400 mb-1">Menunggu</p>
                    <p className="text-2xl sm:text-4xl font-bold text-white">{stats.pending}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Jadwal Mendatang</h3>
                <p className="text-gray-400 text-sm">Daftar booking yang akan datang</p>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
                <FiUsers className="w-4 h-4" />
                <span>{schedules.length} jadwal tersedia</span>
              </div>
            </div>

            {schedules.length === 0 ? (
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-500/10 to-slate-500/10 rounded-3xl blur-xl"></div>
                <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-12 sm:p-20 text-center border border-white/10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FiCalendar className="w-10 h-10 sm:w-12 sm:h-12 text-gray-500" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-white mb-3">Belum Ada Jadwal</h4>
                  <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-6">
                    Tidak ada jadwal booking yang akan datang saat ini.
                  </p>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:scale-105 transition-all"
                  >
                    <HiSparkles className="w-4 h-4" />
                    Buat Booking Sekarang
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:gap-5">
                {schedules.map((schedule, index) => {
                  const statusInfo = getStatusInfo(schedule.status);
                  const StatusIcon = statusInfo.icon;
                  const cardGradient = getCardGradient(index);

                  return (
                    <div key={schedule.id} className="group relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${cardGradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                      <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
                        {/* Top gradient line */}
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cardGradient}`}></div>

                        {/* Mobile Layout */}
                        <div className="flex sm:hidden items-start gap-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${cardGradient} rounded-xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg`}>
                            <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                              {new Date(schedule.startDate).toLocaleDateString('id-ID', { month: 'short' })}
                            </span>
                            <span className="text-xl font-bold leading-none">
                              {new Date(schedule.startDate).getDate()}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-white mb-2 line-clamp-2">
                              {schedule.instansi}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mb-3">
                              <span className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg">
                                <FiDollarSign className="w-3 h-3 text-emerald-400" />
                                {formatCurrency(schedule.tarif)}
                              </span>
                            </div>
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${statusInfo.color}`}>
                              <StatusIcon className="w-3 h-3" />
                              {statusInfo.label}
                            </div>
                          </div>
                        </div>

                        {/* Desktop Layout */}
                        <div className="hidden sm:flex items-center justify-between gap-6">
                          <div className="flex items-center gap-5 flex-1">
                            <div className={`w-20 h-20 bg-gradient-to-br ${cardGradient} rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                              <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                                {new Date(schedule.startDate).toLocaleDateString('id-ID', { month: 'short' })}
                              </span>
                              <span className="text-2xl font-bold leading-none">
                                {new Date(schedule.startDate).getDate()}
                              </span>
                              <span className="text-xs opacity-60">
                                {new Date(schedule.startDate).getFullYear()}
                              </span>
                            </div>

                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                {schedule.instansi}
                              </h4>
                              <div className="flex flex-wrap items-center gap-3 text-sm">
                                <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg text-gray-300">
                                  <FiCalendar className="w-4 h-4 text-blue-400" />
                                  {formatDate(schedule.startDate)}
                                </span>
                                <span className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-lg text-emerald-400 font-semibold">
                                  <FiDollarSign className="w-4 h-4" />
                                  {formatCurrency(schedule.tarif)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border ${statusInfo.color}`}>
                            <StatusIcon className="w-4 h-4" />
                            {statusInfo.label}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CTA Section */}
          <div className="relative mt-12 sm:mt-16">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-3xl blur-xl"></div>
            <div className="relative bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-blue-500/20 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Ingin Booking Ruangan?</h3>
              <p className="text-gray-400 mb-6 max-w-lg mx-auto">
                Login untuk melakukan booking atau hubungi kami untuk informasi lebih lanjut
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-xl shadow-xl shadow-blue-500/30 transition-all hover:scale-105"
                >
                  <HiSparkles className="w-5 h-5" />
                  Login / Daftar
                  <FiArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:0411866972"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/20 transition-all"
                >
                  <FiPhone className="w-5 h-5" />
                  Hubungi Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900/50 border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <FiCalendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Balai Sidang</h4>
                  <p className="text-xs text-gray-400">Unismuh Makassar</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Gedung serba guna untuk berbagai acara dengan fasilitas modern.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-white mb-4">Kontak</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <FiMapPin className="w-4 h-4 text-blue-400" />
                  <span>Jl. Sultan Alauddin No. 259</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiPhone className="w-4 h-4 text-blue-400" />
                  <span>(0411) 866972</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiMail className="w-4 h-4 text-blue-400" />
                  <span>balaisidang@unismuh.ac.id</span>
                </li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link href="/schedules" className="hover:text-blue-400 transition-colors">Lihat Jadwal</Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-blue-400 transition-colors">Login</Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-blue-400 transition-colors">Daftar</Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="font-bold text-white mb-4">Jam Operasional</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-blue-400" />
                  <span>Senin - Jumat</span>
                </li>
                <li className="pl-6">08:00 - 16:00 WITA</li>
                <li className="flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-blue-400" />
                  <span>Sabtu</span>
                </li>
                <li className="pl-6">08:00 - 12:00 WITA</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 Balai Sidang Unismuh Makassar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
