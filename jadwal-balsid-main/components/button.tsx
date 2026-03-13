'use client';
import { useFormStatus } from 'react-dom';
import { FiArrowRight, FiLoader } from 'react-icons/fi';

const Spinner = () => (
  <svg
    className='animate-spin h-5 w-5 text-white'
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
  >
    <circle
      className='opacity-25'
      cx='12'
      cy='12'
      r='10'
      stroke='currentColor'
      strokeWidth='4'
    />
    <path
      className='opacity-75'
      fill='currentColor'
      d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'
    />
  </svg>
);

const ModernSpinner = () => (
  <div className="relative">
    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
  </div>
);

const PulseLoader = () => (
  <div className="flex items-center gap-1">
    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
  </div>
);

export const RegisterButton = () => {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      type='submit'
      className={`
                relative w-full text-white font-bold py-4 px-6 rounded-xl 
                flex items-center justify-center gap-3 transition-all duration-300 
                shadow-xl hover:scale-[1.02] active:scale-[0.98]
                ${pending
          ? 'bg-gradient-to-r from-blue-400 to-cyan-400 cursor-not-allowed shadow-blue-400/30'
          : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-blue-500/30 hover:shadow-blue-500/50'
        }
            `}
    >
      {pending ? (
        <>
          <ModernSpinner />
          <span className="animate-pulse">Mendaftarkan...</span>
        </>
      ) : (
        <>
          <span>Daftar Sekarang</span>
          <FiArrowRight className="w-5 h-5" />
        </>
      )}

      {/* Loading overlay effect */}
      {pending && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-xl overflow-hidden"></div>
      )}
    </button>
  );
};

export const LoginButton = () => {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      type='submit'
      className={`
                relative w-full text-white font-bold py-4 px-6 rounded-xl 
                flex items-center justify-center gap-3 transition-all duration-300 
                shadow-xl hover:scale-[1.02] active:scale-[0.98]
                ${pending
          ? 'bg-gradient-to-r from-blue-400 to-cyan-400 cursor-not-allowed shadow-blue-400/30'
          : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-blue-500/30 hover:shadow-blue-500/50'
        }
            `}
    >
      {pending ? (
        <>
          <ModernSpinner />
          <span className="animate-pulse">Memproses...</span>
        </>
      ) : (
        <>
          <span>Masuk</span>
          <FiArrowRight className="w-5 h-5" />
        </>
      )}

      {/* Loading overlay effect */}
      {pending && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-xl overflow-hidden"></div>
      )}
    </button>
  );
};

// Generic loading button component
export const LoadingButton = ({
  children,
  loadingText = 'Memproses...',
  isLoading = false,
  className = '',
  ...props
}: {
  children: React.ReactNode;
  loadingText?: string;
  isLoading?: boolean;
  className?: string;
  [key: string]: unknown;
}) => {
  return (
    <button
      disabled={isLoading}
      className={`
                relative font-bold py-3 px-6 rounded-xl 
                flex items-center justify-center gap-2 transition-all duration-300 
                ${isLoading ? 'cursor-not-allowed opacity-80' : 'hover:scale-[1.02] active:scale-[0.98]'}
                ${className}
            `}
      {...props}
    >
      {isLoading ? (
        <>
          <ModernSpinner />
          <span className="animate-pulse">{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};
