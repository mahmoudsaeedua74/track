import { Transaction } from '../types';
import {
  getWeekStartDate,
  getWeekEndDate,
  getMonthStartDate,
  getMonthEndDate,
  parseDateKey,
  formatDate,
} from './dateUtils';

export function getDailyTransactions(transactions: Transaction[], date: Date): Transaction[] {
  const dateKey = formatDate(date);
  return transactions.filter((t) => t.date === dateKey);
}

export function getDailyTotal(transactions: Transaction[], date: Date): number {
  const dailyTransactions = getDailyTransactions(transactions, date);
  return dailyTransactions.reduce((sum, t) => sum + t.amount, 0);
}

export function getWeeklyTotal(transactions: Transaction[], date: Date): number {
  const weekStart = getWeekStartDate(date);
  const weekEnd = getWeekEndDate(date);
  
  const weekTransactions = transactions.filter((t) => {
    const tDate = parseDateKey(t.date);
    return tDate >= weekStart && tDate <= weekEnd;
  });
  
  return weekTransactions.reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthlyTotal(transactions: Transaction[], date: Date): number {
  const monthStart = getMonthStartDate(date);
  const monthEnd = getMonthEndDate(date);
  
  const monthTransactions = transactions.filter((t) => {
    const tDate = parseDateKey(t.date);
    return tDate >= monthStart && tDate <= monthEnd;
  });
  
  return monthTransactions.reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthlyIncome(transactions: Transaction[], date: Date): number {
  const monthStart = getMonthStartDate(date);
  const monthEnd = getMonthEndDate(date);
  
  const monthTransactions = transactions.filter((t) => {
    const tDate = parseDateKey(t.date);
    return tDate >= monthStart && tDate <= monthEnd && t.amount > 0;
  });
  
  return monthTransactions.reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthlyExpenses(transactions: Transaction[], date: Date): number {
  const monthStart = getMonthStartDate(date);
  const monthEnd = getMonthEndDate(date);
  
  const monthTransactions = transactions.filter((t) => {
    const tDate = parseDateKey(t.date);
    return tDate >= monthStart && tDate <= monthEnd && t.amount < 0;
  });
  
  return Math.abs(monthTransactions.reduce((sum, t) => sum + t.amount, 0));
}

export function calculateBalance(
  currentBalance: number,
  transactions: Transaction[]
): number {
  const totalTransactions = transactions.reduce((sum, t) => sum + t.amount, 0);
  return currentBalance + totalTransactions;
}