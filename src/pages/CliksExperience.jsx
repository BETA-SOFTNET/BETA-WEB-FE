import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Shield,
  Sparkles,
  Building,
  Wallet,
  FileText,
  BarChart3,
  Receipt,
  Users,
  Lock
} from 'lucide-react';

export default function CliksExperience() {
  const cliksFeatures = [
    {
      icon: Wallet,
      title: 'Personal Finance Management',
      desc: 'Organize and manage your personal money in one unified web application.'
    },
    {
      icon: BarChart3,
      title: 'Expense Tracking',
      desc: 'Keep track of daily personal expenses and spending activity cleanly.'
    },
    {
      icon: Shield,
      title: 'B2Auth Protected Access',
      desc: 'Register and sign in using B2Auth personal authentication with mobile OTP and strong password protection.'
    }
  ];

  const cliksBusinessFeatures = [
    {
      icon: Building,
      title: 'One-Stop Financial Solution',
      desc: 'Built for businesses and enterprise teams to manage company finances and operations.'
    },
    {
      icon: Receipt,
      title: 'Team Accounting & Invoicing',
      desc: 'Manage team accounting workflows and create structured invoice templates.'
    },
    {
      icon: FileText,
      title: 'Transactions, Tax Audit Logs & GST',
      desc: 'Track business transactions, maintain tax audit logs, and utilize built-in GST calculators.'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent relative pb-24 pt-6 text-slate-800">
      {/* Top Navigation & Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-10 relative z-10">
        <div className="mb-8">
          <Link
            to="/experience"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#004AAD] text-xs sm:text-sm font-bold transition shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Experience</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#004AAD] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#004AAD]" />
            <span>BETA Financial Ecosystem</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
            Cliks &amp; <span className="text-[#004AAD]">Cliks Business</span> Experience
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Explore BETA&apos;s two dedicated financial applications—<strong>Cliks</strong> for personal finance and expense tracking, and <strong>Cliks Business</strong> for team accounting, invoicing, and enterprise financial operations.
          </p>
        </motion.div>
      </section>

      {/* Main Two-Product Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* SECTION A: CLIKS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-3xl bg-white/95 border border-blue-100 shadow-[0_12px_36px_-12px_rgba(0,74,173,0.08)] p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#004AAD] text-xs font-extrabold uppercase tracking-wider">
                  Section A • Personal
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  Manage Your Money
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white border border-slate-200 p-2.5 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/cliks_logo.png" alt="Cliks" className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Cliks
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                    Personal Finance, Expense Tracking &amp; Money Management
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cliks helps individuals manage personal finances, track expenses, and stay organized with their money through a clean web interface secured by B2Auth personal authentication.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {cliksFeatures.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2"
                    >
                      <div className="h-9 w-9 rounded-xl bg-blue-100 text-[#004AAD] flex items-center justify-center">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{feat.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://cliks.beta-softnet.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#004AAD] hover:bg-[#003882] text-white text-xs sm:text-sm font-bold transition inline-flex items-center space-x-2 shadow-sm"
                >
                  <span>Launch Cliks Web App</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <Link
                  to="/experience#cliks-guide"
                  className="px-5 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold transition inline-flex items-center space-x-2"
                >
                  <span>View Personal Login Guide</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Right Card: Verified Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <img src="/cliks_logo.png" alt="Cliks" className="h-8 w-8 object-contain" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Cliks Web App</p>
                      <p className="text-[11px] font-mono text-slate-500">cliks.beta-softnet.com</p>
                    </div>
                  </div>
                  <Lock className="h-4 w-4 text-emerald-600" />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Capabilities &amp; Benefits
                  </p>
                  {[
                    'Dedicated personal finance & money management',
                    'Simple expense tracking for everyday use',
                    'Personal account registration & sign-in via B2Auth'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SECTION B: CLIKS BUSINESS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="rounded-3xl bg-white/95 border border-indigo-100 shadow-[0_12px_36px_-12px_rgba(79,70,229,0.08)] p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50/70 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
                  Section B • Business
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                  One Stop Financial Solution
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white border border-slate-200 p-2.5 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/cliks_business_logo.png" alt="Cliks Business" className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Cliks Business
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                    One Stop Financial Solution for Businesses &amp; Enterprise Teams
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cliks Business is designed for businesses and enterprise teams to handle team accounting, invoicing, transaction tracking, invoice templates, tax audit logs, and GST calculations in one dedicated platform.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {cliksBusinessFeatures.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2"
                    >
                      <div className="h-9 w-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{feat.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://www.cliksbusiness.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition inline-flex items-center space-x-2 shadow-sm"
                >
                  <span>Launch Cliks Business Web App</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <Link
                  to="/support"
                  className="px-5 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold transition inline-flex items-center space-x-2"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Right Card: Verified Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <img src="/cliks_business_logo.png" alt="Cliks Business" className="h-8 w-8 object-contain" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Cliks Business</p>
                      <p className="text-[11px] font-mono text-slate-500">www.cliksbusiness.com</p>
                    </div>
                  </div>
                  <Users className="h-4 w-4 text-indigo-600" />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Capabilities &amp; Benefits
                  </p>
                  {[
                    'Team accounting & invoicing for enterprise teams',
                    'Track transactions & customize invoice templates',
                    'Maintain tax audit logs & GST calculations'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Back Navigation */}
        <div className="pt-4 flex justify-center">
          <Link
            to="/experience"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#004AAD] text-sm font-bold transition shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Experience</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
