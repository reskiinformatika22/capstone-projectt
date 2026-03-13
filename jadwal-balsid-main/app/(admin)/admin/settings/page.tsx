import { FiSettings } from 'react-icons/fi';
import { auth } from '@/auth';

export default async function AdminSettingsPage() {
    const session = await auth();

    return (
        <div className="max-w-2xl mx-auto animate-fadeIn">
            <h1 className="text-2xl font-bold text-white flex items-center gap-3 mb-6">
                <FiSettings className="text-purple-400" />
                Pengaturan
            </h1>

            <div className="card space-y-6">
                <div>
                    <h2 className="text-lg font-semibold text-white mb-4">Informasi Akun</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400">Nama</label>
                            <p className="text-white">{session?.user?.name || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm text-gray-400">Email</label>
                            <p className="text-white">{session?.user?.email || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm text-gray-400">Role</label>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-500/20 text-purple-300 ml-2">
                                {session?.user?.role || 'USER'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                    <p className="text-gray-500 text-sm">
                        Untuk mengubah password atau data lainnya, silakan hubungi administrator.
                    </p>
                </div>
            </div>
        </div>
    );
}
