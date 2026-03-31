import prisma from './prisma';
import { FinancialMetrics, Transaction } from './types';

// Calculate financial metrics from database
export async function calculateMetrics(userId: string): Promise<FinancialMetrics> {
  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });

  let totalIncome = 0;
  let totalExpense = 0;
  let udhaarGiven = 0;
  let udhaarCollected = 0;

  // Calculate totals
  for (const tx of transactions) {
    switch (tx.type) {
      case 'income':
        totalIncome += tx.amount;
        break;
      case 'expense':
        totalExpense += tx.amount;
        break;
      case 'udhaar_given':
        udhaarGiven += tx.amount;
        break;
      case 'udhaar_collected':
        udhaarCollected += tx.amount;
        break;
    }
  }

  // Calculate balance: income - expense - udhaar_given + udhaar_collected
  const balance = totalIncome - totalExpense - udhaarGiven + udhaarCollected;
  const udhaarOutstanding = udhaarGiven - udhaarCollected;

  // Calculate daily burn from recent expenses (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentExpenses = transactions.filter(
    (tx) => tx.type === 'expense' && new Date(tx.createdAt) >= thirtyDaysAgo
  );

  const recentExpenseTotal = recentExpenses.reduce((sum, tx) => sum + tx.amount, 0);
  
  // Calculate days covered in recent transactions
  const oldestRecent = recentExpenses.length > 0 
    ? Math.min(...recentExpenses.map(tx => new Date(tx.createdAt).getTime()))
    : thirtyDaysAgo.getTime();
  
  const daysCovered = Math.max(1, Math.ceil((Date.now() - oldestRecent) / (1000 * 60 * 60 * 24)));
  const dailyBurn = recentExpenseTotal / daysCovered;

  // Calculate runway
  const epsilon = 0.01; // Prevent division by zero
  const runwayDays = balance / Math.max(dailyBurn, epsilon);

  return {
    balance,
    totalIncome,
    totalExpense,
    udhaarGiven,
    udhaarCollected,
    udhaarOutstanding,
    dailyBurn: Math.round(dailyBurn),
    runwayDays: Math.max(0, runwayDays),
  };
}

// Get recent transactions
export async function getRecentTransactions(
  userId: string,
  limit: number = 10
): Promise<Transaction[]> {
  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

  return transactions as Transaction[];
}

// Add a new transaction
export async function addTransaction(
  type: string,
  amount: number,
  note: string,
  userId: string,
  category?: string
): Promise<Transaction> {
  const transaction = await prisma.transaction.create({
    data: {
      userId,
      type,
      amount,
      note,
      category: category || null,
    },
  });

  return transaction as Transaction;
}

// Get all transactions for charts
export async function getAllTransactions(
  userId: string
): Promise<Transaction[]> {
  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: 'asc' },
  });

  return transactions as Transaction[];
}

// Get transactions grouped by date for charts
export async function getTransactionsByDate(userId: string) {
  const transactions = await getAllTransactions(userId);
  
  const grouped: Record<string, { income: number; expense: number; date: string }> = {};
  
  for (const tx of transactions) {
    const date = new Date(tx.createdAt).toISOString().split('T')[0];
    
    if (!grouped[date]) {
      grouped[date] = { income: 0, expense: 0, date };
    }
    
    if (tx.type === 'income' || tx.type === 'udhaar_collected') {
      grouped[date].income += tx.amount;
    } else {
      grouped[date].expense += tx.amount;
    }
  }
  
  return Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));
}

// Get cumulative cash flow for trend chart
export async function getCashFlowTrend(userId: string) {
  const transactions = await getAllTransactions(userId);
  
  let runningBalance = 0;
  const trend: Array<{ date: string; balance: number }> = [];
  
  for (const tx of transactions) {
    const date = new Date(tx.createdAt).toISOString().split('T')[0];
    
    switch (tx.type) {
      case 'income':
        runningBalance += tx.amount;
        break;
      case 'expense':
        runningBalance -= tx.amount;
        break;
      case 'udhaar_given':
        runningBalance -= tx.amount;
        break;
      case 'udhaar_collected':
        runningBalance += tx.amount;
        break;
    }
    
    // Update or add entry for this date
    const existingIndex = trend.findIndex(t => t.date === date);
    if (existingIndex >= 0) {
      trend[existingIndex].balance = runningBalance;
    } else {
      trend.push({ date, balance: runningBalance });
    }
  }
  
  return trend;
}
