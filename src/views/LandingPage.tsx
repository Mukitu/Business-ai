import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  Sparkles, 
  TrendingUp, 
  Coins, 
  MessageSquare, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Smartphone, 
  HelpCircle, 
  ArrowRight,
  Plus,
  Minus
} from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function LandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-blue-500" />,
      title: "Business Coach AI",
      description: "Get 24/7 strategic feedback. SWOT analysis, business plan structures, and local growth advice customized for the Bangladeshi market context."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
      title: "Marketing & Facebook AI",
      description: "Generate highly engaging Facebook/Instagram campaigns, romanized Bangla (Banglish) copy, SMS outreach streams, and flyer templates."
    },
    {
      icon: <Coins className="w-6 h-6 text-amber-500" />,
      title: "Sales Script & Follow-Ups",
      description: "Equip your shop with customized cold scripts, handles common client objections on Messenger/WhatsApp, and automates bKash follow-ups."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-indigo-500" />,
      title: "Automated Document Exporter",
      description: "Instantly compile professional business proposals, local customer invoice summaries, and tax estimation sheets with AI integrations."
    }
  ];

  const benefits = [
    {
      title: "Built for Local Commerce",
      desc: "Pre-loaded with linguistic templates supporting English, deep Bangla, and phonetic Banglish to fit exact target buyers."
    },
    {
      title: "No International Cards Needed",
      desc: "Unlock premium AI capability directly charging your local mobile balance (৳5/day) or digital wallets via bdapps integration."
    },
    {
      title: "Clean Operational Scorecard",
      desc: "Track daily business health, record transactions, and let AI generate priority checklists to focus capital and time."
    }
  ];

  const faqs = [
    {
      q: "What is AI Business OS?",
      a: "AI Business OS is an all-in-one artificial intelligence platform built specifically for small businesses, F-Commerce sellers, and corner shops in Bangladesh. It replaces a team of expensive copywriters, support agents, and consultants by providing specialized AI expert agents."
    },
    {
      q: "How does carrier billing via bdapps work?",
      a: "We integrate with bdapps (the developer portal for Robi and Airtel). This allows you to subscribe to our premium services without needing a Visa or Mastercard. The subscription fee is securely deducted from your pre-paid mobile balance (Airtime) or added to your post-paid bill."
    },
    {
      q: "Is there a free trial?",
      a: "Yes! New businesses get full premium access to our AI general coach for the first 3 days completely free. You can cancel at any time directly through the Settings screen."
    },
    {
      q: "Is my business data secure?",
      a: "Yes. All conversations, customer histories, and cash logs are encrypted using industrial security practices in Supabase and are never shared or used to train public models."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleCtaClick = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 border-b border-slate-200/40 dark:border-slate-800/40">
          {/* Visual Accents */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/50 dark:border-blue-900/50 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300 tracking-wide uppercase">
                The CMSME Solution
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold text-slate-900 dark:text-white tracking-tight leading-none max-w-4xl mx-auto">
              The 10-person expert team <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                your business deserves
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Accelerate marketing, automate Objections, generate instant invoice documents, and strategize with an expert AI coach—all for ৳5/day charged directly to your mobile.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleCtaClick}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 h-12 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold transition-all shadow-lg shadow-blue-500/20"
              >
                <span>Get Started (3-Day Free Trial)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 h-12 rounded-xl border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold transition-all"
              >
                View Pricing & Carrier Plans
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-sm text-slate-400 dark:text-slate-500 font-mono">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Supabase Secure Integration</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Smartphone className="w-4 h-4 text-blue-500" />
                <span>No Credit Card Required</span>
              </span>
            </div>
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section id="features" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
              A Complete Business Operating Suite
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Empower your retail business with specialized AI sub-systems, engineered to function independently without overcomplicating your routine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, index) => (
              <div 
                key={index}
                className="group relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md dark:hover:border-slate-700/60 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 mb-5 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 flex-grow">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Local Business Benefits */}
        <section id="benefits" className="py-20 bg-white dark:bg-slate-900/40 border-y border-slate-200/40 dark:border-slate-800/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <div>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">
                  Why AI Business OS?
                </span>
                <h2 className="mt-3 text-3xl md:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                  Specifically engineered for the Bangladeshi merchant ecosystem
                </h2>
                <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed">
                  We don't offer generic templates or chat prompts. AI Business OS analyzes your local target area, speaks and writes in native formats, and integrates directly with carrier gateways to give micro-merchants leverage to fight giants.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">SMS Promos & Objections Database</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Quick-copy handles for bKash payment notifications and standard customer queries.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">Offline-first Resiliency</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Work flawlessly during transit; metrics sync automatically when connection restores.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento visual layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 shadow-sm"
                  >
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50 mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {benefit.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Matrix */}
        <section id="pricing" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
              Fair, localized, card-free pricing
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Subscribing takes seconds via bdapps carrier verification. Charges are deducted directly from your Robi/Airtel airtime balance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white">Basic Starter</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-1">Free 3-Day Trial</p>
                <div className="mt-5 flex items-baseline">
                  <span className="text-3xl font-sans font-bold text-slate-900 dark:text-white">৳0</span>
                  <span className="text-sm text-slate-400 dark:text-slate-500 ml-1">/ forever</span>
                </div>
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Perfect to test capabilities before subscribing.</p>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>5 messages per day</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>AI General Chat Coach</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>Basic metrics log</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={handleCtaClick}
                className="mt-8 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-sm font-semibold transition-colors"
              >
                Start Free
              </button>
            </div>

            {/* Daily bdapps premium */}
            <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border-2 border-blue-600 dark:border-blue-500 shadow-md flex flex-col justify-between relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide">
                Most Popular
              </div>
              <div>
                <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white">Daily Premium</h3>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-mono mt-1">Carrier airtime debit</p>
                <div className="mt-5 flex items-baseline">
                  <span className="text-3xl font-sans font-bold text-slate-900 dark:text-white">৳5</span>
                  <span className="text-sm text-slate-400 dark:text-slate-500 ml-1">/ day</span>
                </div>
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Unlock the complete AI workforce on demand.</p>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>Unlimited message tokens</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>All Specialized AI Expert Agents</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>AI PDF Document Exporter</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>Priority WhatsApp support</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => user ? navigate('/subscribe') : navigate('/register?redirect=subscribe')}
                className="mt-8 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold text-sm transition-colors shadow-md shadow-blue-500/10"
              >
                Subscribe via bdapps
              </button>
            </div>

            {/* Monthly premium */}
            <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-white">Monthly Elite</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-1">Wallet & bKash compatible</p>
                <div className="mt-5 flex items-baseline">
                  <span className="text-3xl font-sans font-bold text-slate-900 dark:text-white">৳100</span>
                  <span className="text-sm text-slate-400 dark:text-slate-500 ml-1">/ month</span>
                </div>
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Best rate for established agencies and top retailers.</p>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>Save over 30% compared to daily</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>Includes all premium features</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-slate-400" />
                    <span>Multi-business selector profile</span>
                  </li>
                </ul>
              </div>
              <button 
                onClick={handleCtaClick}
                className="mt-8 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-sm font-semibold transition-colors"
              >
                Get Monthly Elite
              </button>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-20 md:py-28 bg-white dark:bg-slate-900/20 border-t border-slate-200/40 dark:border-slate-800/40">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                Transparent answers regarding local mobile integrations, security, and subscription options.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div 
                    key={index}
                    className="border border-slate-200/60 dark:border-slate-800/60 rounded-xl overflow-hidden bg-white dark:bg-slate-900/60 transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-900 dark:text-slate-100 text-base"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <Minus className="w-4 h-4 text-blue-500" /> : <Plus className="w-4 h-4 text-slate-400" />}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/50 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-slate-900 text-white p-10 md:p-16 text-center overflow-hidden border border-slate-800 shadow-xl">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/25 to-emerald-500/10 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight">
                Unlock enterprise power for your shop today
              </h2>
              <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
                Join over 1,500 active Bangladeshi F-Commerce brands, freelancers, and local retailers scaling operations with AI Business OS.
              </p>
              <div className="mt-8">
                <button
                  onClick={handleCtaClick}
                  className="inline-flex items-center space-x-2 px-8 h-12 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold transition-all shadow-lg shadow-blue-500/30"
                >
                  <span>Claim Your Free Account</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
