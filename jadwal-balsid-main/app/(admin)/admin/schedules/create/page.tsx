'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiBriefcase, FiDollarSign, FiCalendar, FiCheck, FiArrowLeft, FiPlus, FiLoader } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';
import { createSchedule } from '@/lib/schedule-actions';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';

// Format number to Rupiah display (1000000 -> 1.000.000)
const formatToRupiah = (value: string) => {
  const number = value.replace(/\D/g, '');
  return number.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

// Parse Rupiah string back to number (1.000.000 -> 1000000)
const parseFromRupiah = (value: string) => {
  return value.replace(/\./g, '');
};

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="relative">
    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
  </div>
);

// Submit Button with Loading State
const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
                relative w-full text-white font-bold py-4 px-6 rounded-2xl 
                flex items-center justify-center gap-3 transition-all duration-300 
                shadow-xl overflow-hidden group
                ${pending
          ? 'bg-gradient-to-r from-violet-400 to-purple-400 cursor-not-allowed shadow-violet-400/30'
          : 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-[1.02] active:scale-[0.98]'
        }
            `}
    >
      {pending ? (
        <>
          <LoadingSpinner />
          <span className="animate-pulse">Menyimpan jadwal...</span>
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <FiCheck className="w-5 h-5" />
          <span>Simpan Jadwal</span>
        </>
      )}

      {/* Shimmer effect when loading */}
      {pending && (
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      )}
    </button>
  );
};

export default function CreateSchedulePage() {
  const [state, formAction] = React.useActionState(createSchedule, null);
  const [tarifDisplay, setTarifDisplay] = useState<string>('');

  return (
    <div className="min-h-screen py-4 sm:py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Mobile Header with View Schedule Button */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <Link
            href="/admin/schedules"
            className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-all duration-300 group-hover:-translate-x-1">
              <FiArrowLeft className="w-5 h-5" />
            </div>
            <span className="font-medium hidden sm:inline">Kembali ke Daftar Jadwal</span>
          </Link>

          {/* View Schedule Button - Always visible on mobile */}
          <Link
            href="/admin/schedules"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <FiCalendar className="w-4 h-4" />
            <span>Lihat Jadwal</span>
          </Link>
        </div>

        {/* Form Card */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 via-purple-600/20 to-fuchsia-600/20 rounded-3xl blur-xl"></div>

          <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-900/95 to-gray-900/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="relative px-8 pt-8 pb-6">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500"></div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <FiPlus className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    Buat Jadwal Baru
                    <HiSparkles className="w-5 h-5 text-yellow-400" />
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">Isi form berikut untuk membuat jadwal booking baru</p>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {state?.error && (
              <div className="mx-8 mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-red-400 text-sm font-medium">{state.error}</p>
                </div>
              </div>
            )}

            {/* Form */}
            <form action={formAction} className="px-8 pb-8 space-y-6">
              {/* Instansi */}
              <div className="space-y-3">
                <label htmlFor="instansi" className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                  <FiBriefcase className="w-4 h-4 text-violet-400" />
                  Nama Instansi
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600/50 to-purple-600/50 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FiBriefcase className="text-gray-500 group-focus-within:text-violet-400 transition-colors" />
                    </div>
                    <input
                      type="text"
                      id="instansi"
                      name="instansi"
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300"
                      placeholder="PT. Contoh Instansi"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Tarif */}
              <div className="space-y-3">
                <label htmlFor="tarif" className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                  <FiDollarSign className="w-4 h-4 text-emerald-400" />
                  Tarif (Rupiah)
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600/50 to-teal-600/50 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-gray-500 group-focus-within:text-emerald-400 transition-colors font-semibold">Rp</span>
                    </div>
                    <input
                      type="text"
                      id="tarifDisplay"
                      value={tarifDisplay}
                      onChange={(e) => {
                        const formatted = formatToRupiah(e.target.value);
                        setTarifDisplay(formatted);
                      }}
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all duration-300"
                      placeholder="5.000.000"
                      required
                    />
                    {/* Hidden input for form submission */}
                    <input
                      type="hidden"
                      name="tarif"
                      value={parseFromRupiah(tarifDisplay)}
                    />
                  </div>
                </div>
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label htmlFor="startDate" className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                    <FiCalendar className="w-4 h-4 text-blue-400" />
                    Tanggal Mulai
                  </label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/50 to-cyan-600/50 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FiCalendar className="text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                      </div>
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-300 [color-scheme:dark]"
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <label htmlFor="endDate" className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                    <FiCalendar className="w-4 h-4 text-orange-400" />
                    Tanggal Selesai
                  </label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600/50 to-amber-600/50 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <FiCalendar className="text-gray-500 group-focus-within:text-orange-400 transition-colors" />
                      </div>
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 [color-scheme:dark]"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <label htmlFor="status" className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                  <svg className="w-4 h-4 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Status Jadwal
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600/50 to-rose-600/50 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                  <div className="relative">
                    <select
                      id="status"
                      name="status"
                      className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all duration-300 appearance-none cursor-pointer"
                      defaultValue="pending"
                    >
                      <option value="pending" className="bg-gray-900 text-amber-400">⏳ Pending - Menunggu Konfirmasi</option>
                      <option value="confirmed" className="bg-gray-900 text-emerald-400">✅ Confirmed - Sudah Dikonfirmasi</option>
                      <option value="cancelled" className="bg-gray-900 text-red-400">❌ Cancelled - Dibatalkan</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="pt-4">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <SubmitButton />
              </div>

              {/* Helper Text */}
              <p className="text-center text-gray-500 text-sm">
                Pastikan semua data sudah benar sebelum menyimpan
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
