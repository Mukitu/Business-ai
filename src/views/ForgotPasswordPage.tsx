import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetErr) throw resetErr;
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to dispatch reset instructions.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      {/* Back to Login */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => navigate('/login')}
          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-sm text-slate-600 dark:text-slate-400 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 dark:bg-blue-500">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-bold text-2xl text-slate-900 dark:text-slate-50">
            AI Business <span className="text-blue-600 dark:text-blue-400">OS</span>
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
          Reset your password
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Enter your email below and we'll dispatch password recovery coordinates.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-xl sm:rounded-2xl border border-slate-200/50 dark:border-slate-800/50 sm:px-10">
          
          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/50 text-xs text-rose-600 dark:text-rose-400 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success ? (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/50 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-950 dark:text-slate-50">Link Sent Successfully!</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                পাসওয়ার্ড পরিবর্তন করার লিঙ্কটি আপনার ইমেইলে পাঠানো হয়েছে। লিংকটি ব্যবহার করে নতুন পাসওয়ার্ড সেট করুন।
              </p>
              <button
                onClick={() => navigate('/login')}
                className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-950 text-sm font-semibold hover:opacity-90 transition-all"
              >
                Go to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="e.g. partner@boutique.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full h-11 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center h-11 rounded-xl border border-transparent bg-blue-600 text-white font-semibold text-sm shadow-md hover:bg-blue-500 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {loading ? 'Sending Instructions...' : 'Send Recovery Coordinates'}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
