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
  Lock,
  Boxes,
  Warehouse,
  Calculator,
  Megaphone,
  CreditCard,
  Scale,
  Briefcase,
  Layers,
  Eye,
  Zap
} from 'lucide-react';

export default function CliksExperience() {
  const cliksPersonalFeatures = [
    {
      icon: Wallet,
      title: 'Personal Finance Management',
      points: [
        'Organize and manage personal financial activities.',
        'Maintain financial information in one place.'
      ]
    },
    {
      icon: BarChart3,
      title: 'Expense Tracking',
      points: [
        'Record and monitor everyday expenses.',
        'Keep track of personal spending activities.'
      ]
    },
    {
      icon: Calculator,
      title: 'Money Management',
      points: [
        'Improve visibility into personal spending.',
        'Maintain better control over personal finances.'
      ]
    },
    {
      icon: Shield,
      title: 'Secure Personal Access',
      points: [
        'Personal account registration and authentication.',
        'B2Auth integration for secure access.',
        'Mobile OTP and password-based protection.'
      ]
    }
  ];

  const cliksPersonalAudiences = [
    'Students',
    'Working Professionals',
    'Salaried Employees',
    'Freelancers',
    'Individuals'
  ];

  const cliksBusinessFeatures = [
    {
      icon: Receipt,
      title: 'POS & Billing Management',
      points: [
        'Manage business sales and billing.',
        'Generate customer invoices.',
        'Support barcode-based billing.'
      ]
    },
    {
      icon: FileText,
      title: 'GST Invoicing',
      points: [
        'Generate GST-compliant invoices.',
        'Manage tax calculations.',
        'Generate digital billing receipts.'
      ]
    },
    {
      icon: Boxes,
      title: 'Inventory Management',
      points: [
        'Monitor product stock availability.',
        'Organize product inventories.',
        'Manage stock movements.'
      ]
    },
    {
      icon: Warehouse,
      title: 'Warehouse Management',
      points: [
        'Manage multiple warehouse locations.',
        'Track warehouse stock.',
        'Handle stock transfers.'
      ]
    },
    {
      icon: Calculator,
      title: 'Accounting & Finance',
      points: [
        'Maintain business financial records.',
        'Manage accounting information.',
        'Generate financial reports.'
      ]
    },
    {
      icon: Users,
      title: 'Employee & HR Management',
      points: [
        'Manage employee information.',
        'Track attendance and leave.',
        'Manage payroll and salary calculations.'
      ]
    },
    {
      icon: Briefcase,
      title: 'Customer Relationship Management (CRM)',
      points: [
        'Maintain customer information.',
        'Track sales opportunities.',
        'Manage customer relationships.'
      ]
    },
    {
      icon: Megaphone,
      title: 'Marketing Management',
      points: [
        'Support customer engagement.',
        'Manage marketing campaigns.',
        'Support WhatsApp marketing capabilities.'
      ]
    },
    {
      icon: CreditCard,
      title: 'Payment Management',
      points: [
        'Manage business payment activities.',
        'Support integrated payment capabilities.'
      ]
    },
    {
      icon: Scale,
      title: 'Tax & Compliance',
      points: [
        'Generate GST-related reports.',
        'Support tax management.',
        'Provide accounting and audit information.'
      ]
    }
  ];

  const cliksBusinessAudiences = [
    'Small Businesses',
    'Retail Shops',
    'Wholesale Businesses',
    'Startups',
    'Growing Enterprises',
    'Multi-Branch Businesses',
    'Chartered Accountants'
  ];

  const comparisonRows = [
    { personal: 'Personal finance management', business: 'Business management' },
    { personal: 'Individual expense tracking', business: 'Business expense management' },
    { personal: 'Personal money organization', business: 'Business accounting' },
    { personal: 'Individual users', business: 'Business organizations' },
    { personal: 'Personal account access', business: 'Business account access' },
    { personal: 'Personal financial activities', business: 'Sales, inventory, HR and CRM' }
  ];

  const whyChooseBenefits = [
    {
      icon: Sparkles,
      title: 'Simple & Organized Experience',
      desc: 'Simple and organized user experience.'
    },
    {
      icon: Layers,
      title: 'Centralized Management',
      desc: 'Centralized financial management.'
    },
    {
      icon: Lock,
      title: 'Secure Authentication',
      desc: 'Secure authentication.'
    },
    {
      icon: Eye,
      title: 'Better Financial Visibility',
      desc: 'Better financial visibility.'
    },
    {
      icon: Building,
      title: 'Integrated Business Suite',
      desc: 'Integrated business management capabilities.'
    },
    {
      icon: Zap,
      title: 'Built for Growth',
      desc: 'Designed for individuals and growing businesses.'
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
            Explore BETA&apos;s two dedicated financial platforms—<strong>Cliks Personal</strong> for individual finance and expense management, and <strong>Cliks Business</strong> for integrated business operations.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* ================================================================= */}
        {/* SECTION A: CLIKS PERSONAL */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-3xl bg-white/95 border border-blue-100 shadow-[0_12px_36px_-12px_rgba(0,74,173,0.08)] p-6 sm:p-10 relative overflow-hidden space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#004AAD] text-xs font-extrabold uppercase tracking-wider">
                  Cliks Personal
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  Personal Finance Management
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/cliks_logo.png" alt="Cliks Personal" className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Take Control of Your Personal Finances.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                    cliks.beta-softnet.com
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cliks is a personal finance and money management application designed to help individuals manage their personal finances, track everyday expenses and organize their spending activities through a centralized digital platform.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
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

          {/* Cliks Personal Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cliksPersonalFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all duration-200 flex flex-col space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-blue-100 text-[#004AAD] flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{feat.title}</h3>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {feat.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Target Audience */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-2">
              Designed For:
            </span>
            {cliksPersonalAudiences.map((aud) => (
              <span
                key={aud}
                className="px-3 py-1 rounded-full bg-blue-50/80 border border-blue-100 text-[#004AAD] text-xs font-semibold"
              >
                {aud}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ================================================================= */}
        {/* SECTION B: CLIKS BUSINESS */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="rounded-3xl bg-white/95 border border-indigo-100 shadow-[0_12px_36px_-12px_rgba(79,70,229,0.08)] p-6 sm:p-10 relative overflow-hidden space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
                  Cliks Business
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                  Business Management Platform
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/cliks_business_logo.png" alt="Cliks Business" className="h-full w-full object-contain" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Everything Your Business Needs in One Platform.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                    www.cliksbusiness.com
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cliks Business is an integrated business management platform designed to simplify and centralize business operations. It brings essential business functions together, helping organizations manage sales, billing, inventory, accounting, employees, customers and financial activities through one platform.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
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

          {/* Cliks Business 10 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cliksBusinessFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-indigo-200 hover:shadow-md transition-all duration-200 flex flex-col space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{feat.title}</h3>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {feat.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Target Audience */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-2">
              Built For:
            </span>
            {cliksBusinessAudiences.map((aud) => (
              <span
                key={aud}
                className="px-3 py-1 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-700 text-xs font-semibold"
              >
                {aud}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ================================================================= */}
        {/* CLIKS VS CLIKS BUSINESS COMPARISON */}
        {/* ================================================================= */}
        <div className="rounded-3xl bg-white/95 border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Cliks Personal vs Cliks Business
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Compare both platforms side by side to choose the solution tailored to your goals.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-3.5 px-4 font-extrabold text-[#004AAD] uppercase tracking-wider text-xs w-1/2 rounded-tl-xl">
                    Cliks Personal
                  </th>
                  <th className="py-3.5 px-4 font-extrabold text-indigo-700 uppercase tracking-wider text-xs w-1/2 rounded-tr-xl">
                    Cliks Business
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-medium">
                      <span className="inline-flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-[#004AAD] shrink-0" />
                        <span>{row.personal}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium">
                      <span className="inline-flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                        <span>{row.business}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================================================================= */}
        {/* WHY CHOOSE CLIKS */}
        {/* ================================================================= */}
        <div className="space-y-8 pt-2">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Choose Cliks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Built for clarity, control, and seamless financial organization across personal and business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseBenefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all duration-200 space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#004AAD] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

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
