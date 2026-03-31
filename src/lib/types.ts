// Types for AI Voice CFO

export type TransactionType = 'income' | 'expense' | 'udhaar_given' | 'udhaar_collected';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  category: string | null;
  partyName?: string | null;
  createdAt: Date | string;
}

export interface FinancialMetrics {
  balance: number;
  totalIncome: number;
  totalExpense: number;
  udhaarGiven: number;
  udhaarCollected: number;
  udhaarOutstanding: number;
  dailyBurn: number;
  runwayDays: number;
}

export interface ParsedCommand {
  type: TransactionType | 'query' | 'unknown';
  amount?: number;
  note?: string;
  category?: string;
  queryType?: 'balance' | 'runway' | 'udhaar' | 'general';
}

export interface CommandResponse {
  success: boolean;
  message: string;
  transaction?: Transaction;
  metrics: FinancialMetrics;
  recentTransactions: Transaction[];
}

export interface AdviceResponse {
  success: boolean;
  insights: string[];
  error?: string;
}
