'use client';

import React, { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiBriefcase, FiDollarSign, FiCalendar, FiCheck, FiArrowLeft, FiLoader } from 'react-icons/fi';
import { updateSchedule, getScheduleById } from '@/lib/schedule-actions';
import Link from 'next/link';
import { terbilang, formatRupiah } from '@/lib/terbilang';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function EditSchedulePage({ params }: PageProps) {
    const { id } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [schedule, setSchedule] = useState<any>(null);
    const [tarif, setTarif] = useState<number>(0);
    const [state, formAction] = React.useActionState(
        (prev: unknown, formData: FormData) => updateSchedule(id, prev, formData),
        null
    );

    useEffect(() => {
        const fetchSchedule = async () => {
            const data = await getScheduleById(id);
            if (data) {
                setSchedule(data);
                setTarif(data.tarif || 0);
            } else {
                router.push('/admin/schedules');
            }
            setLoading(false);
        };
        fetchSchedule();
    }, [id, router]);

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto animate-fadeIn flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <FiLoader className="w-8 h-8 text-purple-400 animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Memuat data jadwal...</p>
                </div>
            </div>
        );
    }

    if (!schedule) {
        return (
            <div className="max-w-2xl mx-auto animate-fadeIn">
                <div className="card text-center py-12">
                    <p className="text-gray-400">Jadwal tidak ditemukan</p>
                    <Link href="/admin/schedules" className="btn-primary mt-4 inline-block">
                        Kembali
                    </Link>
                </div>
            </div>
        );
    }

    const formatDateForInput = (date: Date | string) => {
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    };

    return (
        <div className="max-w-2xl mx-auto animate-fadeIn">
            {/* Back Button */}
            <Link
                href="/admin/schedules"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            >
                <FiArrowLeft />
                Kembali
            </Link>

            {/* Form Card */}
            <div className="card">
                <h1 className="text-2xl font-bold text-white mb-6">Edit Jadwal</h1>

                {state?.error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                        <p className="text-red-400 text-sm">{state.error}</p>
                    </div>
                )}

                <form action={formAction} className="space-y-6">
                    {/* Instansi */}
                    <div className="space-y-2">
                        <label htmlFor="instansi" className="block text-sm font-medium text-gray-300">
                            Nama Instansi
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <FiBriefcase className="text-gray-500" />
                            </div>
                            <input
                                type="text"
                                id="instansi"
                                name="instansi"
                                className="input-modern pl-11"
                                placeholder="PT. Contoh Instansi"
                                defaultValue={schedule.instansi}
                                required
                            />
                        </div>
                    </div>

                    {/* Tarif */}
                    <div className="space-y-2">
                        <label htmlFor="tarif" className="block text-sm font-medium text-gray-300">
                            Tarif (Rupiah)
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <FiDollarSign className="text-gray-500" />
                            </div>
                            <input
                                type="number"
                                id="tarif"
                                name="tarif"
                                className="input-modern pl-11"
                                placeholder="5000000"
                                min="0"
                                defaultValue={schedule.tarif}
                                required
                                onChange={(e) => setTarif(parseInt(e.target.value) || 0)}
                            />
                        </div>
                        {/* Terbilang Display */}
                        {tarif > 0 && (
                            <div className="mt-3 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 backdrop-blur-sm">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                                        <span className="text-emerald-400 text-sm font-bold">#</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-emerald-400/80 font-medium mb-1">Terbilang:</p>
                                        <p className="text-emerald-300 font-semibold text-sm leading-relaxed break-words">
                                            {terbilang(tarif)}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-2 font-medium">
                                            {formatRupiah(tarif)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Date Range */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-300">
                                Tanggal Mulai
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FiCalendar className="text-gray-500" />
                                </div>
                                <input
                                    type="date"
                                    id="startDate"
                                    name="startDate"
                                    className="input-modern pl-11"
                                    defaultValue={formatDateForInput(schedule.startDate)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="endDate" className="block text-sm font-medium text-gray-300">
                                Tanggal Selesai
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FiCalendar className="text-gray-500" />
                                </div>
                                <input
                                    type="date"
                                    id="endDate"
                                    name="endDate"
                                    className="input-modern pl-11"
                                    defaultValue={formatDateForInput(schedule.endDate)}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label htmlFor="status" className="block text-sm font-medium text-gray-300">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            className="input-modern"
                            defaultValue={schedule.status}
                        >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-4">
                        <FiCheck />
                        Update Jadwal
                    </button>
                </form>
            </div>
        </div>
    );
}
