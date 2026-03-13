'use client';

import React, { useState } from 'react';
import { FiTrash2, FiEdit, FiMoreVertical } from 'react-icons/fi';
import { deleteSchedule } from '@/lib/schedule-actions';
import { useRouter } from 'next/navigation';

interface Schedule {
    id: string;
    instansi: string;
    tarif: number;
    startDate: Date;
    endDate: Date;
    status: string;
    createdBy?: { name: string | null } | null;
}

interface ScheduleTableProps {
    schedules: Schedule[];
    isAdmin: boolean;
}

export default function ScheduleTable({ schedules, isAdmin }: ScheduleTableProps) {
    const router = useRouter();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount);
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

    const handleDelete = async (id: string) => {
        if (!confirm('Yakin ingin menghapus jadwal ini?')) return;

        setDeletingId(id);
        const result = await deleteSchedule(id);
        setDeletingId(null);

        if (result.error) {
            alert(result.error);
        } else {
            router.refresh();
        }
    };

    if (schedules.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-400">Belum ada jadwal yang dibuat.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="table-modern">
                <thead>
                    <tr>
                        <th>Instansi</th>
                        <th>Tarif</th>
                        <th>Periode</th>
                        <th>Status</th>
                        {isAdmin && <th className="text-right">Aksi</th>}
                    </tr>
                </thead>
                <tbody>
                    {schedules.map((schedule) => (
                        <tr key={schedule.id}>
                            <td>
                                <div>
                                    <p className="font-medium text-white">{schedule.instansi}</p>
                                    {schedule.createdBy?.name && (
                                        <p className="text-xs text-gray-500">by {schedule.createdBy.name}</p>
                                    )}
                                </div>
                            </td>
                            <td className="text-gray-300">{formatCurrency(schedule.tarif)}</td>
                            <td className="text-gray-400 text-sm">
                                {new Date(schedule.startDate) <= new Date(schedule.endDate)
                                    ? `${formatDate(schedule.startDate)} - ${formatDate(schedule.endDate)}`
                                    : `${formatDate(schedule.endDate)} - ${formatDate(schedule.startDate)}`
                                }
                            </td>
                            <td>
                                <span className={`badge ${getStatusBadge(schedule.status)}`}>
                                    {schedule.status}
                                </span>
                            </td>
                            {isAdmin && (
                                <td className="text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                                            onClick={() => router.push(`/admin/schedules/${schedule.id}/edit`)}
                                        >
                                            <FiEdit size={16} />
                                        </button>
                                        <button
                                            className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors disabled:opacity-50"
                                            onClick={() => handleDelete(schedule.id)}
                                            disabled={deletingId === schedule.id}
                                        >
                                            {deletingId === schedule.id ? (
                                                <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                                            ) : (
                                                <FiTrash2 size={16} />
                                            )}
                                        </button>
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
