import Link from 'next/link';
import { 
  Mic, 
  Database, 
  Brain, 
  BarChart3, 
  ArrowRight, 
  Globe, 
  Smartphone, 
  Zap,
  Building2,
  Users,
  Wallet
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            About <span className="text-blue-600">AI Voice CFO</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Voice-first, Hinglish-first cash clarity for Indian small businesses. 
            We&apos;re building the future of financial management for the next billion entrepreneurs.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-5xl mb-4 block">🎯</span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Our Vision
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              To empower every kirana store owner, freelancer, and small agency in India with 
              AI-powered financial intelligence — accessible through natural voice commands in 
              their preferred language.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Voice-First
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Designed for busy entrepreneurs who can&apos;t type while managing their business
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Hinglish-First
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Speak naturally in Hindi, English, or mix — just like you talk to your customers
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Mobile-First
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Works perfectly on your smartphone — the device most Indian SMBs use daily
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-5xl mb-4 block">😫</span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              The Problem We&apos;re Solving
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: '📱',
                title: 'WhatsApp & Excel Chaos',
                description: 'Indian SMBs track finances through scattered WhatsApp messages, notebooks, and confusing Excel sheets. Finding information when you need it is nearly impossible.',
              },
              {
                icon: '🤝',
                title: 'Udhaar Tracking Nightmare',
                description: 'Billions of rupees in udhaar (credit) go untracked. Small businesses lose significant money simply because they forget who owes them what.',
              },
              {
                icon: '😰',
                title: 'No Cash Visibility',
                description: '"Paisa kab khatam hoga?" is a question most owners can\'t answer. Without runway visibility, businesses make risky decisions.',
              },
              {
                icon: '🚫',
                title: 'Complex Financial Tools',
                description: 'Existing accounting software is built for accountants, not busy shop owners. Too complex, too time-consuming, and often not in Hindi.',
              },
            ].map((problem, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
              >
                <span className="text-3xl flex-shrink-0">{problem.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">{problem.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-5xl mb-4 block">✨</span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Our Solution
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              AI Voice CFO: Just speak, and the AI handles the rest
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Mic,
                title: 'Natural Voice Input',
                description: 'Say "Aaj 5000 ka sale hua" and it\'s recorded. No typing, no apps to learn.',
                color: 'blue',
              },
              {
                icon: Database,
                title: 'Automatic Tracking',
                description: 'Every transaction is instantly saved, categorized, and available for analysis.',
                color: 'green',
              },
              {
                icon: Users,
                title: 'Udhaar Management',
                description: 'Track who owes you, how much, and get reminders. Never forget an udhaar again.',
                color: 'orange',
              },
              {
                icon: BarChart3,
                title: 'Cash Runway',
                description: 'Know exactly how many days your cash will last at current spending rates.',
                color: 'purple',
              },
              {
                icon: Brain,
                title: 'AI Insights',
                description: 'Get actionable advice: "Udhaar jaldi collect karo" when things look tight.',
                color: 'pink',
              },
              {
                icon: Zap,
                title: 'Instant Results',
                description: 'No waiting. Ask a question, get an answer in seconds.',
                color: 'yellow',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-800 rounded-xl"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  feature.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                  feature.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                  feature.color === 'orange' ? 'bg-orange-100 dark:bg-orange-900/30' :
                  feature.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                  feature.color === 'pink' ? 'bg-pink-100 dark:bg-pink-900/30' :
                  'bg-yellow-100 dark:bg-yellow-900/30'
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.color === 'blue' ? 'text-blue-600' :
                    feature.color === 'green' ? 'text-green-600' :
                    feature.color === 'orange' ? 'text-orange-600' :
                    feature.color === 'purple' ? 'text-purple-600' :
                    feature.color === 'pink' ? 'text-pink-600' :
                    'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-5xl mb-4 block">🏗️</span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              How It Works (Architecture)
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Simple, robust, and scalable
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                { icon: '🎤', label: 'Voice Input', sub: 'Web Speech API' },
                { icon: '⚡', label: 'Parser', sub: 'Intent Detection' },
                { icon: '💾', label: 'Database', sub: 'SQLite + Prisma' },
                { icon: '📊', label: 'Metrics', sub: 'Runway Calculator' },
                { icon: '🤖', label: 'AI', sub: 'Gemini API' },
              ].map((step, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-2xl mb-2 mx-auto">
                      {step.icon}
                    </div>
                    <p className="font-medium text-slate-900 dark:text-white text-sm">{step.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{step.sub}</p>
                  </div>
                  {index < 4 && (
                    <ArrowRight className="w-6 h-6 text-slate-300 dark:text-slate-600 hidden md:block" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Tech Stack:</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Next.js 14',
                  'TypeScript',
                  'Tailwind CSS',
                  'Prisma ORM',
                  'SQLite',
                  'Web Speech API',
                  'Gemini AI',
                  'Recharts',
                  'Vercel',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-5xl mb-4 block">🚀</span>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Future Roadmap
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Where we&apos;re heading next
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Building2,
                title: 'Bank & UPI Integration',
                description: 'Auto-sync transactions from your bank accounts and UPI apps',
                status: 'Coming Soon',
              },
              {
                icon: Globe,
                title: 'Regional Languages',
                description: 'Support for Tamil, Telugu, Bengali, Marathi, and more',
                status: 'Planned',
              },
              {
                icon: Wallet,
                title: 'GST & Tax Reports',
                description: 'Automated GST calculations and tax-ready reports',
                status: 'Planned',
              },
              {
                icon: Users,
                title: 'Multi-User Access',
                description: 'Add staff with controlled access to your financial data',
                status: 'Planned',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  item.status === 'Coming Soon'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to try AI Voice CFO?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Experience the future of small business finance management.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-2xl hover:bg-blue-50 transition-all shadow-lg hover:scale-105"
          >
            Try Live Demo
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
