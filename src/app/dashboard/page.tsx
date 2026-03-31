'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, TrendingUp, TrendingDown, AlertTriangle, RefreshCw, ArrowLeft, LogOut } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { BalanceCard, RunwayCard, UdhaarCard, AIInsightsCard, Card } from '@/components/Cards';
import { formatCurrency, getRiskColor } from '@/lib/utils';
import { FinancialMetrics, Transaction } from '@/lib/types';

interface ChartData {
  dailyData: Array<{ date: string; income: number; expense: number }>;
  trendData: Array<{ date: string; balance: number }>;
}

interface User {
  id: string;
  name: string;
  businessName: string | null;
  businessType: string | null;
}

interface DashboardState {
  user: User | null;
  metrics: FinancialMetrics | null;
  recentTransactions: Transaction[];
  chartData: ChartData | null;
  insights: string[];
  isLoading: boolean;
  error: string | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const [state, setState] = useState<DashboardState>({
    user: null,
    metrics: null,
    recentTransactions: [],
    chartData: null,
    insights: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      // Check auth
      const authRes = await fetch('/api/auth/me');
      const authData = await authRes.json();

      if (!authData.success || !authData.user) {
        router.push('/login');
        return;
      }

      if (!authData.user.onboarded) {
        router.push('/onboard');
        return;
      }

      setState(prev => ({ ...prev, user: authData.user }));
      fetchData(authData.user);
    } catch (error) {
      console.error('Auth check failed:', error);
      router.push('/login');
    }
  };

  const fetchData = async (user?: User) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Fetch metrics with chart data
      const metricsRes = await fetch('/api/metrics?charts=true');
      const metricsData = await metricsRes.json();

      if (metricsData.success) {
        setState((prev) => ({
          ...prev,
          metrics: metricsData.metrics,
          recentTransactions: metricsData.recentTransactions,
          chartData: metricsData.chartData,
          isLoading: false,
        }));

        // Fetch AI insights with business context
        const currentUser = user || state.user;
        const adviceRes = await fetch('/api/advice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            metrics: metricsData.metrics,
            recentTransactions: metricsData.recentTransactions,
            businessType: currentUser?.businessType,
            businessName: currentUser?.businessName,
          }),
        });
        const adviceData = await adviceRes.json();
        if (adviceData.success) {
          setState((prev) => ({ ...prev, insights: adviceData.insights }));
        }
      } else {
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: 'Failed to load dashboard data',
      }));
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  if (state.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (state.error || !state.metrics) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Data Yet</h2>
          <p className="text-slate-400 mb-6">
            {state.error || 'Start by adding some transactions to see your financial dashboard.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/app"
              className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
            >
              Add Transactions
            </Link>
            <button
              onClick={() => fetchData()}
              className="px-6 py-3 text-slate-400 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { metrics, chartData, insights } = state;
  const risk = getRiskColor(metrics.runwayDays);

  // Format chart data for display
  const formattedDailyData = chartData?.dailyData.map((d) => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  })) || [];

  const formattedTrendData = chartData?.trendData.map((d) => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  })) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <nav className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/app" className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-lg font-bold text-white">📊 Analytics Dashboard</h1>
                <p className="text-xs text-slate-400">{state.user?.businessName || 'Your Business'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => fetchData()}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Risk Alert */}
        {metrics.runwayDays < 30 && (
          <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 ${
            risk.color === 'red' 
              ? 'bg-red-900/30 border border-red-800'
              : 'bg-yellow-900/30 border border-yellow-800'
          }`}>
            <AlertTriangle className={`w-6 h-6 ${
              risk.color === 'red' ? 'text-red-400' : 'text-yellow-400'
            }`} />
            <div>
              <p className={`font-semibold ${
                risk.color === 'red' ? 'text-red-200' : 'text-yellow-200'
              }`}>
                {risk.color === 'red' ? '⚠️ Critical: ' : '⚡ Caution: '}
                Cash runway is only {Math.round(metrics.runwayDays)} days!
              </p>
              <p className={`text-sm ${
                risk.color === 'red' ? 'text-red-300' : 'text-yellow-300'
              }`}>
                Consider collecting pending udhaar ({formatCurrency(metrics.udhaarOutstanding)}) or reducing expenses.
              </p>
            </div>
          </div>
        )}

        {/* Key Metrics Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <BalanceCard
            balance={metrics.balance}
            totalIncome={metrics.totalIncome}
            totalExpense={metrics.totalExpense}
          />
          <RunwayCard
            runwayDays={metrics.runwayDays}
            dailyBurn={metrics.dailyBurn}
          />
          <UdhaarCard
            outstanding={metrics.udhaarOutstanding}
            given={metrics.udhaarGiven}
            collected={metrics.udhaarCollected}
          />
          <AIInsightsCard insights={insights.slice(0, 2)} />
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Income vs Expense Chart */}
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Income vs Expense</h3>
                <p className="text-sm text-slate-400">Daily breakdown</p>
              </div>
            </div>
            
            {formattedDailyData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={formattedDailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12, fill: '#94a3b8' }}
                      stroke="#475569"
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: '#94a3b8' }}
                      stroke="#475569"
                      tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      formatter={(value) => formatCurrency(Number(value))}
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: '1px solid #334155',
                        borderRadius: '8px',
                        color: '#f8fafc',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="income" name="Income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-400">
                No transaction data available
              </div>
            )}
          </Card>

          {/* Cash Flow Trend */}
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Cash Flow Trend</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Running balance over time</p>
              </div>
            </div>

            {formattedTrendData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={formattedTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
                      stroke="#94a3b8"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      stroke="#94a3b8"
                      tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      formatter={(value) => formatCurrency(Number(value))}
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#f8fafc',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="balance"
                      name="Balance"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-400">
                No trend data available
              </div>
            )}
          </Card>
        </div>

        {/* Summary Stats */}
        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">
            📈 Summary Statistics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Income</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(metrics.totalIncome)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Expense</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(metrics.totalExpense)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Net Profit/Loss</p>
              <p className={`text-2xl font-bold ${
                metrics.totalIncome - metrics.totalExpense >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {formatCurrency(metrics.totalIncome - metrics.totalExpense)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Avg Daily Burn</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(metrics.dailyBurn)}
              </p>
            </div>
          </div>
        </Card>

        {/* Recommended Actions */}
        <Card className="mt-8">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
            🎯 Recommended Actions
          </h3>
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
              >
                <span className="text-blue-500 mt-0.5">•</span>
                <p className="text-slate-700 dark:text-slate-300">{insight}</p>
              </div>
            ))}
            {insights.length === 0 && (
              <p className="text-slate-500 dark:text-slate-400">
                Add more transactions to get personalized recommendations!
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
