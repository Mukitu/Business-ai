import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { 
  Sparkles, 
  LayoutDashboard, 
  TrendingUp, 
  Coins, 
  CheckSquare, 
  Settings, 
  Smartphone, 
  LogOut, 
  Sun, 
  Moon, 
  Plus, 
  Copy, 
  MessageSquare, 
  ThumbsUp, 
  User, 
  MapPin, 
  Check, 
  DollarSign, 
  ArrowUpRight,
  UserCheck,
  Menu,
  X,
  PlusCircle,
  Clock,
  ExternalLink,
  HelpCircle,
  FileText,
  BrainCircuit,
  PieChart,
  Activity,
  Compass
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Seed analytical chart records
const analyticsData = [
  { day: 'Sat', sales: 12000 },
  { day: 'Sun', sales: 18500 },
  { day: 'Mon', sales: 15000 },
  { day: 'Tue', sales: 24000 },
  { day: 'Wed', sales: 29000 },
  { day: 'Thu', sales: 34000 },
  { day: 'Fri', sales: 42000 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, profile, subscription, signOut, updateProfile, isSandbox } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Active Panel Swapper
  const [activeTab, setActiveTab] = useState<'overview' | 'coach' | 'marketing' | 'sales' | 'tasks' | 'billing' | 'settings' | 'health_dashboard' | 'business_brain' | 'simulator' | 'decision'>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Check subscription before allowing Premium AI access
  React.useEffect(() => {
    // We assume overview and settings are free, but others require premium
    const premiumTabs = ['coach', 'marketing', 'sales'];
    const isPremiumActive = subscription?.status === 'active' || isSandbox;
    
    if (premiumTabs.includes(activeTab) && !isPremiumActive) {
      navigate('/subscribe');
    }
  }, [activeTab, subscription, isSandbox, navigate]);

  // Profile Updates States
  const [nameInput, setNameInput] = useState(profile?.displayName || 'Kamal Boutique');
  const [langInput, setLangInput] = useState(profile?.languagePreference || 'bn');
  const [savedMessage, setSavedMessage] = useState('');

  // Local Task Manager States
  const [taskList, setTaskList] = useState([
    { id: '1', title: 'Facebook পেইজে নতুন উইন্টার কালেকশন পোস্ট করা', isCompleted: false, priority: 'high', aiGenerated: true },
    { id: '2', title: 'কাস্টমারদের বকেয়া bKash পেমেন্ট রিলেটেড মেসেজ পাঠানো', isCompleted: true, priority: 'medium', aiGenerated: false },
    { id: '3', title: 'ডেলিভারি পার্টনারের সাথে হাব ইন্টিগ্রেশন চেক করা', isCompleted: false, priority: 'low', aiGenerated: true },
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Marketing Generator States
  const [productName, setProductName] = useState('');
  const [promoType, setPromoType] = useState('organic');
  const [generatedCopy, setGeneratedCopy] = useState('');
  const [copyCopied, setCopyCopied] = useState(false);

  // Sales Objection Solver States
  const [selectedObjection, setSelectedObjection] = useState('price');
  const [objectionCopied, setObjectionCopied] = useState(false);

  // feedback submissions
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // handle profile updates
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMessage('');
    await updateProfile({ displayName: nameInput, languagePreference: langInput });
    setSavedMessage('প্রোফাইল সেটিংস সফলভাবে সেভ করা হয়েছে।');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  // handle tasks
  const toggleTask = (id: string) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      isCompleted: false,
      priority: 'medium',
      aiGenerated: false
    };
    setTaskList([...taskList, task]);
    setNewTaskTitle('');
  };

  // F-Commerce copy library generator
  const generateMarketingCopy = () => {
    if (!productName.trim()) return;
    let template = '';
    
    if (promoType === 'organic') {
      template = `✨ নতুন কালেকশন অ্যালার্ট! ✨\n\nআপনি কি সেরা কোয়ালিটির "${productName}" খুঁজছেন? তাহলে এই পোস্টটি আপনার জন্য! 😍\n\nকেন আমাদের প্রোডাক্টটি সেরা?\n✅ ১০০% প্রিমিয়াম ফেব্রিক ও স্টাইলিশ ডিজাইন\n✅ ঢাকা এবং ঢাকার বাইরে দ্রুত হোম ডেলিভারি সুবিধা\n✅ বাজেট ফ্রেন্ডলি আকর্ষণীয় প্রাইস!\n\n🛍️ অর্ডার করতে এখনই আমাদের ইনবক্সে (Inbox) নক দিন অথবা কমেন্ট করুন। স্টক কিন্তু খুবই লিমিটেড! 🏃‍♂️💨\n\n#BoutiqueFashion #MadeInBangladesh #PremiumQuality #FCommerce`;
    } else {
      template = `🔥 মেগা ধামাকা অফার! 🔥\n\nপ্রিয় কাস্টমারস, আমাদের বেস্ট সেলিং "${productName}" এর উপর চলছে ধামাকা ডিসকাউন্ট! 😱\n\n💥 বিশেষ অফার সমূহ:\n👉 সীমিত সময়ের জন্য বিশেষ ছাড়!\n👉 ২ টি অর্ডার করলে হোম ডেলিভারি একদম ফ্রী!\n👉 প্রোডাক্ট হাতে পেয়ে চেক করে টাকা পরিশোধ করার সুবিধা (Cash on Delivery)!\n\n⏳ অফারটি শেষ হওয়ার আগে এখনই 'Send Message' বাটনে ক্লিক করে অর্ডার কনফার্ম করুন।\n\n#MegaSale #OfferOfTheDay #CashOnDelivery #BangladeshiFashion`;
    }
    setGeneratedCopy(template);
    setCopyCopied(false);
  };

  // Sales solutions databases
  const objectionSolutions = {
    price: `কাস্টমার: "দাম অনেক বেশি!"\n\n💡 AI সমাধান (কপি করে মেসেঞ্জারে পাঠান):\n"ধন্যবাদ আপু/ভাইয়া আপনার মতামতের জন্য। আমাদের প্রোডাক্টের ফিনিশিং ও প্রিমিয়াম কোয়ালিটি নিশ্চিত করার জন্য আমরা সেরা মেটেরিয়াল ব্যবহার করি। একবার ব্যবহার করলেই আপনি বুঝতে পারবেন কোয়ালিটি হিসেবে দাম একদম সঠিক আছে। এছাড়া এখন অর্ডার করলে আপনি ডেলিভারি ফি তে ডিসকাউন্ট পাচ্ছেন! 😊"`,
    delivery: `কাস্টমার: "ডেলিভারি চার্জ ফ্রী না কেন?"\n\n💡 AI সমাধান (কপি করে মেসেঞ্জারে পাঠান):\n"জি ভাইয়া/আপু, ঢাকার ভেতরে ডেলিভারি চার্জ মাত্র ৬০ টাকা এবং ঢাকার বাইরে ১৫০ টাকা। আমাদের পার্টনার কুরিয়ার সার্ভিস সর্বোচ্চ ৩ দিনে ক্যাশ-অন-ডেলিভারিতে প্রোডাক্টটি আপনার বাসায় পৌঁছে দিবে। তবে আপনি যদি একসাথে ২টি প্রোডাক্ট অর্ডার করেন, তাহলে আমরা ডেলিভারি ফি সম্পূর্ণ ফ্রী করে দিচ্ছি! 📦✨"`,
    bkash: `কাস্টমার: "অর্ডার কনফার্ম করার জন্য অ্যাডভান্স bKash করতে হবে কেন?"\n\n💡 AI সমাধান (কপি করে মেসেঞ্জারে পাঠান):\n"আসলে আপু/ভাইয়া, আমরা মূলত ক্যাশ অন ডেলিভারিতেই প্রোডাক্ট দিই। তবে শুধুমাত্র ডেলিভারি চার্জ টুকু অ্যাডভান্স কনফার্মেশন হিসেবে নিয়ে থাকি যাতে কাস্টমার পার্সেলটি রিসিভ করবেন এটি নিশ্চিত হওয়া যায়। অর্ডারটি বুকিং করতে আপনার বিকাশ অ্যাকাউন্টের শেষ ৩ টি ডিজিট আমাদের জানান। ধন্যবাদ! 🙏"`
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 md:hidden backdrop-blur-xs"
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 border-r border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 transition-transform duration-300 md:translate-x-0 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full justify-between p-4">
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">
                  AI Business OS
                </span>
              </div>
              <button 
                onClick={() => setMobileSidebarOpen(false)}
                className="md:hidden p-1 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Merchant Identity Brief */}
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/30 dark:border-slate-800/30">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                  {nameInput.charAt(0).toUpperCase()}
                </div>
                <div className="truncate">
                  <h4 className="font-bold text-xs text-slate-950 dark:text-slate-50 truncate">{nameInput}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">ID: {user?.id?.substring(0, 8) || 'M-28941'}</p>
                </div>
              </div>
            </div>

            {/* Menu Links */}
            <nav className="space-y-1">
              <button
                onClick={() => { setActiveTab('overview'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>ড্যাশবোর্ড (Overview)</span>
              </button>

              <button
                onClick={() => { setActiveTab('health_dashboard'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'health_dashboard' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <PieChart className="w-4 h-4" />
                <span>Business Health</span>
              </button>

              <button
                onClick={() => { setActiveTab('business_brain'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'business_brain' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <BrainCircuit className="w-4 h-4" />
                <span>Business Brain</span>
              </button>

              <button
                onClick={() => { navigate('/ai'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60`}
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Business Hub</span>
              </button>

              <button
                onClick={() => { setActiveTab('simulator'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'simulator' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <Activity className="w-4 h-4" />
                <span>AI Simulator</span>
              </button>

              <button
                onClick={() => { setActiveTab('decision'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'decision' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <Compass className="w-4 h-4" />
                <span>Decision Engine</span>
              </button>
              
              <button
                onClick={() => { setActiveTab('tasks'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'tasks' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <CheckSquare className="w-4 h-4" />
                <span>দৈনিক কাজের তালিকা (Tasks)</span>
              </button>

              <button
                onClick={() => { setActiveTab('billing'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'billing' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <Smartphone className="w-4 h-4" />
                <span>ক্যারিয়ার বিলিং (bdapps)</span>
              </button>

              <button
                onClick={() => { setActiveTab('settings'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-semibold transition-all ${activeTab === 'settings' ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                <Settings className="w-4 h-4" />
                <span>প্রোফাইল সেটিংস</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Footer Controls */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800/60">
            {/* Quick Dark Mode toggle */}
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-between px-3 h-10 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            >
              <span className="flex items-center space-x-2">
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-700" />}
                <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
              </span>
            </button>

            {/* Logout button */}
            <button
              onClick={() => { signOut(); navigate('/'); }}
              className="w-full flex items-center space-x-2.5 px-3 h-10 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col overflow-y-auto h-screen relative">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between h-14 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-1 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-sans font-bold text-sm text-slate-950 dark:text-slate-50">
              {activeTab === 'overview' && 'ড্যাশবোর্ড ওভারভিউ'}
              {activeTab === 'marketing' && 'AI মার্কেটিং সহকারী'}
              {activeTab === 'sales' && 'গ্রাহক আপত্তি সমাধান (Sales AI)'}
              {activeTab === 'tasks' && 'দৈনিক রোডম্যাপ ও টাস্ক'}
              {activeTab === 'billing' && 'bdapps সাবস্ক্রিপশন ম্যানেজমেন্ট'}
              {activeTab === 'settings' && 'মার্চেন্ট প্রোফাইল সেটিংস'}
              {activeTab === 'health_dashboard' && 'Business Health Score'}
              {activeTab === 'business_brain' && 'Central Business Brain'}
              {activeTab === 'simulator' && 'Business Simulator'}
              {activeTab === 'decision' && 'AI Decision Engine'}
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            {isSandbox && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>স্যান্ডবক্স মোড (Offline)</span>
              </span>
            )}
            {/* Locale chip */}
            <span className="text-[10px] font-bold font-mono uppercase bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md border border-blue-200/30 dark:border-blue-900/30">
              Bangla Standard (bn)
            </span>
          </div>
        </header>

        {/* Dynamic Panels */}
        <main className="p-4 sm:p-6 lg:p-8 flex-grow">
          
          {/* 1. OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">চলতি সপ্তাহের সেল</span>
                    <h3 className="text-2xl font-bold font-sans mt-1 text-slate-900 dark:text-white">৳৪২,৫০০</h3>
                    <p className="text-[10px] text-emerald-500 flex items-center mt-1">
                      <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                      <span>১২.৪% বৃদ্ধি</span>
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-100/60 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">বকেয়া ডেলিভারি পার্সেল</span>
                    <h3 className="text-2xl font-bold font-sans mt-1 text-slate-900 dark:text-white">৭ টি</h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">পাঠাও ও রেডেক্স দিয়ে বুকড</p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-100/60 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">অ্যাক্টিভ টাস্ক</span>
                    <h3 className="text-2xl font-bold font-sans mt-1 text-slate-900 dark:text-white">
                      {taskList.filter(t => !t.isCompleted).length} টি
                    </h3>
                    <p className="text-[10px] text-blue-500 mt-1">২ টি AI দ্বারা জেনারেটেড</p>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">সাবস্ক্রিপশন প্ল্যান</span>
                    <h3 className="text-lg font-bold font-sans mt-1 text-emerald-600 dark:text-emerald-400 flex items-center">
                      <UserCheck className="w-4.5 h-4.5 mr-1" />
                      <span>৳৫/দিন প্রিমিয়াম</span>
                    </h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">রম্বি এয়ারটাইম অটো-রিনিউ</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Graphic Chart */}
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">সাপ্তাহিক সেলস ট্র্যাকিং</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">গত ৭ দিনের মোট আয়ের রিয়েল-টাইম গ্রাফ</p>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} />
                      <Tooltip contentStyle={{ background: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#334155' : '#e2e8f0', borderRadius: '12px', fontSize: '11px' }} />
                      <Area type="monotone" dataKey="sales" name="বিক্রয় (৳)" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Lower Section (Checklists and System Feedbacks) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Tasks Snapshot */}
                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                  <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50 mb-4 flex items-center justify-between">
                    <span>আজকের গুরুত্বপূর্ণ কাজ সমূহ</span>
                    <button onClick={() => setActiveTab('tasks')} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">সকল কাজ দেখুন</button>
                  </h3>
                  <div className="space-y-3">
                    {taskList.slice(0, 3).map((task) => (
                      <div 
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${task.isCompleted ? 'bg-slate-50/40 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 opacity-60' : 'bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700'}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${task.isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                            {task.isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className={`text-xs text-slate-700 dark:text-slate-300 ${task.isCompleted ? 'line-through' : ''}`}>{task.title}</span>
                        </div>
                        {task.aiGenerated && (
                          <span className="text-[9px] font-bold font-mono bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded">AI</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Local Feedback Submissions */}
                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs flex flex-col justify-between">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50 mb-1">সিস্টেম ফিডব্যাক দিন</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">বুটক্যাম্প মূল্যায়নে সাহায্য করতে আপনার অভিজ্ঞতা ও রেটিং আমাদের জানান।</p>
                    
                    {feedbackSuccess ? (
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/40 dark:border-emerald-900/40 rounded-xl text-center text-xs text-emerald-600 dark:text-emerald-400">
                        ধন্যবাদ! আপনার মূল্যবান ফিডব্যাকটি সফলভাবে সাবমিট হয়েছে।
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setFeedbackRating(star)}
                              className={`text-xl transition-all ${star <= feedbackRating ? 'text-amber-400 scale-110' : 'text-slate-300 dark:text-slate-700'}`}
                            >
                              ★
                            </button>
                          ))}
                          <span className="text-xs text-slate-400 dark:text-slate-500 ml-2">({feedbackRating} / 5 তারকারা)</span>
                        </div>
                        <textarea
                          rows={2}
                          placeholder="আপনার মূল্যবান মতামত লিখুন..."
                          value={feedbackComment}
                          onChange={(e) => setFeedbackComment(e.target.value)}
                          className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500"
                        />
                        <button
                          onClick={() => {
                            if (!feedbackComment.trim()) return;
                            setFeedbackSuccess(true);
                          }}
                          className="px-4 py-2.5 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-950 rounded-xl text-xs font-semibold hover:opacity-90 transition-all"
                        >
                          ফিডব্যাক পাঠান
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. MARKETING AI PANEL */}
          {activeTab === 'marketing' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">F-Commerce পোস্ট কপি জেনারেটর</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">আপনার বুটিক বা রিটেইল প্রোডাক্টের নাম লিখুন। AI আপনার জন্য আকর্ষণীয় ফেসবুক প্রমোশন পোস্ট তৈরি করবে।</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">প্রোডাক্টের নাম লিখুন (ব্যান্ড বা ক্যাটালগ)</label>
                    <input
                      type="text"
                      placeholder="e.g. সুতি আরামদায়ক উইন্টার ওয়ানপিস"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-sm focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">পোস্টের ক্যাটাগরি ও টাইপ</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPromoType('organic')}
                        className={`h-11 rounded-xl border text-xs font-bold transition-all ${promoType === 'organic' ? 'bg-blue-50 dark:bg-blue-950 border-blue-500 text-blue-600' : 'border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                      >
                        জেনারেল পাবলিসিটি পোস্ট (Organic)
                      </button>
                      <button
                        onClick={() => setPromoType('paid')}
                        className={`h-11 rounded-xl border text-xs font-bold transition-all ${promoType === 'paid' ? 'bg-blue-50 dark:bg-blue-950 border-blue-500 text-blue-600' : 'border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                      >
                        মেগা ডিসকাউন্ট পেইড অ্যাড পোস্ট (Mega Offer)
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={generateMarketingCopy}
                    disabled={!productName.trim()}
                    className="w-full flex items-center justify-center space-x-2 h-11 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/10 disabled:opacity-40"
                  >
                    <span>পোস্ট কপি জেনারেট করুন</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {generatedCopy && (
                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-blue-500/30 dark:border-blue-500/20 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-xs text-slate-950 dark:text-slate-50 uppercase tracking-wider font-mono">জেনারেটেড প্রমো পোস্ট</h4>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedCopy);
                        setCopyCopied(true);
                        setTimeout(() => setCopyCopied(false), 2000);
                      }}
                      className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                      {copyCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copyCopied ? 'কপি হয়েছে' : 'টেক্সট কপি করুন'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed whitespace-pre-wrap break-words border border-slate-200/40 dark:border-slate-800/40">
                    {generatedCopy}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* 3. SALES OBJECTIONS PANEL */}
          {activeTab === 'sales' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 shrink-0">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">কাস্টমার অবজেকশন সলভার (Sales Closer)</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">মেসেঞ্জারে কাস্টমার বিভিন্ন অজুহাতে অর্ডার ক্যান্সেল করতে চায়? নিচে থেকে কাস্টমারের অবজেকশন সিলেক্ট করুন এবং সরাসরি আমাদের AI সলিউশন কপি করে সেন্ড করুন।</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <button
                    onClick={() => { setSelectedObjection('price'); setObjectionCopied(false); }}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedObjection === 'price' ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-800 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                  >
                    <h4 className="font-bold text-xs mb-1">১. দাম অনেক বেশি!</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">প্রাইস অবজেকশন কাটানোর নিখুঁত স্ক্রিপ্ট</p>
                  </button>
                  <button
                    onClick={() => { setSelectedObjection('delivery'); setObjectionCopied(false); }}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedObjection === 'delivery' ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-800 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                  >
                    <h4 className="font-bold text-xs mb-1">২. ডেলিভারি চার্জ ফ্রী না কেন?</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">কুরিয়ার ও ডেলিভারি কস্ট ডিফেন্স স্ক্রিপ্ট</p>
                  </button>
                  <button
                    onClick={() => { setSelectedObjection('bkash'); setObjectionCopied(false); }}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedObjection === 'bkash' ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-800 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                  >
                    <h4 className="font-bold text-xs mb-1">৩. অগ্রিম বিকাশ করতে হবে কেন?</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">কাস্টমার ফ্রাস্ট্রেশন ও ট্রাস্ট বিল্ডিং সলুশন</p>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-800/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold font-mono text-slate-400">মেসেঞ্জার কপি স্ক্রিপ্ট</span>
                    <button
                      onClick={() => {
                        const val = selectedObjection === 'price' ? objectionSolutions.price : selectedObjection === 'delivery' ? objectionSolutions.delivery : objectionSolutions.bkash;
                        navigator.clipboard.writeText(val);
                        setObjectionCopied(true);
                        setTimeout(() => setObjectionCopied(false), 2000);
                      }}
                      className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                    >
                      {objectionCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{objectionCopied ? 'কপি হয়েছে' : 'মেসেজ কপি করুন'}</span>
                    </button>
                  </div>
                  <pre className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed whitespace-pre-wrap break-words">
                    {selectedObjection === 'price' && objectionSolutions.price}
                    {selectedObjection === 'delivery' && objectionSolutions.delivery}
                    {selectedObjection === 'bkash' && objectionSolutions.bkash}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* 4. TASKS PANEL */}
          {activeTab === 'tasks' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">কাজের তালিকা (Task Planner)</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">আপনার আজকের গুরুত্বপূর্ণ কাজের তালিকা। আপনি নিজে অথবা আমাদের AI-দ্বারা জেনারেট করা চেকলিস্ট অনুসরণ করুন।</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-6">
                  <input
                    type="text"
                    placeholder="নতুন কাজ যোগ করুন..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addTask(); }}
                    className="flex-grow h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-sm focus:border-blue-500"
                  />
                  <button
                    onClick={addTask}
                    className="h-11 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center text-sm font-semibold transition-colors shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {taskList.map((task) => (
                    <div 
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${task.isCompleted ? 'bg-slate-50/40 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 opacity-60' : 'bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700'}`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${task.isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                          {task.isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className={`text-sm text-slate-700 dark:text-slate-300 ${task.isCompleted ? 'line-through' : ''}`}>{task.title}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {task.aiGenerated && (
                          <span className="text-[9px] font-bold font-mono bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">AI Generated</span>
                        )}
                        <span className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded ${task.priority === 'high' ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. CARRIER BILLING (bdapps) */}
          {activeTab === 'billing' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">bdapps মোবাইল অপারেটর বিলিং</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">আপনার মোবাইল এয়ারটাইম ব্যালেন্স ব্যবহার করে সহজেই প্রিমিয়াম সার্ভিস সাবস্ক্রিপশন নিয়ন্ত্রণ করুন। কোনো ক্রেডিট কার্ডের প্রয়োজন নেই।</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-sm shrink-0">
                      Robi
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-950 dark:text-slate-50">Active Mobile Plan (৳৫ / দিন)</h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500">বিকাশ/এয়ারটাইম অটো-ডেবিট সক্রিয় আছে।</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      ● Active Premium
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">রিনিউয়াল তারিখ: {new Date(Date.now() + 86400000).toLocaleDateString('bn-BD')}</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 dark:border-slate-800/60 pt-6 space-y-4">
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider font-mono">অন্যান্য প্যাকেজ সমূহ (bdapps)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all">
                      <h5 className="font-bold text-sm text-slate-900 dark:text-white">সাপ্তাহিক প্ল্যান (Weekly Offer)</h5>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">৳২৫ প্রতি ৭ দিন। মাঝারি মানের বুটিক শপের জন্য সেরা অফার।</p>
                      <button className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">প্যাকেজ পরিবর্তন করুন →</button>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all">
                      <h5 className="font-bold text-sm text-slate-900 dark:text-white">মাসিক এলিট প্ল্যান (Monthly Premium)</h5>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">৳১০০ প্রতি ৩০ দিন। ৩০% বেশি সাশ্রয় ও আনলিমিটেড পোস্ট রাইটিং।</p>
                      <button className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">প্যাকেজ পরিবর্তন করুন →</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. SETTINGS PANEL */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <form onSubmit={handleProfileSave} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">মার্চেন্ট প্রোফাইল সেটিংস</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">আপনার দোকান বা কোম্পানির তথ্য ও অন্যান্য সেটিংস আপডেট করুন।</p>
                  </div>
                </div>

                {savedMessage && (
                  <div className="mb-6 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 text-xs text-emerald-600 dark:text-emerald-400">
                    {savedMessage}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">দোকান / ব্যবসার নাম</label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-sm focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">ভাষা ও ডিকশনারি প্রেফারেন্স (AI Output Language)</label>
                    <select
                      value={langInput}
                      onChange={(e) => setLangInput(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:border-blue-500"
                    >
                      <option value="bn">Bangla Only (বাংলা ভাষা)</option>
                      <option value="banglish">Banglish (বাংলা ফোনেটিক টাইপিং)</option>
                      <option value="en">English (ইংরেজি ভাষা)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="px-6 h-11 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all"
                  >
                    সেটিংস সেভ করুন
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 7. BUSINESS HEALTH DASHBOARD */}
          {activeTab === 'health_dashboard' && (
            <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
              <div className="flex flex-col mb-6">
                <h3 className="font-sans font-bold text-2xl text-slate-950 dark:text-slate-50">Business Health Score</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">AI-generated scores based on your performance, market trends, and internal goals.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { title: "Overall Business Score", score: 85, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
                  { title: "Sales Score", score: 92, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
                  { title: "Marketing Score", score: 78, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" },
                  { title: "Finance Score", score: 88, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-500/10" },
                  { title: "Customer Score", score: 95, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-500/10" },
                  { title: "Growth Score", score: 72, color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
                ].map((kpi, idx) => (
                  <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 shadow-sm flex flex-col items-center justify-center relative overflow-hidden group hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-transparent to-slate-50 dark:to-slate-800/50 transition-opacity" />
                    <svg className="w-24 h-24 mb-3 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100 dark:text-slate-800"
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={kpi.color}
                        strokeWidth="3"
                        strokeDasharray={`${kpi.score}, 100`}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute top-[42%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-2xl text-slate-900 dark:text-white">
                      {kpi.score}
                    </div>
                    <span className="font-semibold text-xs text-slate-500 uppercase tracking-wider relative z-10">{kpi.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. BUSINESS BRAIN KNOWLEDGE GRAPH */}
          {activeTab === 'business_brain' && (
            <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
              <div className="p-6 bg-slate-950 dark:bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
                <div className="relative z-10 flex items-start justify-between mb-8">
                  <div>
                    <h3 className="font-sans font-bold text-xl text-white flex items-center">
                      <BrainCircuit className="w-6 h-6 mr-3 text-blue-400" />
                      Central Business Brain
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Permanently storing your business context, history, and knowledge graph.</p>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Identity</h4>
                      <p className="text-sm font-semibold mb-1">Business Name: <span className="text-white font-normal">{profile?.displayName || 'My Business'}</span></p>
                      <p className="text-sm font-semibold mb-1">Industry: <span className="text-white font-normal">Retail / E-commerce</span></p>
                      <p className="text-sm font-semibold">Brand Voice: <span className="text-white font-normal">Professional, Friendly, Urgent</span></p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Target Audience</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Fashion Enthusiasts', 'Budget Buyers', 'Students', 'Professionals'].map(t => (
                          <span key={t} className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 text-xs font-medium border border-blue-500/30">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Core Products & Services</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Premium Winter Wear', 'Designer Sarees', 'Home Delivery', 'Cash on Delivery'].map(t => (
                          <span key={t} className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Current Goals & KPIs</h4>
                      <ul className="space-y-2 text-sm text-slate-300">
                        <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-400" /> Increase monthly revenue by 15%</li>
                        <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-400" /> Reduce cart abandonment</li>
                        <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-400" /> Improve ROAS on Facebook Ads</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 9. BUSINESS SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400 shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">Business Simulator</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Predict the outcomes of increasing prices, launching products, or running ads before you actually implement them.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <textarea
                    rows={3}
                    placeholder="E.g., What happens if I increase the price of all winter wear by 10%?"
                    className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-sm focus:border-violet-500 resize-none"
                  />
                  <button className="w-full flex items-center justify-center space-x-2 h-11 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all shadow-md shadow-violet-500/10">
                    <Activity className="w-4 h-4" />
                    <span>Run Simulation</span>
                  </button>
                </div>
                
                <div className="mt-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                   <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">Simulation results will appear here...</p>
                </div>
              </div>
            </div>
          )}

          {/* 10. DECISION ENGINE */}
          {activeTab === 'decision' && (
            <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                <div className="flex items-start space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-950 dark:text-slate-50">Decision Engine</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Faced with a tough choice? Let the AI Board of Directors suggest the best path forward, calculating risks and success rates.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <textarea
                    rows={3}
                    placeholder="Describe the decision you need to make... (e.g., Should I hire a new delivery person or outsource completely?)"
                    className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-800 bg-transparent text-sm focus:border-rose-500 resize-none"
                  />
                  <button className="w-full flex items-center justify-center space-x-2 h-11 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition-all shadow-md shadow-rose-500/10">
                    <Compass className="w-4 h-4" />
                    <span>Analyze Decision</span>
                  </button>
                </div>
                
                <div className="mt-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                   <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">Analysis and success probabilities will appear here...</p>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
