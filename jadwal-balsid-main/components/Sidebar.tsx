'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import {
  FiHome,
  FiCalendar,
  FiPlusCircle,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiLayout,
  FiChevronRight
} from 'react-icons/fi';
import { useState } from 'react';

interface SidebarProps {
  userRole: string;
  userName?: string;
}

const Sidebar = ({ userRole, userName }: SidebarProps) => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isAdmin = userRole === 'ADMIN';
  const basePath = isAdmin ? '/admin' : '/user';

  const adminLinks = [
    { href: `${basePath}/dashboard`, label: 'Dashboard', icon: FiHome },
    { href: `${basePath}/schedules`, label: 'Jadwal', icon: FiCalendar },
    { href: `${basePath}/schedules/create`, label: 'Buat Jadwal', icon: FiPlusCircle },
    { href: `${basePath}/users`, label: 'Users', icon: FiUsers },
    { href: `${basePath}/menus`, label: 'Konten', icon: FiLayout },
    { href: `${basePath}/settings`, label: 'Settings', icon: FiSettings },
  ];

  const userLinks = [
    { href: `${basePath}/dashboard`, label: 'Dashboard', icon: FiHome },
    { href: `${basePath}/schedules`, label: 'Jadwal', icon: FiCalendar },
    { href: `${basePath}/settings`, label: 'Settings', icon: FiSettings },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  // Bottom nav links (max 5 for mobile)
  const bottomNavLinks = isAdmin
    ? [
      { href: `${basePath}/dashboard`, label: 'Home', icon: FiHome },
      { href: `${basePath}/schedules`, label: 'Jadwal', icon: FiCalendar },
      { href: `${basePath}/schedules/create`, label: 'Buat', icon: FiPlusCircle },
      { href: `${basePath}/users`, label: 'Users', icon: FiUsers },
      { href: '#more', label: 'Menu', icon: FiMenu, isMenu: true },
    ]
    : [
      { href: `${basePath}/dashboard`, label: 'Home', icon: FiHome },
      { href: `${basePath}/schedules`, label: 'Jadwal', icon: FiCalendar },
      { href: `${basePath}/settings`, label: 'Settings', icon: FiSettings },
    ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/login' });
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/10 md:hidden">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
              <Image
                src="/images/logo.png"
                width={20}
                height={20}
                alt="Logo"
                className="filter brightness-0 invert"
              />
            </div>
            <div>
              <h2 className="font-bold text-white text-sm">Balai Sidang</h2>
              <p className="text-[10px] text-gray-400">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
              {userName?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Slide-up Menu */}
      <div className={`
                fixed inset-x-0 bottom-0 z-50 md:hidden
                transform transition-transform duration-300 ease-out
                ${isMobileOpen ? 'translate-y-0' : 'translate-y-full'}
            `}>
        <div className="bg-[#12121a] rounded-t-3xl border-t border-white/10 shadow-2xl">
          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 bg-white/20 rounded-full"></div>
          </div>

          {/* Menu Header */}
          <div className="px-6 pb-4 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  {userName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="font-semibold text-white">{userName || 'User'}</p>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${isAdmin
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-cyan-500/20 text-cyan-300'
                    }`}>
                    {isAdmin ? 'Admin' : 'User'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="px-4 py-4 space-y-1 max-h-[50vh] overflow-y-auto">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                                        flex items-center justify-between px-4 py-3.5 rounded-xl transition-all
                                        ${isActive
                      ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                                    `}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`
                                            w-10 h-10 rounded-xl flex items-center justify-center
                                            ${isActive
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-400'
                      }
                                        `}>
                      <link.icon size={20} />
                    </div>
                    <span className="font-medium">{link.label}</span>
                  </div>
                  <FiChevronRight className={isActive ? 'text-purple-400' : 'text-gray-600'} />
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="px-4 pb-8 pt-2 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all border border-red-500/20"
            >
              <FiLogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/10 md:hidden safe-area-bottom">
        <div className="flex items-center justify-around h-16 px-2">
          {bottomNavLinks.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
            const isMenuButton = 'isMenu' in link && link.isMenu;

            if (isMenuButton) {
              return (
                <button
                  key={link.href}
                  onClick={() => setIsMobileOpen(true)}
                  className="flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all text-gray-500"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <link.icon size={20} />
                  </div>
                  <span className="text-[10px] font-medium">{link.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                                    flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all
                                    ${isActive ? 'text-white' : 'text-gray-500'}
                                `}
              >
                <div className={`
                                    w-10 h-10 rounded-xl flex items-center justify-center transition-all
                                    ${isActive
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30'
                    : 'bg-white/5'
                  }
                                `}>
                  <link.icon size={20} />
                </div>
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="sidebar hidden md:flex">
        {/* Logo Section */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
            <Image
              src="/images/logo.png"
              width={32}
              height={32}
              alt="Logo"
              className="filter brightness-0 invert"
            />
          </div>
          <div className="hidden lg:block">
            <h2 className="font-bold text-white">Balai Sidang</h2>
            <p className="text-xs text-gray-400">UMM Dashboard</p>
          </div>
        </div>

        {/* User Info */}
        <div className="glass-dark rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold">
              {userName?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="hidden lg:block flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{userName || 'User'}</p>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${isAdmin
                ? 'bg-purple-500/20 text-purple-300'
                : 'bg-cyan-500/20 text-cyan-300'
                }`}>
                {isAdmin ? 'Admin' : 'User'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <link.icon size={20} />
                <span className="hidden lg:block">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="sidebar-link text-red-400 hover:text-red-300 hover:bg-red-500/10 mt-auto"
        >
          <FiLogOut size={20} />
          <span className="hidden lg:block">Logout</span>
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
