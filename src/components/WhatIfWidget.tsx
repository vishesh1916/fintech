'use client';

import { useState } from 'react';
import { cn, formatCurrency, getRiskColor } from '@/lib/utils';
import { Calculator, TrendingUp, TrendingDown, Percent } from 'lucide-react';

interface WhatIfWidgetProps {
  currentBalance: number;
  currentRunway: number;
  dailyBurn: number;
}

export function WhatIfWidget({
  currentBalance,
  currentRunway,
  dailyBurn,
}: WhatIfWidgetProps) {
  const [extraIncome, setExtraIncome] = useState(0);
  const [extraExpense, setExtraExpense] = useState(0);
  const [expenseCut, setExpenseCut] = useState(0);

  // Calculate new metrics
  const newBalance = currentBalance + extraIncome - extraExpense;
  const adjustedDailyBurn = dailyBurn * (1 - expenseCut / 100);
  const newRunway = adjustedDailyBurn > 0 ? newBalance / adjustedDailyBurn : 999;
  
  const currentRisk = getRiskColor(currentRunway);
  const newRisk = getRiskColor(newRunway);
  
  const runwayChange = newRunway - currentRunway;
  const isImproved = runwayChange > 0;

  const handleReset = () => {
    setExtraIncome(0);
    setExtraExpense(0);
    setExpenseCut(0);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
          <Calculator className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">What-If Calculator</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Agar yeh ho toh?</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Extra Income */}
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 mb-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            Extra Income (₹)
          </label>
          <input
            type="number"
            min="0"
            step="1000"
            value={extraIncome}
            onChange={(e) => setExtraIncome(Math.max(0, Number(e.target.value)))}
            className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0"
          />
        </div>

        {/* Extra Expense */}
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 mb-2">
            <TrendingDown className="w-4 h-4 text-red-500" />
            Extra Expense (₹)
          </label>
          <input
            type="number"
            min="0"
            step="1000"
            value={extraExpense}
            onChange={(e) => setExtraExpense(Math.max(0, Number(e.target.value)))}
            className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0"
          />
        </div>

        {/* Expense Cut */}
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 mb-2">
            <Percent className="w-4 h-4 text-blue-500" />
            Cut Daily Expense (%)
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={expenseCut}
            onChange={(e) => setExpenseCut(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0%</span>
            <span className="font-medium text-blue-600">{expenseCut}%</span>
            <span>50%</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">New Balance</p>
            <p
              className={cn(
                'text-lg font-bold',
                newBalance >= 0 ? 'text-green-600' : 'text-red-600'
              )}
            >
              {formatCurrency(newBalance)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">New Runway</p>
            <p className={cn('text-lg font-bold', newRisk.textColor)}>
              {Math.round(newRunway)} days
            </p>
          </div>
        </div>

        {/* Change indicator */}
        {(extraIncome > 0 || extraExpense > 0 || expenseCut > 0) && (
          <div
            className={cn(
              'mt-4 p-3 rounded-lg flex items-center justify-between',
              isImproved ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'
            )}
          >
            <span
              className={cn(
                'text-sm font-medium',
                isImproved ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
              )}
            >
              Runway {isImproved ? '+' : ''}{Math.round(runwayChange)} days
            </span>
            <span
              className={cn(
                'px-2 py-1 text-xs font-medium rounded-full',
                newRisk.color === 'green' && 'bg-green-200 text-green-800',
                newRisk.color === 'yellow' && 'bg-yellow-200 text-yellow-800',
                newRisk.color === 'red' && 'bg-red-200 text-red-800'
              )}
            >
              {newRisk.label}
            </span>
          </div>
        )}

        <button
          onClick={handleReset}
          className="mt-4 w-full py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
