import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';

interface ErrorPageProps {
  errorMsg?: string;
}

export default function ErrorPage({ errorMsg = "দুঃখিত! অ্যাপ্লিকেশন লোড করার সময় একটি যান্ত্রিক ত্রুটি ঘটেছে।" }: ErrorPageProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 border border-rose-200/40 dark:border-rose-900/40 shadow-xs">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-sans font-bold text-slate-950 dark:text-slate-50">যান্ত্রিক ত্রুটি ঘটেছে!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {errorMsg}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-left text-xs text-slate-400 dark:text-slate-500 font-mono break-all leading-normal">
          <div className="font-bold text-slate-500 dark:text-slate-400 mb-1">Error Logs:</div>
          <span>ERR_CONNECTION_TIMED_OUT | STACK_REF_EXC</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 h-10 rounded-xl bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-950 text-sm font-semibold hover:opacity-90 active:scale-95 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Application</span>
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1 px-5 h-10 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}
