import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { 
  Megaphone, 
  Briefcase, 
  Lightbulb, 
  LineChart, 
  DollarSign, 
  Headphones, 
  FileText, 
  Mail, 
  Facebook, 
  Search, 
  PenTool, 
  PieChart, 
  Target, 
  TrendingUp, 
  Tags, 
  Crosshair
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const AI_AGENTS = [
  { id: 'marketing', name: 'Marketing AI', description: 'Create full marketing campaigns & strategies', icon: Megaphone, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-500/10' },
  { id: 'sales', name: 'Sales AI', description: 'Optimize funnels and close deals effectively', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { id: 'consultant', name: 'Business Consultant', description: 'Get expert advice on any business challenge', icon: Lightbulb, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
  { id: 'planner', name: 'Business Planner', description: 'Draft comprehensive business plans', icon: LineChart, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
  { id: 'finance', name: 'Financial Advisor', description: 'Analyze budgets, cashflow, and financial models', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-500/10' },
  { id: 'support', name: 'Customer Support AI', description: 'Draft professional responses to customer queries', icon: Headphones, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
  { id: 'proposal', name: 'Proposal Writer', description: 'Create winning business proposals and pitches', icon: FileText, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-500/10' },
  { id: 'email', name: 'Email Writer', description: 'Draft high-converting newsletters and cold emails', icon: Mail, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-500/10' },
  { id: 'facebook', name: 'Facebook Ad Generator', description: 'Generate compelling copy for Facebook Ads', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { id: 'google_ads', name: 'Google Ads Generator', description: 'Create targeted Google Search Ad copy', icon: Target, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-500/10' },
  { id: 'seo', name: 'SEO Assistant', description: 'Optimize content for search engines & keywords', icon: Search, color: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-500/10' },
  { id: 'content', name: 'Content Writer', description: 'Write blog posts, articles, and long-form content', icon: PenTool, color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-500/10' },
  { id: 'analytics', name: 'Business Analytics', description: 'Interpret data and generate actionable insights', icon: PieChart, color: 'text-fuchsia-500', bg: 'bg-fuchsia-50 dark:bg-fuchsia-500/10' },
  { id: 'swot', name: 'SWOT Analysis', description: 'Analyze Strengths, Weaknesses, Opportunities, Threats', icon: Crosshair, color: 'text-slate-700 dark:text-slate-300', bg: 'bg-slate-100 dark:bg-slate-800' },
  { id: 'growth', name: 'Business Growth Planner', description: 'Strategize for scaling and expansion', icon: TrendingUp, color: 'text-lime-600', bg: 'bg-lime-50 dark:bg-lime-500/10' },
  { id: 'pricing', name: 'Pricing Strategy', description: 'Determine optimal pricing models for products', icon: Tags, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-500/10' },
  { id: 'competitor', name: 'Competitor Analysis', description: 'Analyze market competition and positioning', icon: LineChart, color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-500/10' }
];

export default function AIHubPage() {
  const navigate = useNavigate();
  const { user, subscription, isSandbox } = useAuth();

  useEffect(() => {
    const isPremiumActive = subscription?.status === 'active' || isSandbox;
    if (!isPremiumActive) {
      navigate('/subscribe');
    }
  }, [subscription, isSandbox, navigate]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              AI Business Hub
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
              Select an expert AI agent to assist you with your business needs.
            </p>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="hidden sm:block px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {AI_AGENTS.map((agent) => (
            <button
              key={agent.id}
              onClick={() => navigate(`/ai/${agent.id}`)}
              className="text-left group flex flex-col p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${agent.bg} ${agent.color}`}>
                <agent.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {agent.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                {agent.description}
              </p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
