import Link from 'next/link';
import { Mic, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <span>
                <span className="text-blue-600">AI Voice</span>{' '}
                <span className="text-slate-800 dark:text-white">CFO</span>
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm">
              Aapka AI CFO jo aapki bhasha samjhe. Voice-first financial assistant for Indian small businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/demo', label: 'Try Demo' },
                { href: '/dashboard', label: 'Dashboard' },
                { href: '/about', label: 'About Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>🎤 Voice Commands</li>
              <li>💰 Cash Tracking</li>
              <li>📊 Runway Analysis</li>
              <li>🤝 Udhaar Management</li>
              <li>🤖 AI Insights</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} AI Voice CFO. Made with{' '}
            <Heart className="w-4 h-4 inline text-red-500" /> for Indian SMBs.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Built for the future of voice-first fintech
          </p>
        </div>
      </div>
    </footer>
  );
}
