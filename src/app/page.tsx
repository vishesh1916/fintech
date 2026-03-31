import Link from 'next/link';
import {
  Mic,
  BarChart3,
  Brain,
  Calculator,
  Users,
  CheckCircle,
  ArrowRight,
  Play,
  Shield,
  Smartphone,
  Download,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-8">
              <Mic className="w-4 h-4" />
              <span>🇮🇳 Made for Indian Small Businesses</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                AI CFO
              </span>{' '}
              you can{' '}
              <span className="relative inline-block">
                talk to
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8C50 2 100 2 198 8"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto">
              Track income, expenses &amp; udhaar using <strong>voice commands</strong> in Hindi/Hinglish. 
              Get AI-powered insights to grow your business.
            </p>

            {/* Hinglish tagline */}
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10">
              &quot;Aaj 5000 ka sale hua&quot; — <span className="text-blue-600 font-medium">bas itna bolein, baki AI sambhal lega</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105"
              >
                <Play className="w-5 h-5" />
                Get Started — Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                See How It Works
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>100% Free to Use</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span>Your Data Stays Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-green-500" />
                <span>Works on Mobile</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10 sec', label: 'To add a transaction' },
              { value: '₹0', label: 'Cost to use' },
              { value: '100%', label: 'Hindi/Hinglish support' },
              { value: '24/7', label: 'AI assistance' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl md:text-4xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-red-600 dark:text-red-400 uppercase tracking-wider">The Problem</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
              Tracking money shouldn&apos;t be this hard
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Most small business owners struggle with messy finances
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: '📱',
                title: 'WhatsApp Chaos',
                description: 'Sales notes scattered in chats, screenshots lost forever, no clear picture of daily income',
              },
              {
                emoji: '📊',
                title: 'Excel Headaches',
                description: 'Complicated spreadsheets nobody has time to update. Formulas break, data gets lost',
              },
              {
                emoji: '🤝',
                title: 'Udhaar Problems',
                description: 'Forgot who owes how much? Lost lakhs because you couldn\'t track credit given to customers',
              },
            ].map((problem, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-red-100 dark:border-red-900/30 shadow-sm"
              >
                <span className="text-4xl mb-4 block">{problem.emoji}</span>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  {problem.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-green-600 dark:text-green-400 uppercase tracking-wider">The Solution</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
              AI Voice CFO makes it simple
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Speak naturally, see results instantly
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: 'Voice + Text Input',
                description: 'Add transactions by speaking in Hindi/Hinglish OR typing. Your choice, your comfort.',
                color: 'blue',
              },
              {
                icon: BarChart3,
                title: 'Live Cash Balance',
                description: 'See your real balance instantly. Income, expenses, everything tracked automatically.',
                color: 'green',
              },
              {
                icon: Calculator,
                title: 'Cash Runway Alerts',
                description: '"Paisa kab khatam hoga?" Know exactly how many days your cash will last.',
                color: 'purple',
              },
              {
                icon: Users,
                title: 'Udhaar Tracking',
                description: 'Never forget who owes you. Track all credit given and received in one place.',
                color: 'orange',
              },
              {
                icon: Brain,
                title: 'AI-Powered Insights',
                description: 'Get smart suggestions: "Udhaar jaldi collect karo", "Expenses kam karo"',
                color: 'pink',
              },
              {
                icon: Download,
                title: 'Export to Excel',
                description: 'Download all your data anytime. Take it to your CA, use it anywhere.',
                color: 'cyan',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    feature.color === 'blue'
                      ? 'bg-blue-100 dark:bg-blue-900/30'
                      : feature.color === 'green'
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : feature.color === 'purple'
                      ? 'bg-purple-100 dark:bg-purple-900/30'
                      : feature.color === 'orange'
                      ? 'bg-orange-100 dark:bg-orange-900/30'
                      : feature.color === 'pink'
                      ? 'bg-pink-100 dark:bg-pink-900/30'
                      : 'bg-cyan-100 dark:bg-cyan-900/30'
                  }`}
                >
                  <feature.icon
                    className={`w-6 h-6 ${
                      feature.color === 'blue'
                        ? 'text-blue-600'
                        : feature.color === 'green'
                        ? 'text-green-600'
                        : feature.color === 'purple'
                        ? 'text-purple-600'
                        : feature.color === 'orange'
                        ? 'text-orange-600'
                        : feature.color === 'pink'
                        ? 'text-pink-600'
                        : 'text-cyan-600'
                    }`}
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
              Start in 30 seconds
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Create Account',
                description: 'Quick signup with email. Select your business type.',
                emoji: '🚀',
              },
              {
                step: '2',
                title: 'Add Transactions',
                description: 'Speak or type: "5000 ka sale hua", "2000 rent kharcha"',
                emoji: '🎤',
              },
              {
                step: '3',
                title: 'See Your Numbers',
                description: 'Instant balance, runway, and udhaar tracking in real-time',
                emoji: '📊',
              },
              {
                step: '4',
                title: 'Get AI Advice',
                description: 'Smart suggestions to improve your cash flow',
                emoji: '🤖',
              },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-blue-200 dark:bg-blue-800" />
                )}
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 bg-white dark:bg-slate-800 shadow-lg rounded-2xl flex items-center justify-center text-4xl">
                    {item.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wider">Who It&apos;s For</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
              Built for Indian entrepreneurs
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: '🏪',
                title: 'Kirana & Retail Stores',
                description: 'Track daily sales, manage supplier payments, keep udhaar records of regular customers',
              },
              {
                emoji: '💼',
                title: 'Freelancers & Consultants',
                description: 'Log project income, track business expenses, know when clients need to pay',
              },
              {
                emoji: '🏢',
                title: 'Small Agencies & Startups',
                description: 'Monitor cash runway, manage team expenses, plan for growth',
              },
            ].map((useCase, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/50 rounded-2xl text-center"
              >
                <span className="text-5xl mb-4 block">{useCase.emoji}</span>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {useCase.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Is it really free?',
                a: 'Yes, 100% free. No hidden charges, no premium plans. We built this to help Indian small businesses.',
              },
              {
                q: 'Does voice work in Hindi?',
                a: 'Haan! Aap Hindi, Hinglish, ya English mein bol sakte hain. AI sab samajh leta hai.',
              },
              {
                q: 'Is my financial data safe?',
                a: 'Your data is stored securely and never shared. You can export and delete your data anytime.',
              },
              {
                q: 'Which phones/browsers work?',
                a: 'Works on Chrome, Edge, Safari on both mobile and desktop. Voice works best on Chrome.',
              },
              {
                q: 'Can I track udhaar given to customers?',
                a: 'Yes! Say "Ramesh ko 2000 udhaar diya" and when collected "Ramesh ne 2000 wapas kiya".',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Take control of your business finances today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of smart Indian entrepreneurs who track their money the easy way
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-600 font-bold text-lg rounded-2xl hover:bg-blue-50 transition-all shadow-xl hover:scale-105"
          >
            <Play className="w-6 h-6" />
            Get Started Free
            <ArrowRight className="w-6 h-6" />
          </Link>
          <p className="mt-6 text-blue-200 text-sm">
            ✓ 100% Free Forever &nbsp; ✓ No credit card &nbsp; ✓ Start in 30 seconds
          </p>
        </div>
      </section>
    </div>
  );
}
