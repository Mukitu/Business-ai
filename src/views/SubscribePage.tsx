import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Sparkles, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

export default function SubscribePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Initiate Bdapps subscription
      const phone = user.user_metadata?.phone || user.phone; // Assuming phone is stored here
      
      if (!phone) {
        throw new Error('Phone number is required for bdapps subscription. Please update your profile.');
      }

      const response = await fetch('/api/bdapps/subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, phone: phone }),
      });

      const data = await response.json();

      if (data.success) {
        // Typically bdapps requires OTP or redirect. For now, we simulate success and wait for webhook.
        navigate('/dashboard?subscribed=pending');
      } else {
        throw new Error(data.error || 'Failed to initiate subscription');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-500" />
              Premium AI Access
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
              Subscribe via bdapps to unlock all AI Expert Agents, unlimited copies, and more.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 text-sm border border-rose-200 dark:border-rose-900/50">
              {error}
            </div>
          )}

          <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-6 mb-8 border border-slate-200/50 dark:border-slate-800/50">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Daily Charge:</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white">2 BDT</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Unlimited AI Generations</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> All Expert Agents</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Priority Support</li>
            </ul>
          </div>

          <button
            onClick={handleSubscribe}
            disabled={loading}
            className="w-full h-12 bg-blue-600 hover:bg-blue-500 active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-white rounded-xl font-semibold flex items-center justify-center transition-all shadow-md shadow-blue-500/10"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Premium Subscribe with bdapps'}
          </button>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full mt-4 h-10 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-medium flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </button>
        </div>
      </main>
    </div>
  );
}
