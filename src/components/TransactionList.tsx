'use client';

import { useState } from 'react';
import { Trash2, Edit2, Loader2 } from 'lucide-react';
import { cn, formatCurrency, getRelativeTime } from '@/lib/utils';
import { Transaction } from '@/lib/types';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete?: (id: string) => void | Promise<void>;
  onEdit?: (tx: Transaction) => void;
  showActions?: boolean;
}

const getTypeInfo = (type: string) => {
  switch (type) {
    case 'income':
      return { emoji: '💰', label: 'Income', color: 'green', sign: '+' };
    case 'expense':
      return { emoji: '💸', label: 'Expense', color: 'red', sign: '-' };
    case 'udhaar_given':
      return { emoji: '🤝', label: 'Udhaar Given', color: 'orange', sign: '-' };
    case 'udhaar_collected':
      return { emoji: '✅', label: 'Udhaar Collected', color: 'blue', sign: '+' };
    default:
      return { emoji: '📝', label: type, color: 'gray', sign: '' };
  }
};

export function TransactionList({
  transactions,
  onDelete,
  onEdit,
  showActions = true,
}: TransactionListProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!onDelete) return;

    setIsDeleting(id);
    try {
      await onDelete(id);
    } finally {
      setIsDeleting(null);
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <span className="text-4xl mb-4 block">📝</span>
        <p className="text-slate-500 dark:text-slate-400">No transactions yet</p>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
          Add your first transaction using the form or voice command
        </p>
      </div>
    );
  }

  // Group transactions by date
  const groupedTransactions: Record<string, Transaction[]> = {};
  transactions.forEach((tx) => {
    const date = new Date(tx.createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    if (!groupedTransactions[date]) {
      groupedTransactions[date] = [];
    }
    groupedTransactions[date].push(tx);
  });

  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(([date, txs]) => (
        <div key={date}>
          <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3 sticky top-0 bg-white dark:bg-slate-800 py-1 z-10">
            {date}
          </h4>
          <div className="space-y-2">
            {txs.map((tx) => {
              const typeInfo = getTypeInfo(tx.type);

              return (
                <div
                  key={tx.id}
                  className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 transition-all hover:border-slate-300 dark:hover:border-slate-500"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="text-2xl flex-shrink-0">{typeInfo.emoji}</span>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {tx.note || typeInfo.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {tx.category && <span className="mr-2">{tx.category}</span>}
                          {getRelativeTime(new Date(tx.createdAt))}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span
                        className={cn(
                          'text-lg font-semibold',
                          typeInfo.color === 'green' && 'text-green-600 dark:text-green-400',
                          typeInfo.color === 'red' && 'text-red-600 dark:text-red-400',
                          typeInfo.color === 'orange' && 'text-orange-600 dark:text-orange-400',
                          typeInfo.color === 'blue' && 'text-blue-600 dark:text-blue-400'
                        )}
                      >
                        {typeInfo.sign}{formatCurrency(tx.amount)}
                      </span>
                      {showActions && (onEdit || onDelete) && (
                        <div className="flex items-center gap-1">
                          {onEdit && (
                            <button
                              onClick={() => onEdit(tx)}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => handleDelete(tx.id)}
                              disabled={isDeleting === tx.id}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete"
                            >
                              {isDeleting === tx.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
