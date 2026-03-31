'use client';

import { cn, formatCurrency, getRiskColor } from '@/lib/utils';
import { Wallet, TrendingUp, TrendingDown, Clock, Users, AlertTriangle } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm card-hover',
        className
      )}
    >
      {children}
    </div>
  );
}

interface BalanceCardProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export function BalanceCard({ balance, totalIncome, totalExpense }: BalanceCardProps) {
  const isPositive = balance >= 0;

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center',
            isPositive ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
          )}
        >
          <Wallet
            className={cn(
              'w-6 h-6',
              isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}
          />
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Current Balance</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Abhi ka balance</p>
        </div>
      </div>

      <p
        className={cn(
          'text-3xl font-bold mb-4',
          isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
        )}
      >
        {formatCurrency(balance)}
      </p>

      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <span className="text-slate-600 dark:text-slate-300">
            {formatCurrency(totalIncome)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <TrendingDown className="w-4 h-4 text-red-500" />
          <span className="text-slate-600 dark:text-slate-300">
            {formatCurrency(totalExpense)}
          </span>
        </div>
      </div>
    </Card>
  );
}

interface RunwayCardProps {
  runwayDays: number;
  dailyBurn: number;
}

export function RunwayCard({ runwayDays, dailyBurn }: RunwayCardProps) {
  const risk = getRiskColor(runwayDays);
  const displayDays = runwayDays > 365 ? '365+' : Math.round(runwayDays);

  return (
    <Card className={cn('animate-float', risk.bgColor, 'border-0')}>
      <div className="flex items-center gap-3 mb-4">
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center bg-white/50')}>
          <Clock className={cn('w-6 h-6', risk.textColor)} />
        </div>
        <div>
          <p className="text-sm text-slate-700">Cash Runway</p>
          <p className="text-xs text-slate-500">Paisa kitne din chalega</p>
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <p className={cn('text-4xl font-bold', risk.textColor)}>{displayDays}</p>
        <p className={cn('text-lg', risk.textColor)}>days</p>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={cn(
            'px-2 py-1 text-xs font-medium rounded-full',
            risk.color === 'green' && 'bg-green-200 text-green-800',
            risk.color === 'yellow' && 'bg-yellow-200 text-yellow-800',
            risk.color === 'red' && 'bg-red-200 text-red-800'
          )}
        >
          {risk.label}
        </span>
        <span className="text-xs text-slate-600">
          Daily burn: {formatCurrency(dailyBurn)}/day
        </span>
      </div>

      {risk.color === 'red' && (
        <div className="mt-3 flex items-center gap-2 text-red-700">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-sm font-medium">Udhaar jaldi collect karein!</span>
        </div>
      )}
    </Card>
  );
}

interface UdhaarCardProps {
  outstanding: number;
  given: number;
  collected: number;
}

export function UdhaarCard({ outstanding, given, collected }: UdhaarCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
          <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Udhaar Pending</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Baaki paisa</p>
        </div>
      </div>

      <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-4">
        {formatCurrency(outstanding)}
      </p>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Total given</span>
          <span>{formatCurrency(given)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Collected</span>
          <span className="text-green-600">{formatCurrency(collected)}</span>
        </div>
      </div>
    </Card>
  );
}

interface AIInsightsCardProps {
  insights: string[];
  isLoading?: boolean;
}

export function AIInsightsCard({ insights, isLoading = false }: AIInsightsCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
          <span className="text-2xl">🤖</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">AI Suggestions</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Smart advice for you</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"
              style={{ width: `${100 - i * 15}%` }}
            />
          ))}
        </div>
      ) : insights.length > 0 ? (
        <ul className="space-y-2">
          {insights.map((insight, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
            >
              <span className="text-blue-500 mt-0.5">•</span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Add some transactions to get AI-powered insights!
        </p>
      )}
    </Card>
  );
}

interface RecentCommandsCardProps {
  commands: Array<{
    id: string;
    type: string;
    amount: number;
    note?: string | null;
    createdAt: string | Date;
  }>;
}

export function RecentCommandsCard({ commands }: RecentCommandsCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'income':
        return '💰';
      case 'expense':
        return '💸';
      case 'udhaar_given':
        return '🤝';
      case 'udhaar_collected':
        return '✅';
      default:
        return '📝';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'income':
        return 'text-green-600 dark:text-green-400';
      case 'expense':
        return 'text-red-600 dark:text-red-400';
      case 'udhaar_given':
        return 'text-orange-600 dark:text-orange-400';
      case 'udhaar_collected':
        return 'text-blue-600 dark:text-blue-400';
      default:
        return 'text-slate-600 dark:text-slate-400';
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
          <span className="text-2xl">📋</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Recent Commands</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Last 5 entries</p>
        </div>
      </div>

      {commands.length > 0 ? (
        <div className="space-y-3">
          {commands.map((cmd) => (
            <div
              key={cmd.id}
              className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700 last:border-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{getTypeIcon(cmd.type)}</span>
                <span className="text-sm text-slate-600 dark:text-slate-300 truncate max-w-[150px]">
                  {cmd.note || cmd.type.replace('_', ' ')}
                </span>
              </div>
              <span className={cn('text-sm font-medium', getTypeColor(cmd.type))}>
                {cmd.type === 'expense' || cmd.type === 'udhaar_given' ? '-' : '+'}
                {formatCurrency(cmd.amount)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No commands yet. Try saying &quot;Aaj 5000 ka sale hua&quot;!
        </p>
      )}
    </Card>
  );
}
