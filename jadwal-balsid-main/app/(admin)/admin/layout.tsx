import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { SessionProvider } from 'next-auth/react';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'ADMIN') {
    redirect('/user/dashboard');
  }

  return (
    <SessionProvider session={session}>
      <div className="min-h-screen bg-[#0a0a0f]">
        <Sidebar
          userRole={session.user.role || 'USER'}
          userName={session.user.name || undefined}
        />
        {/* Main content with padding for mobile header and bottom nav */}
        <main className="main-content pt-16 pb-20 md:pt-0 md:pb-0">
          {children}
        </main>
      </div>
    </SessionProvider>
  );
}
