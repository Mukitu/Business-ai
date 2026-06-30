import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Sparkles, ArrowLeft, Mail, Phone, Landmark, Briefcase, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { signUp, error, clearError, isLoading, enterSandbox } = useAuth();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!email || !phone || !businessName || !industry) {
      return;
    }

    try {
      await signUp(email, phone, businessName, industry);
      setSuccess(true);
      // Automatically redirect to confirmation screen
      setTimeout(() => {
        navigate('/verify');
      }, 1500);
    } catch (err) {
      // Handled inside useAuth state
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Back to Home Button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-sm text-slate-600 dark:text-slate-400 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Link to="/" className="inline-flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 dark:bg-blue-500">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-bold text-2xl text-slate-900 dark:text-slate-50">
            AI Business <span className="text-blue-600 dark:text-blue-400">OS</span>
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
          Create your merchant profile
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Already using our OS?{' '}
          <Link to="/login" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            Sign in here
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-xl sm:rounded-2xl border border-slate-200/50 dark:border-slate-800/50 sm:px-10">
          
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/50 text-xs text-rose-600 dark:text-rose-400 flex items-start space-x-2 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-900/50 text-xs text-emerald-600 dark:text-emerald-400">
              Merchant account successfully created! Routing to verification...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Business Name */}
              <div>
                <label htmlFor="businessName" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Business / Store Name
                </label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <input
                    id="businessName"
                    required
                    type="text"
                    placeholder="e.g. Sultana's Boutique"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="block w-full h-11 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                </div>
              </div>

              {/* Industry Segment */}
              <div>
                <label htmlFor="industry" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Industry / Category
                </label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <select
                    id="industry"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="block w-full h-11 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  >
                    <option value="" disabled>Select Segment</option>
                    <option value="Retail">Retail (ফ্যাশন ও বুটিক)</option>
                    <option value="Groceries">Mudikhana (মুদিখানা)</option>
                    <option value="Agency">Agency / Freelancer</option>
                    <option value="Food">Food / Restaurants</option>
                    <option value="Other">Other Services</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Email Address */}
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

            {/* Mobile Carrier Number */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Mobile Number (Robi / Airtel for Billing)
              </label>
              <div className="mt-1 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="e.g. +8801812345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full h-11 pl-10 pr-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
              <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                Ensure this matches your airtime balance account to complete carrier integrations later.
              </p>
            </div>

            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-blue-600 border-slate-300 dark:border-slate-800 rounded focus:ring-blue-500"
              />
              <label htmlFor="terms" className="ml-2 block text-xs text-slate-500 dark:text-slate-400 leading-normal">
                I agree to the AI Business OS Terms of Service, carrier billing disclosures, and standard privacy models.
              </label>
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center h-11 rounded-xl border border-transparent bg-blue-600 text-white font-semibold text-sm shadow-md hover:bg-blue-500 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isLoading ? 'Creating Business Profile...' : 'Create My Account'}
              </button>

              <button
                type="button"
                onClick={() => {
                  enterSandbox();
                  navigate('/dashboard');
                }}
                className="w-full flex justify-center items-center px-4 h-11 rounded-xl border border-dashed border-blue-400 dark:border-blue-700 text-blue-600 dark:text-blue-400 bg-blue-50/20 dark:bg-blue-950/20 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-950/40 active:scale-95 transition-all shadow-xs"
              >
                <Sparkles className="w-4 h-4 mr-1.5 text-blue-500 animate-pulse" />
                <span>স্যান্ডবক্স ডেমো মোড চালু করুন (Sandbox Mode)</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
