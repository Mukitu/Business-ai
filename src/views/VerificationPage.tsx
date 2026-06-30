import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, KeyRound, ArrowRight, ShieldCheck, Mail } from 'lucide-react';

export default function VerificationPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Auto focus next input
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    setError('');
    const fullCode = otp.join('');
    if (fullCode.length < 6) {
      setError('অনুগ্রহ করে ৬ সংখ্যার সঠিক ওটিপি (OTP) কোডটি লিখুন।');
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      // Direct access to dashboard
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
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
          Verify your credentials
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          We have disptached a 6-digit confirmation security code to your carrier number.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-xl sm:rounded-2xl border border-slate-200/50 dark:border-slate-800/50 sm:px-10">
          
          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/50 text-xs text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          {success ? (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/50 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-950 dark:text-slate-50">Account Confirmed!</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                আপনার মার্চেন্ট প্রোফাইলটি সফলভাবে ভেরিফাই করা হয়েছে। ড্যাশবোর্ডে রিডাইরেক্ট করা হচ্ছে...
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* OTP Boxes */}
              <div className="flex justify-between gap-2">
                {otp.map((num, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={num}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-12 h-12 text-center rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-lg font-bold text-slate-950 dark:text-slate-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                ))}
              </div>

              <div>
                <button
                  onClick={handleVerify}
                  className="w-full flex justify-center items-center h-11 rounded-xl border border-transparent bg-blue-600 text-white font-semibold text-sm shadow-md hover:bg-blue-500 active:scale-[0.98] transition-all"
                >
                  <span>Verify and Authenticate</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </button>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => {
                    setOtp(['', '', '', '', '', '']);
                    setError('একটি নতুন ওটিপি (OTP) কোড পাঠানো হয়েছে।');
                  }}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                >
                  Resend Security Code
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
