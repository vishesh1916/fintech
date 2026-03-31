'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Send, Loader2, RefreshCw, Plus, Download, Trash2, List, X, LogOut, Settings, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { VoiceButton } from '@/components/VoiceButton';
import { SuggestionChips } from '@/components/SuggestionChips';
import {
  BalanceCard,
  RunwayCard,
  UdhaarCard,
  AIInsightsCard,
} from '@/components/Cards';
import { WhatIfWidget } from '@/components/WhatIfWidget';
import { TransactionForm } from '@/components/TransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { FinancialMetrics, Transaction } from '@/lib/types';

interface User {
  id: string;
  email: string;
  name: string;
  businessName: string | null;
  businessType: string | null;
  city: string | null;
}

interface AppState {
  user: User | null;
  metrics: FinancialMetrics | null;
  recentTransactions: Transaction[];
  allTransactions: Transaction[];
  insights: string[];
  isLoading: boolean;
  isProcessing: boolean;
  lastMessage: string | null;
  error: string | null;
}

// Dynamic suggestions based on business type
const getSuggestionsForBusiness = (businessType: string | null): string[] => {
  const baseSuggestions = [
    'Aaj kitna balance hai?',
    'Mera cash kab khatam hoga?',
    'Kitna udhaar baaki hai?',
  ];

  const businessSuggestions: Record<string, string[]> = {
    kirana: [
      'Aaj 5000 ka sale hua',
      '2000 ka stock kharida',
      'Sharma ji ko 1500 udhaar diya',
      '500 bijli ka bill bhara',
    ],
    restaurant: [
      'Aaj lunch mein 8000 ki sale',
      '3000 ka raw material liya',
      'Staff ko 2000 advance diya',
      'Gas cylinder ka 1000 kharcha',
    ],
    salon: [
      '3000 ka haircut income',
      '1500 ka products kharida',
      'Rent 5000 bhara',
      'Facial se 2000 aya',
    ],
    medical: [
      '10000 ki medicine sale',
      '5000 ka stock purchase',
      '1000 ka license fee',
      'Delivery se 500 aya',
    ],
    freelancer: [
      'Project se 25000 mila',
      'Software subscription 2000',
      'Client se payment pending 15000',
      'Travel expense 1500',
    ],
  };

  const specific = businessSuggestions[businessType || ''] || businessSuggestions.kirana;
  return [...specific.slice(0, 2), ...baseSuggestions.slice(0, 2)];
};

