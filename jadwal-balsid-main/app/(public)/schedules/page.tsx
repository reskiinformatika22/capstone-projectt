import { prisma } from '@/lib/prisma';
import { FiCalendar, FiClock, FiDollarSign, FiCheckCircle, FiClock as FiPending, FiXCircle, FiArrowLeft, FiMapPin, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import Link from 'next/link';
import Image from 'next/image';

async function getSchedules() {
  return prisma.schedule.findMany({
    orderBy: { startDate: 'asc' },
    where: {
      startDate: { gte: new Date() }
    }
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

export default async function PublicSchedulesPage() {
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

  const formatShortDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short'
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
          shortLabel: 'Confirmed',
          color: 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-700 border-emerald-200/50 backdrop-blur-sm',
          iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
          icon: FiCheckCircle
        };
      case 'pending':
        return {
          label: 'Menunggu',
          shortLabel: 'Pending',
          color: 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-700 border-amber-200/50 backdrop-blur-sm',
          iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
          icon: FiPending
        };
      case 'cancelled':
        return {
          label: 'Dibatalkan',
          shortLabel: 'Cancelled',
          color: 'bg-gradient-to-r from-red-500/10 to-rose-500/10 text-red-700 border-red-200/50 backdrop-blur-sm',
          iconBg: 'bg-gradient-to-br from-red-500 to-rose-500',
          icon: FiXCircle
        };
      default:
        return {
          label: status,
          shortLabel: status,
          color: 'bg-gradient-to-r from-gray-500/10 to-slate-500/10 text-gray-700 border-gray-200/50 backdrop-blur-sm',
          iconBg: 'bg-gradient-to-br from-gray-500 to-slate-500',
          icon: FiClock
        };
    }
  };

  const getCardGradient = (status: string, index: number) => {
    const gradients = [
      'from-violet-500 via-purple-500 to-fuchsia-500',
      'from-blue-500 via-cyan-500 to-teal-500',
      'from-rose-500 via-pink-500 to-orange-500',
      'from-emerald-500 via-green-500 to-lime-500',
      'from-amber-500 via-orange-500 to-red-500',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-gradient-to-br from-emerald-400/15 to-teal-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header - Glassmorphism */}
      <header className="bg-white/70 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50 shadow-lg shadow-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/" className="group flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 text-gray-500 hover:text-white bg-white/50 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 rounded-xl sm:rounded-2xl transition-all duration-300 shadow-lg shadow-black/5 hover:shadow-blue-500/25 hover:scale-105">
                <FiArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
              </Link>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl sm:rounded-2xl blur-lg opacity-40"></div>
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                    <Image
                      src="/images/logo.png"
                      width={24}
                      height={24}
                      alt="Logo"
                      className="filter brightness-0 invert"
                    />
                  </div>
                </div>
                <div>
                  <h1 className="text-base sm:text-xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">Jadwal Booking</h1>
                  <p className="text-xs sm:text-sm text-gray-500 hidden sm:flex items-center gap-1">
                    <FiMapPin className="w-3 h-3" />
                    Balai Sidang Unismuh
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/login"
              className="group relative px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center gap-2">
                <HiSparkles className="w-4 h-4" />
                Login
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Modern Gradient with Mesh */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-100"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-400/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-purple-400/30 to-pink-400/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-4 sm:mb-6">
                <HiSparkles className="w-4 h-4 text-yellow-300" />
                <span>Sistem Booking Online</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                Jadwal <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">Balai Sidang</span>
              </h2>
              <p className="text-blue-100 text-base sm:text-xl max-w-lg">
                Lihat jadwal dan ketersediaan ruangan dengan mudah dan cepat
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-3xl rotate-6"></div>
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                      <FiTrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Total Booking</p>
                      <p className="text-white text-2xl font-bold">{stats.total}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-white/80 text-sm">
                      <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                      <span>{stats.confirmed} Confirmed</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 text-sm">
                      <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                      <span>{stats.pending} Pending</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards - Floating Design */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-10">
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {/* Total Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl sm:rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-8 border border-white/50 hover:border-blue-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                  <FiCalendar className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Total Jadwal</p>
                  <p className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">{stats.total}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Confirmed Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl sm:rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-8 border border-white/50 hover:border-emerald-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-300">
                  <FiCheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Dikonfirmasi</p>
                  <p className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">{stats.confirmed}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pending Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl sm:rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-8 border border-white/50 hover:border-amber-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform duration-300">
                  <FiClock className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Menunggu</p>
                  <p className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">{stats.pending}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex items-center justify-between mb-6 sm:mb-10">
          <div>
            <h3 className="text-xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Jadwal Mendatang</h3>
            <p className="text-gray-500 text-sm sm:text-base">Daftar booking yang akan datang</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
            <FiUsers className="w-4 h-4" />
            <span>{schedules.length} jadwal tersedia</span>
          </div>
        </div>

        {schedules.length === 0 ? (
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200/50 to-slate-200/50 rounded-3xl blur-xl"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-12 sm:p-20 text-center border border-white/50">
              <div className="relative mx-auto w-24 h-24 sm:w-32 sm:h-32 mb-6 sm:mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-slate-200 rounded-full animate-pulse"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-slate-100 to-gray-100 rounded-full flex items-center justify-center">
                  <FiCalendar className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300" />
                </div>
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">Belum Ada Jadwal</h4>
              <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto mb-6">Tidak ada jadwal booking yang akan datang saat ini.</p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
              >
                <HiSparkles className="w-4 h-4" />
                Buat Booking Sekarang
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6">
            {schedules.map((schedule, index) => {
              const statusInfo = getStatusInfo(schedule.status);
              const StatusIcon = statusInfo.icon;
              const cardGradient = getCardGradient(schedule.status, index);

              return (
                <div
                  key={schedule.id}
                  className="group relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${cardGradient} rounded-2xl sm:rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl p-5 sm:p-8 border border-white/50 hover:border-blue-200/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl overflow-hidden">
                    {/* Decorative gradient line */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${cardGradient}`}></div>

                    {/* Mobile Layout */}
                    <div className="flex sm:hidden items-start gap-4">
                      <div className={`relative w-16 h-16 bg-gradient-to-br ${cardGradient} rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg`}>
                        <span className="text-[10px] font-bold opacity-90 uppercase tracking-wider">
                          {new Date(schedule.startDate).toLocaleDateString('id-ID', { month: 'short' })}
                        </span>
                        <span className="text-xl font-bold leading-none">
                          {new Date(schedule.startDate).getDate()}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h4 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight">
                            {schedule.instansi}
                          </h4>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1.5 rounded-lg">
                            <FiDollarSign className="w-3.5 h-3.5 text-emerald-500" />
                            {formatCurrency(schedule.tarif)}
                          </span>
                        </div>
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${statusInfo.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusInfo.shortLabel}
                        </div>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex items-start gap-6 flex-1">
                        <div className={`relative w-24 h-24 bg-gradient-to-br ${cardGradient} rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-xl group-hover:scale-105 transition-transform duration-300`}>
                          <div className="absolute inset-0 bg-white/10 rounded-2xl"></div>
                          <span className="relative text-xs font-bold opacity-90 uppercase tracking-wider">
                            {new Date(schedule.startDate).toLocaleDateString('id-ID', { month: 'short' })}
                          </span>
                          <span className="relative text-3xl font-bold leading-none">
                            {new Date(schedule.startDate).getDate()}
                          </span>
                          <span className="relative text-xs opacity-75">
                            {new Date(schedule.startDate).getFullYear()}
                          </span>
                        </div>

                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {schedule.instansi}
                          </h4>
                          <div className="flex flex-wrap items-center gap-3 text-sm">
                            <span className="flex items-center gap-2 bg-gradient-to-r from-slate-100 to-gray-100 px-4 py-2 rounded-xl text-gray-600 font-medium">
                              <FiCalendar className="w-4 h-4 text-blue-500" />
                              {formatDate(schedule.startDate)}
                            </span>
                            <span className="flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2 rounded-xl text-emerald-700 font-semibold">
                              <FiDollarSign className="w-4 h-4 text-emerald-500" />
                              {formatCurrency(schedule.tarif)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold border-2 ${statusInfo.color} shadow-sm`}>
                        <div className={`w-8 h-8 ${statusInfo.iconBg} rounded-lg flex items-center justify-center`}>
                          <StatusIcon className="w-4 h-4 text-white" />
                        </div>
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

      {/* Footer - Modern Design */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-12 sm:mt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-100"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-50"></div>
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    width={28}
                    height={28}
                    alt="Logo"
                    className="filter brightness-0 invert"
                  />
                </div>
              </div>
              <div>
                <p className="font-bold text-lg sm:text-xl text-white">Balai Sidang Unismuh</p>
                <p className="text-sm text-gray-400 flex items-center gap-1.5">
                  <FiMapPin className="w-3.5 h-3.5" />
                  Makassar, Indonesia
                </p>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-gray-400 text-sm mb-2">
                © 2025 Balai Sidang Unismuh Makassar
              </p>
              <p className="text-xs text-gray-500">
                Dibuat dengan ❤️ untuk kemudahan Anda
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
