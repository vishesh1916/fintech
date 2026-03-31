'use client';

import { useState, useEffect } from 'react';
import { Loader2, Save, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Transaction } from '@/lib/types';

type TransactionType = 'income' | 'expense' | 'udhaar_given' | 'udhaar_collected';

interface TransactionFormProps {
  onSubmit: (data: {
    type: string;
    amount: number;
    note: string;
    category: string;
  }) => Promise<void> | void;
  onCancel?: () => void;
  initialData?: Transaction | null;
  businessType?: string;
}

const TRANSACTION_TYPES: { value: TransactionType; label: string; emoji: string; color: string }[] = [
  { value: 'income', label: 'Income', emoji: '💰', color: 'green' },
  { value: 'expense', label: 'Expense', emoji: '💸', color: 'red' },
  { value: 'udhaar_given', label: 'Udhaar Given', emoji: '🤝', color: 'orange' },
  { value: 'udhaar_collected', label: 'Udhaar Collected', emoji: '✅', color: 'blue' },
];

const DEFAULT_CATEGORIES: Record<TransactionType, string[]> = {
  income: ['Sales', 'Service', 'Commission', 'Interest', 'Other'],
  expense: ['Rent', 'Salary', 'Stock/Inventory', 'Utilities', 'Transport', 'Marketing', 'Food', 'Other'],
  udhaar_given: ['Customer Credit', 'Loan Given', 'Other'],
  udhaar_collected: ['Customer Payment', 'Loan Repayment', 'Other'],
};

// Business-specific categories (duplicated from auth.ts for client-side use)
const BUSINESS_CATEGORIES: Record<string, { income: string[]; expense: string[] }> = {
  kirana: {
    income: ['Daily Sales', 'Wholesale', 'Home Delivery', 'Credit Collection'],
    expense: ['Stock Purchase', 'Rent', 'Electricity', 'Staff Salary', 'Transport', 'Shop Maintenance'],
  },
  restaurant: {
    income: ['Dine-in Sales', 'Parcel/Takeaway', 'Delivery Orders', 'Catering'],
    expense: ['Raw Materials', 'Staff Salary', 'Rent', 'Gas/Fuel', 'Utilities', 'Packaging'],
  },
  salon: {
    income: ['Haircut', 'Facial/Beauty', 'Bridal', 'Products Sale'],
    expense: ['Products/Supplies', 'Rent', 'Staff Salary', 'Equipment', 'Utilities'],
  },
  medical: {
    income: ['Medicine Sales', 'OTC Products', 'Health Products'],
    expense: ['Medicine Purchase', 'Rent', 'Staff Salary', 'License Fees', 'Utilities'],
  },
  freelancer: {
    income: ['Project Payment', 'Consulting Fee', 'Retainer', 'Commission'],
    expense: ['Software/Tools', 'Internet', 'Equipment', 'Travel', 'Marketing'],
  },
};

function getCategoriesForBusiness(businessType: string | undefined, txType: TransactionType): string[] {
  if (businessType && BUSINESS_CATEGORIES[businessType]) {
    if (txType === 'income') return BUSINESS_CATEGORIES[businessType].income;
    if (txType === 'expense') return BUSINESS_CATEGORIES[businessType].expense;
  }
  return DEFAULT_CATEGORIES[txType];
}

export function TransactionForm({ onSubmit, onCancel, initialData, businessType }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>((initialData?.type as TransactionType) || 'income');
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '');
  const [note, setNote] = useState(initialData?.note || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!initialData;

  // Reset form when initialData changes
  useEffect(() => {
    if (initialData) {
      setType(initialData.type as TransactionType);
      setAmount(initialData.amount.toString());
      setNote(initialData.note || '');
      setCategory(initialData.category || '');
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const amountNum = parseFloat(amount);
    if (!amountNum || amountNum <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!note.trim()) {
      setError('Please enter a description');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        type,
        amount: amountNum,
        note: note.trim(),
        category: category || '',
      });
      // Reset form only if not editing
      if (!isEditing) {
        setAmount('');
        setNote('');
        setCategory('');
      }
    } catch (err) {
      setError('Failed to save transaction. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedType = TRANSACTION_TYPES.find(t => t.value === type);
  const categoryOptions = getCategoriesForBusiness(businessType, type);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Transaction Type Selector */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Transaction Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TRANSACTION_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => {
                setType(t.value);
                setCategory('');
              }}
              className={cn(
                'flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 transition-all text-sm font-medium',
                type === t.value
                  ? t.color === 'green'
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : t.color === 'red'
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                    : t.color === 'orange'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
                    : 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 text-slate-600 dark:text-slate-400'
              )}
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Amount (₹)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">₹</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="w-full pl-8 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white text-lg font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Category */}
      {categoryOptions.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category (Optional)
          </label>
          <div className="flex flex-wrap gap-2">
            {categoryOptions.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(category === cat ? '' : cat)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm transition-all',
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Note/Description */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Description
        </label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={`e.g., ${type === 'income' ? 'Daily sales' : type === 'expense' ? 'Rent payment' : type === 'udhaar_given' ? 'Credit to Ramesh' : 'Payment from Suresh'}`}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'flex-1 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all',
            selectedType?.color === 'green'
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : selectedType?.color === 'red'
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : selectedType?.color === 'orange'
              ? 'bg-orange-600 hover:bg-orange-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white',
            isSubmitting && 'opacity-70 cursor-not-allowed'
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              {isEditing ? 'Saving...' : 'Adding...'}
            </>
          ) : (
            <>
              {isEditing ? <Save className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {isEditing ? 'Save Changes' : `Add ${selectedType?.label}`}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

// Floating Add Button for mobile
export function FloatingAddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center transition-all hover:scale-110 z-50"
    >
      <Plus className="w-6 h-6" />
    </button>
  );
}
