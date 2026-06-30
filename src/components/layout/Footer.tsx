import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 dark:bg-blue-500">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-sans font-bold text-lg text-slate-900 dark:text-slate-50">
                AI Business OS
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              The premium, comprehensive business operating system designed specifically to accelerate CMSMEs and online merchants across Bangladesh.
            </p>
            <div className="text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/40 dark:border-slate-800/40">
              Approved bdapps SaaS partner. Integrations supporting Robi, Airtel, and local carrier payments.
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Specialized AI Agents</a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Business Intelligence</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">bdapps Carrier Plans</a>
              </li>
              <li>
                <Link to="/robots.txt" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Robots Policy</Link>
              </li>
              <li>
                <Link to="/sitemap.xml" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">System Sitemap</Link>
              </li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">bdapps Billing Guidelines</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">NBR Compliance Model</a>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Contact & Support</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="truncate">support@aibusinessos.com.bd</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>+880 1800-AIBOS</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>Gulshan-2, Dhaka 1212, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200/60 dark:border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>© {currentYear} AI Business Operating System. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:underline cursor-pointer">bdapps Developer ID: APP-09827</span>
            <span className="hover:underline cursor-pointer">Security Audited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