export default function AppPage() {
  const router = useRouter();
  const [inputText, setInputText] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [state, setState] = useState<AppState>({
    user: null,
    metrics: null,
    recentTransactions: [],
    allTransactions: [],
    insights: [],
    isLoading: true,
    isProcessing: false,
    lastMessage: null,
    error: null,
  });

  const {
    transcript,
    isListening,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({ lang: 'hi-IN' });

  // Update input text when transcript changes
  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  // Check authentication and fetch data
  useEffect(() => {
    const init = async () => {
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

        // Fetch metrics
        const metricsRes = await fetch('/api/metrics');
        const metricsData = await metricsRes.json();

        if (metricsData.success) {
          setState(prev => ({
            ...prev,
            metrics: metricsData.metrics,
            recentTransactions: metricsData.recentTransactions,
            isLoading: false,
          }));

          // Fetch AI advice with business context
          fetchAdvice(metricsData.metrics, metricsData.recentTransactions, authData.user);
          fetchAllTransactions();
        } else {
          setState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (error) {
        console.error('Init error:', error);
        router.push('/login');
      }
    };

    init();
  }, [router]);

  const fetchMetrics = async () => {
    try {
      const res = await fetch('/api/metrics');
      const data = await res.json();
      if (data.success) {
        setState(prev => ({
          ...prev,
          metrics: data.metrics,
          recentTransactions: data.recentTransactions,
        }));
        if (state.user) {
          fetchAdvice(data.metrics, data.recentTransactions, state.user);
        }
        fetchAllTransactions();
      }
    } catch (error) {
      console.error('Failed to fetch metrics:', error);
    }
  };

  const fetchAllTransactions = async () => {
    try {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      if (data.success) {
        setState(prev => ({ ...prev, allTransactions: data.transactions }));
      }
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    }
  };

  const fetchAdvice = async (metrics: FinancialMetrics, transactions: Transaction[], user: User) => {
    try {
      const res = await fetch('/api/advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          metrics,
          recentTransactions: transactions,
          businessType: user.businessType,
          businessName: user.businessName,
          city: user.city,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setState(prev => ({ ...prev, insights: data.insights }));
      }
    } catch (error) {
      console.error('Failed to fetch advice:', error);
    }
  };

  const handleSubmit = useCallback(async (text: string) => {
    if (!text.trim()) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));
    setInputText('');
    resetTranscript();

    try {
      // Use AI-powered command parsing
      const res = await fetch('/api/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          businessType: state.user?.businessType,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setState(prev => ({
          ...prev,
          metrics: data.metrics,
          recentTransactions: data.recentTransactions,
          lastMessage: data.message,
          isProcessing: false,
        }));
        if (state.user) {
          fetchAdvice(data.metrics, data.recentTransactions, state.user);
        }
        fetchAllTransactions();
      } else {
        setState(prev => ({
          ...prev,
          lastMessage: data.message || 'Command not understood. Try again.',
          isProcessing: false,
        }));
      }
    } catch (error) {
      console.error('Command failed:', error);
      setState(prev => ({
        ...prev,
        error: 'Command failed. Please try again.',
        isProcessing: false,
      }));
    }
  }, [resetTranscript, state.user]);

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      if (inputText.trim()) {
        handleSubmit(inputText);
      }
    } else {
      startListening();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(inputText);
    }
  };

  const handleFormSubmit = async (data: { type: string; amount: number; note: string; category: string }) => {
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (result.success) {
        setShowForm(false);
        fetchMetrics();
        setState(prev => ({
          ...prev,
          lastMessage: `✅ ${data.type === 'income' ? 'Income' : data.type === 'expense' ? 'Expense' : 'Udhaar'} of ₹${data.amount.toLocaleString('en-IN')} recorded!`,
        }));
      }
    } catch (error) {
      console.error('Failed to add transaction:', error);
      setState(prev => ({
        ...prev,
        error: 'Failed to add transaction. Please try again.',
      }));
    }
  };

  const handleEditTransaction = async (id: string, data: { type: string; amount: number; note: string; category: string }) => {
    try {
      const res = await fetch('/api/transactions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...data }),
      });
      const result = await res.json();

      if (result.success) {
        setEditingTransaction(null);
        fetchMetrics();
        setState(prev => ({
          ...prev,
          lastMessage: '✅ Transaction updated!',
        }));
      }
    } catch (error) {
      console.error('Failed to update transaction:', error);
    }
  };

  const handleDeleteTransaction = async (id: string) => {
    if (!confirm('Delete this transaction?')) return;

    try {
      const res = await fetch(`/api/transactions?id=${id}`, { method: 'DELETE' });
      const result = await res.json();

      if (result.success) {
        fetchMetrics();
        setState(prev => ({
          ...prev,
          lastMessage: '🗑️ Transaction deleted.',
        }));
      }
    } catch (error) {
      console.error('Failed to delete transaction:', error);
    }
  };

  const handleExportCSV = () => {
    window.open('/api/export?format=csv', '_blank');
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (state.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading your AI CFO...</p>
        </div>
      </div>
    );
  }

  const suggestions = getSuggestionsForBusiness(state.user?.businessType || null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Top Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-lg">🎙️</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">AI Voice CFO</h1>
                <p className="text-xs text-slate-400 -mt-0.5">{state.user?.businessName || 'Your Business'}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                title="Dashboard"
              >
                <BarChart3 className="w-5 h-5" />
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {state.user?.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                </button>

                {showUserMenu && (
                  <>
                    <div className="fixed inset-0" onClick={() => setShowUserMenu(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
                      <div className="p-3 border-b border-slate-700">
                        <p className="font-medium text-white">{state.user?.name}</p>
                        <p className="text-sm text-slate-400">{state.user?.email}</p>
                      </div>
                      <div className="p-1">
                        <button
                          onClick={() => { setShowUserMenu(false); }}
                          className="w-full px-3 py-2 text-left text-slate-300 hover:bg-slate-700/50 rounded-lg flex items-center gap-2 text-sm"
                        >
                          <Settings className="w-4 h-4" />
                          Settings
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full px-3 py-2 text-left text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2 text-sm"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Voice Input Section */}
        <div className="mb-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Voice Button */}
              <VoiceButton
                isListening={isListening}
                isSupported={isSupported}
                isProcessing={state.isProcessing}
                onClick={handleVoiceToggle}
              />

              {/* Text Input */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isListening ? '🎤 Listening... Speak now' : 'Type or speak: "Aaj 5000 ka sale hua"'}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 text-sm"
                  disabled={state.isProcessing}
                />
                <button
                  onClick={() => handleSubmit(inputText)}
                  disabled={!inputText.trim() || state.isProcessing}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {state.isProcessing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Add Transaction Button */}
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Entry</span>
              </button>
            </div>

            {/* Suggestion Chips */}
            <div className="mt-3">
              <SuggestionChips
                suggestions={suggestions}
                onSelect={handleSubmit}
                disabled={state.isProcessing}
              />
            </div>
          </div>
        </div>

        {/* Last Message */}
        {state.lastMessage && (
          <div className="mb-6 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
            <p className="text-sm text-emerald-300">{state.lastMessage}</p>
          </div>
        )}

        {/* Error */}
        {state.error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
            <p className="text-sm text-red-300">{state.error}</p>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Metrics Row */}
            <div className="grid sm:grid-cols-2 gap-4">
              {state.metrics && (
                <>
                  <BalanceCard
                    balance={state.metrics.balance}
                    totalIncome={state.metrics.totalIncome}
                    totalExpense={state.metrics.totalExpense}
                  />
                  <RunwayCard
                    runwayDays={state.metrics.runwayDays}
                    dailyBurn={state.metrics.dailyBurn}
                  />
                </>
              )}
            </div>

            {/* Udhaar Card */}
            {state.metrics && (
              <UdhaarCard
                outstanding={state.metrics.udhaarOutstanding}
                given={state.metrics.udhaarGiven}
                collected={state.metrics.udhaarCollected}
              />
            )}

            {/* Recent Transactions */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Recent Transactions</h3>
                <button
                  onClick={() => setShowAllTransactions(true)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                >
                  <List className="w-3 h-3" />
                  View All ({state.allTransactions.length})
                </button>
              </div>
              {state.recentTransactions.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <p className="mb-2">No transactions yet</p>
                  <p className="text-sm">Start by adding your first income or expense!</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {state.recentTransactions.slice(0, 10).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            tx.type === 'income'
                              ? 'bg-green-500'
                              : tx.type === 'expense'
                              ? 'bg-red-500'
                              : tx.type === 'udhaar_given'
                              ? 'bg-orange-500'
                              : 'bg-blue-500'
                          }`}
                        />
                        <div>
                          <p className="text-sm font-medium text-slate-200">
                            {tx.note || tx.type.replace('_', ' ')}
                          </p>
                          <p className="text-xs text-slate-500">
                            {tx.category && `${tx.category} • `}
                            {new Date(tx.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-semibold ${
                            tx.type === 'income' || tx.type === 'udhaar_collected'
                              ? 'text-green-400'
                              : 'text-red-400'
                          }`}
                        >
                          {tx.type === 'income' || tx.type === 'udhaar_collected' ? '+' : '-'}₹
                          {tx.amount.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => setEditingTransaction(tx)}
                          className="p-1 text-slate-500 hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteTransaction(tx.id)}
                          className="p-1 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Insights & Tools */}
          <div className="space-y-6">
            {/* AI Insights */}
            <AIInsightsCard insights={state.insights} isLoading={!state.metrics} />

            {/* What-If Widget */}
            {state.metrics && (
              <WhatIfWidget
                currentBalance={state.metrics.balance}
                currentRunway={state.metrics.runwayDays}
                dailyBurn={state.metrics.dailyBurn}
              />
            )}

            {/* Quick Actions */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4 space-y-2">
              <h3 className="font-semibold text-white mb-3">Quick Actions</h3>
              <button
                onClick={fetchMetrics}
                className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-emerald-400 hover:bg-slate-700/50 rounded-xl transition-colors text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh Data
              </button>
              <button
                onClick={handleExportCSV}
                className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-green-400 hover:bg-slate-700/50 rounded-xl transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                Export to CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Add Transaction</h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-4">
              <TransactionForm
                onSubmit={handleFormSubmit}
                onCancel={() => setShowForm(false)}
                businessType={state.user?.businessType || undefined}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Transaction Modal */}
      {editingTransaction && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Edit Transaction</h2>
              <button
                onClick={() => setEditingTransaction(null)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-4">
              <TransactionForm
                initialData={editingTransaction}
                onSubmit={(data) => handleEditTransaction(editingTransaction.id, data)}
                onCancel={() => setEditingTransaction(null)}
                businessType={state.user?.businessType || undefined}
              />
            </div>
          </div>
        </div>
      )}

      {/* All Transactions Modal */}
      {showAllTransactions && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                All Transactions ({state.allTransactions.length})
              </h2>
              <button
                onClick={() => setShowAllTransactions(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              <TransactionList
                transactions={state.allTransactions}
                onEdit={(tx) => {
                  setShowAllTransactions(false);
                  setEditingTransaction(tx);
                }}
                onDelete={handleDeleteTransaction}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
