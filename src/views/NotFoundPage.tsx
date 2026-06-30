import { useNavigate } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 border border-blue-200/40 dark:border-blue-900/40 shadow-xs">
          <HelpCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-sans font-black tracking-tight text-slate-950 dark:text-slate-50">404</h1>
          <h2 className="text-xl font-sans font-bold text-slate-900 dark:text-slate-200">পৃষ্ঠাটি খুঁজে পাওয়া যায়নি!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            দুঃখিত! আপনি যে লিঙ্কটি খুঁজছেন তা আর উপলব্ধ নেই অথবা ভুল ঠিকানা দেওয়া হয়েছে।
          </p>
        </div>

        <div>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center space-x-1.5 px-5 h-11 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-sm font-semibold transition-all shadow-md shadow-blue-500/10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>হোমপেজে ফিরে যান</span>
          </button>
        </div>
      </div>
    </div>
  );
}
