import { prisma } from '@/lib/prisma';
import { FiUsers, FiUserCheck, FiShield } from 'react-icons/fi';

async function getUsers() {
    return prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
        }
    });
}

export default async function AdminUsersPage() {
    const users = await getUsers();

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <FiUsers className="text-purple-400" />
                    Manajemen Users
                </h1>
                <p className="text-gray-400 mt-1">Daftar semua pengguna sistem</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card-stat">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                            <FiUserCheck className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Total Users</p>
                            <p className="text-2xl font-bold text-white">{users.length}</p>
                        </div>
                    </div>
                </div>
                <div className="card-stat">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500">
                            <FiShield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Admins</p>
                            <p className="text-2xl font-bold text-white">{users.filter(u => u.role === 'ADMIN').length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="card">
                <div className="overflow-x-auto">
                    <table className="table-modern">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${user.role === 'ADMIN'
                                                    ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                                                    : 'bg-gradient-to-br from-cyan-400 to-blue-500'
                                                }`}>
                                                {user.name?.charAt(0).toUpperCase() || 'U'}
                                            </div>
                                            <span className="font-medium text-white">{user.name || 'Unknown'}</span>
                                        </div>
                                    </td>
                                    <td className="text-gray-400">{user.email}</td>
                                    <td>
                                        <span className={`badge ${user.role === 'ADMIN'
                                                ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                                                : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="text-gray-400 text-sm">{formatDate(user.createdAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
