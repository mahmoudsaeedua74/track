import { FinanceData } from '../types';

// Client-side only: All data is stored in browser's localStorage
// No backend or authentication required
const STORAGE_KEY = 'finance-tracker-data';

export function loadFinanceData(): FinanceData {
  if (typeof window === 'undefined') {
    return {
      currentBalance: 0,
      transactions: [],
    };
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return {
      currentBalance: 0,
      transactions: [],
    };
  }

  try {
    const data = JSON.parse(stored);
    // Migrate old data format if exists
    if (data.expenses || data.income) {
      const transactions: any[] = [];
      if (data.expenses) {
        data.expenses.forEach((exp: any) => {
          transactions.push({
            id: `${exp.date}-exp-${Date.now()}-${Math.random()}`,
            date: exp.date,
            amount: -Math.abs(exp.amount), // Expenses are negative
            note: exp.description,
          });
        });
      }
      if (data.income) {
        data.income.forEach((inc: any) => {
          transactions.push({
            id: `${inc.date}-inc-${Date.now()}-${Math.random()}`,
            date: inc.date,
            amount: Math.abs(inc.amount), // Income is positive
            note: inc.description,
          });
        });
      }
      return {
        currentBalance: data.currentBalance || 0,
        transactions,
      };
    }
    return data;
  } catch {
    return {
      currentBalance: 0,
      transactions: [],
    };
  }
}

export function saveFinanceData(data: FinanceData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
