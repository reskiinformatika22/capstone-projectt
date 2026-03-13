'use client';

import { signInCredentials } from '@/lib/action';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMail, FiLock, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { useFormStatus } from 'react-dom';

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
                relative w-full text-white font-bold py-4 px-6 rounded-xl 
                flex items-center justify-center gap-3 transition-all duration-300 
                shadow-xl overflow-hidden
                ${pending
          ? 'bg-gradient-to-r from-blue-400 to-cyan-400 cursor-not-allowed shadow-blue-400/30'
          : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98]'
        }
            `}
    >
      {pending ? (
        <>
          <LoadingSpinner />
          <span className="animate-pulse">Sedang masuk...</span>
        </>
      ) : (
        <>
          <span>Masuk</span>
          <FiArrowRight className="w-5 h-5" />
        </>
      )}

      {/* Shimmer effect when loading */}
      {pending && (
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      )}
    </button>
  );
};

const FormLogin = () => {
  const [state, formAction] = React.useActionState(signInCredentials, null);

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <div className="mb-8">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-900/50">
              <Image
                src="/images/logo.png"
                width={48}
                height={48}
                alt="Logo"
                className="filter brightness-0 invert"
              />
            </div>
            <h1 className="text-4xl font-bold mb-4">Balai Sidang</h1>
            <p className="text-2xl text-blue-200 font-semibold mb-4">Universitas Muhammadiyah Makassar</p>
            <p className="text-lg text-blue-100/80 leading-relaxed">
              Sistem manajemen jadwal dan booking untuk Balai Sidang Unismuh Makassar
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4 mt-8">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
              <span className="text-white/90">Kelola jadwal dengan mudah</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
              <span className="text-white/90">Lihat status booking real-time</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
              <span className="text-white/90">Laporan dan analisis lengkap</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-md">
          {/* Back to Home */}
          <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors">
            <FiArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Kembali ke Beranda</span>
          </Link>

          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
              <Image
                src="/images/logo.png"
                width={36}
                height={36}
                alt="Logo"
                className="filter brightness-0 invert"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Balai Sidang Unismuh</h2>
            <p className="text-gray-500 text-sm">Makassar</p>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Selamat Datang 👋</h1>
            <p className="text-gray-500">Masuk ke dashboard untuk melanjutkan</p>
          </div>

          {/* Error Message */}
          {state?.message && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200">
              <p className="text-red-600 text-sm font-medium">{state.message}</p>
            </div>
          )}

          {/* Login Form */}
          <form action={formAction} className="space-y-5">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className="text-gray-400 w-5 h-5" />
                </div>
                <input
                  id="email"
                  placeholder="admin@unismuh.ac.id"
                  type="email"
                  name="email"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
                />
              </div>
              {state?.error?.email && (
                <span className="text-xs text-red-500 mt-1.5 block">{state.error.email}</span>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className="text-gray-400 w-5 h-5" />
                </div>
                <input
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  name="password"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
                />
              </div>
              {state?.error?.password && (
                <span className="text-xs text-red-500 mt-1.5 block">{state.error.password}</span>
              )}
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Lupa password?
              </Link>
            </div>

            {/* Submit Button with Loading */}
            <SubmitButton />
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-4 text-sm text-gray-400 font-medium">atau</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <p className="text-gray-600">
              Belum punya akun?{' '}
              <Link href="/register" className="text-blue-600 hover:text-blue-700 font-bold transition-colors">
                Daftar sekarang
              </Link>
            </p>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-8">
            © 2025 Balai Sidang Unismuh Makassar
          </p>
        </div>
      </div>
    </div>
  );
};

export default FormLogin;
